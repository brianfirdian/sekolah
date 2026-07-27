<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Role;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    public function index()
    {
        $users = User::with(['role', 'siswa', 'orangtua'])->latest()->get();
        $roles = Role::all();
        return response()->json([
            'users' => $users,
            'roles' => $roles
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'nama' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:6',
            'role_id' => 'required|exists:roles,id',
        ]);

        $user = User::create([
            'nama' => $request->nama,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role_id' => $request->role_id,
            'is_active' => $request->is_active ?? true,
        ]);

        return response()->json(['message' => 'Pengguna berhasil dibuat', 'user' => $user], 201);
    }

    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);

        $request->validate([
            'nama' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $id,
            'role_id' => 'required|exists:roles,id',
            'is_active' => 'boolean'
        ]);

        $user->nama = $request->nama;
        $user->email = $request->email;
        $user->role_id = $request->role_id;
        $user->is_active = $request->is_active ?? $user->is_active;

        if ($request->filled('password')) {
            $user->password = Hash::make($request->password);
        }

        $user->save();

        return response()->json(['message' => 'Pengguna berhasil diperbarui', 'user' => $user]);
    }

    public function destroy($id)
    {
        $user = User::findOrFail($id);
        if ($user->role && $user->role->name === 'superadmin' && User::whereHas('role', fn($q) => $q->where('name', 'superadmin'))->count() <= 1) {
            return response()->json(['message' => 'Tidak dapat menghapus superadmin terakhir!'], 422);
        }
        $user->delete();
        return response()->json(['message' => 'Pengguna berhasil dihapus']);
    }
}
