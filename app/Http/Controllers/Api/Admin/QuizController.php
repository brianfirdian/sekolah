<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Quiz;
use App\Models\BankSoal;
use App\Models\Kelas;
use App\Models\QuizAttempt;

class QuizController extends Controller
{
    public function index()
    {
        $quiz = Quiz::with(['bankSoal.mataPelajaran', 'kelas', 'creator'])->withCount('attempts')->latest()->get();
        $bankSoal = BankSoal::withCount('soal')->get();
        $kelas = Kelas::where('is_active', true)->get();

        return response()->json([
            'quiz' => $quiz,
            'bank_soal' => $bankSoal,
            'kelas' => $kelas
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'bank_soal_id' => 'required|exists:bank_soal,id',
            'judul' => 'required|string|max:255',
            'kelas_id' => 'required|exists:kelas,id',
            'waktu_mulai' => 'required|date',
            'waktu_selesai' => 'required|date|after:waktu_mulai',
            'durasi' => 'required|integer|min:1',
            'jumlah_soal' => 'required|integer|min:1',
            'deskripsi' => 'nullable|string',
            'is_published' => 'boolean'
        ]);

        $data = $request->all();
        $data['created_by_id'] = $request->user()->id;
        $data['status'] = $request->is_published ? 'PUBLISHED' : 'DRAFT';

        $quiz = Quiz::create($data);
        return response()->json(['message' => 'Quiz/Ujian berhasil dijadwalkan', 'quiz' => $quiz], 201);
    }

    public function update(Request $request, $id)
    {
        $quiz = Quiz::findOrFail($id);
        $request->validate([
            'judul' => 'required|string|max:255',
            'waktu_mulai' => 'required|date',
            'waktu_selesai' => 'required|date',
            'durasi' => 'required|integer',
            'is_published' => 'boolean'
        ]);

        $quiz->update($request->all());
        $quiz->status = $quiz->is_published ? 'PUBLISHED' : 'DRAFT';
        $quiz->save();

        return response()->json(['message' => 'Quiz berhasil diperbarui', 'quiz' => $quiz]);
    }

    public function destroy($id)
    {
        $quiz = Quiz::findOrFail($id);
        $quiz->delete();
        return response()->json(['message' => 'Quiz berhasil dihapus']);
    }

    public function getResults($id)
    {
        $quiz = Quiz::with(['bankSoal.mataPelajaran', 'kelas'])->findOrFail($id);
        $attempts = QuizAttempt::with(['siswa', 'hasil', 'jawaban.soal'])->where('quiz_id', $id)->get();

        return response()->json([
            'quiz' => $quiz,
            'attempts' => $attempts
        ]);
    }
}
