<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Jadwal;
use App\Models\Kelas;
use App\Models\MataPelajaran;
use App\Models\Organisasi;

class JadwalController extends Controller
{
    public function index(Request $request)
    {
        $query = Jadwal::with(['kelas', 'mataPelajaran', 'guru']);

        if ($request->filled('kelas_id')) {
            $query->where('kelas_id', $request->kelas_id);
        }

        if ($request->filled('hari')) {
            $query->where('hari', $request->hari);
        }

        $jadwal = $query->orderBy('hari', 'asc')->orderBy('jam_mulai', 'asc')->get();
        $kelas = Kelas::where('is_active', true)->get();
        $mapel = MataPelajaran::all();
        $guru = Organisasi::whereHas('jabatan', fn($q) => $q->where('nama', 'LIKE', '%Guru%'))->get();

        return response()->json([
            'jadwal' => $jadwal,
            'kelas' => $kelas,
            'mata_pelajaran' => $mapel,
            'guru' => $guru
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'kelas_id' => 'required|exists:kelas,id',
            'mata_pelajaran_id' => 'required|exists:mata_pelajaran,id',
            'hari' => 'required|in:SENIN,SELASA,RABU,KAMIS,JUMAT,SABTU',
            'jam_mulai' => 'required',
            'jam_selesai' => 'required',
            'ruang' => 'nullable|string',
            'guru_id' => 'nullable|exists:organisasi,id',
            'tahun_ajaran' => 'required|string',
            'semester' => 'required|integer',
        ]);

        $jadwal = Jadwal::create($request->all());
        return response()->json(['message' => 'Jadwal pelajaran berhasil ditambahkan', 'jadwal' => $jadwal], 201);
    }

    public function update(Request $request, $id)
    {
        $jadwal = Jadwal::findOrFail($id);
        $jadwal->update($request->all());
        return response()->json(['message' => 'Jadwal pelajaran berhasil diperbarui', 'jadwal' => $jadwal]);
    }

    public function destroy($id)
    {
        $jadwal = Jadwal::findOrFail($id);
        $jadwal->delete();
        return response()->json(['message' => 'Jadwal pelajaran berhasil dihapus']);
    }
}
