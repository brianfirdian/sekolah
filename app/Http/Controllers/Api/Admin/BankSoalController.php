<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\BankSoal;
use App\Models\Soal;
use App\Models\MataPelajaran;

class BankSoalController extends Controller
{
    public function index()
    {
        $bankSoal = BankSoal::with(['mataPelajaran', 'creator'])->withCount('soal')->latest()->get();
        $mapel = MataPelajaran::all();
        return response()->json(['bank_soal' => $bankSoal, 'mata_pelajaran' => $mapel]);
    }

    public function show($id)
    {
        $bankSoal = BankSoal::with(['mataPelajaran', 'soal' => fn($q) => $q->orderBy('urutan', 'asc')])->findOrFail($id);
        return response()->json(['bank_soal' => $bankSoal]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama' => 'required|string|max:255',
            'mata_pelajaran_id' => 'required|exists:mata_pelajaran,id',
            'kelas' => 'required|integer',
            'semester' => 'required|integer',
            'deskripsi' => 'nullable|string'
        ]);

        $data = $request->all();
        $data['created_by_id'] = $request->user()->id;

        $bank = BankSoal::create($data);
        return response()->json(['message' => 'Bank soal berhasil dibuat', 'bank_soal' => $bank], 201);
    }

    public function storeSoal(Request $request, $bankSoalId)
    {
        $bank = BankSoal::findOrFail($bankSoalId);

        $request->validate([
            'tipe' => 'required|in:PILIHAN_GANDA,ESSAY,ISIAN_SINGKAT',
            'pertanyaan' => 'required|string',
            'pilihan' => 'nullable|array',
            'jawaban_benar' => 'required|string',
            'bobot' => 'required|integer|min:1',
        ]);

        $maxUrutan = Soal::where('bank_soal_id', $bankSoalId)->max('urutan') ?? 0;

        $soal = Soal::create([
            'bank_soal_id' => $bankSoalId,
            'tipe' => $request->tipe,
            'pertanyaan' => $request->pertanyaan,
            'pilihan' => $request->pilihan,
            'jawaban_benar' => $request->jawaban_benar,
            'bobot' => $request->bobot,
            'urutan' => $maxUrutan + 1,
        ]);

        return response()->json(['message' => 'Soal berhasil ditambahkan', 'soal' => $soal], 201);
    }

    public function destroySoal($id)
    {
        $soal = Soal::findOrFail($id);
        $soal->delete();
        return response()->json(['message' => 'Soal berhasil dihapus']);
    }

    public function destroy($id)
    {
        $bank = BankSoal::findOrFail($id);
        $bank->delete();
        return response()->json(['message' => 'Bank soal berhasil dihapus']);
    }
}
