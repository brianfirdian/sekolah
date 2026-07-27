<?php

namespace App\Http\Controllers\Api\Portal;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Siswa;
use App\Models\Jadwal;
use App\Models\Nilai;
use App\Models\Presensi;
use App\Models\Quiz;
use App\Models\QuizAttempt;
use App\Models\QuizJawaban;
use App\Models\QuizHasil;
use App\Models\Soal;

class SiswaController extends Controller
{
    private function getSiswa(Request $request)
    {
        $siswa = Siswa::with('kelas')->where('user_id', $request->user()->id)->first();
        if (!$siswa) {
            abort(403, 'Profil siswa tidak ditemukan untuk akun ini.');
        }
        return $siswa;
    }

    public function getDashboard(Request $request)
    {
        $siswa = $this->getSiswa($request);

        $totalHadir = Presensi::where('siswa_id', $siswa->id)->where('status', 'HADIR')->count();
        $totalPresensi = Presensi::where('siswa_id', $siswa->id)->count();
        $persenKehadiran = $totalPresensi > 0 ? round(($totalHadir / $totalPresensi) * 100, 1) : 100;

        $nilaiTerbaru = Nilai::with('mataPelajaran')->where('siswa_id', $siswa->id)->latest()->take(5)->get();
        $jadwalHariIni = Jadwal::with(['mataPelajaran', 'guru'])
            ->where('kelas_id', $siswa->kelas_id)
            ->get();

        $availableQuizzes = Quiz::with('bankSoal.mataPelajaran')
            ->where('kelas_id', $siswa->kelas_id)
            ->where('is_published', true)
            ->get();

        return response()->json([
            'siswa' => $siswa,
            'stat_kehadiran' => [
                'total_hadir' => $totalHadir,
                'total_pertemuan' => $totalPresensi,
                'persentase' => $persenKehadiran
            ],
            'nilai_terbaru' => $nilaiTerbaru,
            'jadwal_hari_ini' => $jadwalHariIni,
            'available_quizzes' => $availableQuizzes
        ]);
    }

    public function getJadwal(Request $request)
    {
        $siswa = $this->getSiswa($request);
        $jadwal = Jadwal::with(['mataPelajaran', 'guru'])
            ->where('kelas_id', $siswa->kelas_id)
            ->orderBy('jam_mulai', 'asc')
            ->get()
            ->groupBy('hari');

        return response()->json(['jadwal' => $jadwal, 'kelas' => $siswa->kelas]);
    }

    public function getNilai(Request $request)
    {
        $siswa = $this->getSiswa($request);
        $nilai = Nilai::with('mataPelajaran')
            ->where('siswa_id', $siswa->id)
            ->latest()
            ->get();

        $rataRata = $nilai->avg('nilai');

        return response()->json([
            'nilai' => $nilai,
            'rata_rata' => round($rataRata, 2)
        ]);
    }

    public function getPresensi(Request $request)
    {
        $siswa = $this->getSiswa($request);
        $presensi = Presensi::where('siswa_id', $siswa->id)->latest('tanggal')->get();

        $summary = [
            'HADIR' => $presensi->where('status', 'HADIR')->count(),
            'IZIN' => $presensi->where('status', 'IZIN')->count(),
            'SAKIT' => $presensi->where('status', 'SAKIT')->count(),
            'ALPHA' => $presensi->where('status', 'ALPHA')->count(),
        ];

        return response()->json(['presensi' => $presensi, 'summary' => $summary]);
    }

    public function getQuizzes(Request $request)
    {
        $siswa = $this->getSiswa($request);
        $quizzes = Quiz::with(['bankSoal.mataPelajaran', 'attempts' => fn($q) => $q->where('siswa_id', $siswa->id)->with('hasil')])
            ->where('kelas_id', $siswa->kelas_id)
            ->where('is_published', true)
            ->latest('waktu_mulai')
            ->get();

        return response()->json(['quizzes' => $quizzes]);
    }

    public function startQuiz(Request $request, $quizId)
    {
        $siswa = $this->getSiswa($request);
        $quiz = Quiz::with(['bankSoal.soal'])->where('id', $quizId)->where('kelas_id', $siswa->kelas_id)->firstOrFail();

        $existingAttempt = QuizAttempt::where('quiz_id', $quizId)->where('siswa_id', $siswa->id)->first();
        if ($existingAttempt && $existingAttempt->status === 'SUBMITTED') {
            return response()->json(['message' => 'Anda sudah mengerjakan quiz ini.'], 400);
        }

        if (!$existingAttempt) {
            $existingAttempt = QuizAttempt::create([
                'quiz_id' => $quizId,
                'siswa_id' => $siswa->id,
                'waktu_mulai' => now(),
                'status' => 'IN_PROGRESS'
            ]);
        }

        // Return quiz details with questions excluding correct answer keys to prevent cheating
        $soalList = $quiz->bankSoal->soal->map(function ($s) {
            return [
                'id' => $s->id,
                'tipe' => $s->tipe,
                'pertanyaan' => $s->pertanyaan,
                'pilihan' => $s->pilihan,
                'bobot' => $s->bobot,
                'urutan' => $s->urutan,
            ];
        });

        return response()->json([
            'attempt' => $existingAttempt,
            'quiz' => [
                'id' => $quiz->id,
                'judul' => $quiz->judul,
                'deskripsi' => $quiz->deskripsi,
                'durasi' => $quiz->durasi,
                'waktu_selesai' => $quiz->waktu_selesai,
            ],
            'soal' => $soalList
        ]);
    }

    public function submitQuiz(Request $request, $attemptId)
    {
        $siswa = $this->getSiswa($request);
        $attempt = QuizAttempt::with('quiz.bankSoal.soal')->where('id', $attemptId)->where('siswa_id', $siswa->id)->firstOrFail();

        if ($attempt->status === 'SUBMITTED') {
            return response()->json(['message' => 'Quiz sudah disubmit sebelumnya.'], 400);
        }

        $answers = $request->input('jawaban', []); // Array of [soal_id => jawaban_string]

        $totalSkor = 0;
        $totalBenar = 0;
        $totalSalah = 0;

        $soalMap = $attempt->quiz->bankSoal->soal->keyBy('id');

        foreach ($soalMap as $soalId => $soalObj) {
            $userAns = $answers[$soalId] ?? '';
            $isBenar = false;
            $skorSoal = 0;

            if ($soalObj->tipe === 'PILIHAN_GANDA' || $soalObj->tipe === 'ISIAN_SINGKAT') {
                if (trim(strtolower($userAns)) === trim(strtolower($soalObj->jawaban_benar))) {
                    $isBenar = true;
                    $skorSoal = $soalObj->bobot;
                    $totalBenar++;
                } else {
                    $totalSalah++;
                }
            }

            $totalSkor += $skorSoal;

            QuizJawaban::updateOrCreate(
                ['attempt_id' => $attemptId, 'soal_id' => $soalId],
                [
                    'jawaban' => $userAns,
                    'is_benar' => $isBenar,
                    'skor' => $skorSoal,
                    'waktu_jawab' => now(),
                ]
            );
        }

        $attempt->update([
            'waktu_selesai' => now(),
            'status' => 'SUBMITTED',
            'skor_akhir' => $totalSkor
        ]);

        $hasil = QuizHasil::create([
            'attempt_id' => $attemptId,
            'total_skor' => $totalSkor,
            'total_benar' => $totalBenar,
            'total_salah' => $totalSalah,
            'total_soal' => count($soalMap),
            'status' => $totalSkor >= 60 ? 'LULUS' : 'TIDAK LULUS'
        ]);

        return response()->json([
            'message' => 'Quiz berhasil disubmit!',
            'hasil' => $hasil,
            'skor_akhir' => $totalSkor
        ]);
    }
}
