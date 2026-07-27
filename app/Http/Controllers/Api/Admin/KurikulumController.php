<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Kurikulum;
use App\Models\MataPelajaran;

class KurikulumController extends Controller
{
    public function index()
    {
        $kurikulum = Kurikulum::with('mataPelajaran')->latest()->get();
        return response()->json(['kurikulum' => $kurikulum]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama' => 'required|string|max:255',
            'jenjang' => 'required|string',
            'semester' => 'required|integer',
            'tahun_ajaran' => 'required|string',
            'deskripsi' => 'nullable|string',
            'is_active' => 'boolean'
        ]);

        $kurikulum = Kurikulum::create($request->all());
        return response()->json(['message' => 'Kurikulum berhasil dibuat', 'kurikulum' => $kurikulum], 201);
    }

    public function update(Request $request, $id)
    {
        $kurikulum = Kurikulum::findOrFail($id);
        $kurikulum->update($request->all());
        return response()->json(['message' => 'Kurikulum berhasil diperbarui', 'kurikulum' => $kurikulum]);
    }

    public function destroy($id)
    {
        $kurikulum = Kurikulum::findOrFail($id);
        $kurikulum->delete();
        return response()->json(['message' => 'Kurikulum berhasil dihapus']);
    }

    public function storeMapel(Request $request)
    {
        $request->validate([
            'nama' => 'required|string',
            'kode' => 'required|string',
            'kelas' => 'required|integer',
            'kurikulum_id' => 'required|exists:kurikulum,id'
        ]);

        $mapel = MataPelajaran::create($request->all());
        return response()->json(['message' => 'Mata pelajaran berhasil ditambahkan', 'mata_pelajaran' => $mapel], 201);
    }

    public function destroyMapel($id)
    {
        $mapel = MataPelajaran::findOrFail($id);
        $mapel->delete();
        return response()->json(['message' => 'Mata pelajaran berhasil dihapus']);
    }
}
