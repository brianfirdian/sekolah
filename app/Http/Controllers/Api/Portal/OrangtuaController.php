<?php

namespace App\Http\Controllers\Api\Portal;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Orangtua;
use App\Models\Siswa;
use App\Models\Jadwal;
use App\Models\Nilai;
use App\Models\Presensi;

class OrangtuaController extends Controller
{
    private function getOrangtua(Request $request)
    {
        $orangtua = Orangtua::with('siswa.kelas')->where('user_id', $request->user()->id)->first();
        if (!$orangtua) {
            abort(403, 'Profil orang tua tidak ditemukan untuk akun ini.');
        }
        return $orangtua;
    }

    public function getDashboard(Request $request)
    {
        $orangtua = $this->getOrangtua($request);
        $children = $orangtua->siswa;

        if ($children->isEmpty()) {
            return response()->json([
                'orangtua' => $orangtua,
                'children' => [],
                'message' => 'Belum ada data siswa yang terhubung dengan akun ini.'
            ]);
        }

        $selectedChild = $children->first();
        if ($request->filled('siswa_id')) {
            $selectedChild = $children->firstWhere('id', $request->siswa_id) ?? $selectedChild;
        }

        $presensi = Presensi::where('siswa_id', $selectedChild->id)->latest('tanggal')->take(10)->get();
        $totalHadir = Presensi::where('siswa_id', $selectedChild->id)->where('status', 'HADIR')->count();
        $totalPertemuan = Presensi::where('siswa_id', $selectedChild->id)->count();

        $nilai = Nilai::with('mataPelajaran')->where('siswa_id', $selectedChild->id)->latest()->get();
        $jadwal = Jadwal::with(['mataPelajaran', 'guru'])->where('kelas_id', $selectedChild->kelas_id)->get();

        return response()->json([
            'orangtua' => $orangtua,
            'children' => $children,
            'selected_child' => $selectedChild,
            'presensi' => [
                'logs' => $presensi,
                'total_hadir' => $totalHadir,
                'total_pertemuan' => $totalPertemuan,
                'persentase' => $totalPertemuan > 0 ? round(($totalHadir / $totalPertemuan) * 100, 1) : 100
            ],
            'nilai' => $nilai,
            'jadwal' => $jadwal,
        ]);
    }

    public function getChildAcademic($siswaId)
    {
        $siswa = Siswa::with('kelas')->findOrFail($siswaId);
        $presensi = Presensi::where('siswa_id', $siswaId)->latest('tanggal')->get();
        $nilai = Nilai::with('mataPelajaran')->where('siswa_id', $siswaId)->latest()->get();
        $jadwal = Jadwal::with(['mataPelajaran', 'guru'])->where('kelas_id', $siswa->kelas_id)->orderBy('jam_mulai', 'asc')->get()->groupBy('hari');

        return response()->json([
            'siswa' => $siswa,
            'presensi' => $presensi,
            'nilai' => $nilai,
            'jadwal' => $jadwal
        ]);
    }
}
