<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Presensi;
use App\Models\Siswa;
use App\Models\Kelas;

class PresensiController extends Controller
{
    public function index(Request $request)
    {
        $query = Presensi::with(['siswa.kelas', 'creator']);

        if ($request->filled('kelas_id')) {
            $query->whereHas('siswa', fn($q) => $q->where('kelas_id', $request->kelas_id));
        }

        if ($request->filled('tanggal')) {
            $query->where('tanggal', $request->tanggal);
        }

        $presensi = $query->latest('tanggal')->paginate(20);
        $kelas = Kelas::where('is_active', true)->get();

        return response()->json([
            'presensi' => $presensi,
            'kelas' => $kelas
        ]);
    }

    public function getSiswaByKelas($kelasId)
    {
        $siswa = Siswa::where('kelas_id', $kelasId)->get();
        return response()->json(['siswa' => $siswa]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'siswa_id' => 'required|exists:siswa,id',
            'tanggal' => 'required|date',
            'status' => 'required|in:HADIR,IZIN,SAKIT,ALPHA',
            'keterangan' => 'nullable|string'
        ]);

        $presensi = Presensi::updateOrCreate(
            ['siswa_id' => $request->siswa_id, 'tanggal' => $request->tanggal],
            [
                'status' => $request->status,
                'keterangan' => $request->keterangan,
                'created_by_id' => $request->user()->id,
            ]
        );

        return response()->json(['message' => 'Data presensi berhasil disimpan', 'presensi' => $presensi]);
    }

    public function bulkStore(Request $request)
    {
        $request->validate([
            'tanggal' => 'required|date',
            'presensi_data' => 'required|array',
            'presensi_data.*.siswa_id' => 'required|exists:siswa,id',
            'presensi_data.*.status' => 'required|in:HADIR,IZIN,SAKIT,ALPHA',
            'presensi_data.*.keterangan' => 'nullable|string'
        ]);

        foreach ($request->presensi_data as $item) {
            Presensi::updateOrCreate(
                ['siswa_id' => $item['siswa_id'], 'tanggal' => $request->tanggal],
                [
                    'status' => $item['status'],
                    'keterangan' => $item['keterangan'] ?? null,
                    'created_by_id' => $request->user()->id,
                ]
            );
        }

        return response()->json(['message' => 'Presensi massal berhasil disimpan']);
    }

    public function destroy($id)
    {
        $presensi = Presensi::findOrFail($id);
        $presensi->delete();
        return response()->json(['message' => 'Data presensi berhasil dihapus']);
    }
}
