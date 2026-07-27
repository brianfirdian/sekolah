<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Organisasi;
use App\Models\Jabatan;

class OrganisasiController extends Controller
{
    public function index()
    {
        $organisasi = Organisasi::with('jabatan')->orderBy('urutan', 'asc')->get();
        $jabatan = Jabatan::orderBy('tingkat', 'asc')->get();
        return response()->json([
            'organisasi' => $organisasi,
            'jabatan' => $jabatan
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama' => 'required|string|max:255',
            'jabatan_id' => 'required|exists:jabatan,id',
            'nip' => 'nullable|string',
            'email' => 'nullable|email',
            'telepon' => 'nullable|string',
            'bio' => 'nullable|string',
            'foto' => 'nullable|string',
            'urutan' => 'nullable|integer',
            'is_active' => 'boolean'
        ]);

        $org = Organisasi::create($request->all());
        return response()->json(['message' => 'Anggota organisasi berhasil ditambahkan', 'organisasi' => $org], 201);
    }

    public function update(Request $request, $id)
    {
        $org = Organisasi::findOrFail($id);
        $org->update($request->all());
        return response()->json(['message' => 'Data organisasi berhasil diperbarui', 'organisasi' => $org]);
    }

    public function destroy($id)
    {
        $org = Organisasi::findOrFail($id);
        $org->delete();
        return response()->json(['message' => 'Anggota organisasi berhasil dihapus']);
    }

    public function storeJabatan(Request $request)
    {
        $request->validate([
            'nama' => 'required|string|unique:jabatan,nama',
            'tingkat' => 'required|integer'
        ]);

        $jabatan = Jabatan::create($request->all());
        return response()->json(['message' => 'Jabatan berhasil dibuat', 'jabatan' => $jabatan], 201);
    }
}
