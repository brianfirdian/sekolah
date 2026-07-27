<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Nilai;
use App\Models\Siswa;
use App\Models\MataPelajaran;
use App\Models\Kelas;

class NilaiController extends Controller
{
    public function index(Request $request)
    {
        $query = Nilai::with(['siswa.kelas', 'mataPelajaran', 'creator']);

        if ($request->filled('kelas_id')) {
            $query->whereHas('siswa', fn($q) => $q->where('kelas_id', $request->kelas_id));
        }

        if ($request->filled('mata_pelajaran_id')) {
            $query->where('mata_pelajaran_id', $request->mata_pelajaran_id);
        }

        if ($request->filled('jenis')) {
            $query->where('jenis', $request->jenis);
        }

        $nilai = $query->latest()->paginate(20);
        $kelas = Kelas::where('is_active', true)->get();
        $mapel = MataPelajaran::all();

        return response()->json([
            'nilai' => $nilai,
            'kelas' => $kelas,
            'mata_pelajaran' => $mapel
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'siswa_id' => 'required|exists:siswa,id',
            'mata_pelajaran_id' => 'required|exists:mata_pelajaran,id',
            'semester' => 'required|integer',
            'tahun_ajaran' => 'required|string',
            'nilai' => 'required|numeric|min:0|max:100',
            'jenis' => 'required|in:HARIAN,UTS,UAS,TUGAS,PRAKTIK,SIKAP',
            'catatan' => 'nullable|string'
        ]);

        $data = $request->all();
        $data['created_by_id'] = $request->user()->id;

        $nilai = Nilai::create($data);
        return response()->json(['message' => 'Nilai berhasil disimpan', 'nilai' => $nilai], 201);
    }

    public function update(Request $request, $id)
    {
        $nilai = Nilai::findOrFail($id);
        $request->validate([
            'nilai' => 'required|numeric|min:0|max:100',
            'catatan' => 'nullable|string'
        ]);

        $nilai->update([
            'nilai' => $request->nilai,
            'catatan' => $request->catatan,
        ]);

        return response()->json(['message' => 'Nilai berhasil diperbarui', 'nilai' => $nilai]);
    }

    public function destroy($id)
    {
        $nilai = Nilai::findOrFail($id);
        $nilai->delete();
        return response()->json(['message' => 'Nilai berhasil dihapus']);
    }
}
