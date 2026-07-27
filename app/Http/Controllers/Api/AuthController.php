<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string',
        ]);

        $user = User::with(['role', 'siswa.kelas', 'orangtua.siswa.kelas'])->where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Email atau password yang Anda masukkan salah.'],
            ]);
        }

        if (!$user->is_active) {
            return response()->json([
                'message' => 'Akun Anda telah dinonaktifkan. Silakan hubungi administrator.'
            ], 403);
        }

        $token = $user->createToken('auth-token')->plainTextToken;

        return response()->json([
            'message' => 'Login berhasil',
            'token' => $token,
            'user' => [
                'id' => $user->id,
                'nama' => $user->nama,
                'email' => $user->email,
                'avatar' => $user->avatar,
                'role' => $user->role->name,
                'role_description' => $user->role->description,
                'permissions' => $user->role->permissions ?? [],
                'siswa' => $user->siswa,
                'orangtua' => $user->orangtua,
            ]
        ]);
    }

    public function me(Request $request)
    {
        $user = $request->user()->load(['role', 'siswa.kelas', 'orangtua.siswa.kelas']);
        return response()->json([
            'user' => [
                'id' => $user->id,
                'nama' => $user->nama,
                'email' => $user->email,
                'avatar' => $user->avatar,
                'role' => $user->role->name,
                'role_description' => $user->role->description,
                'permissions' => $user->role->permissions ?? [],
                'siswa' => $user->siswa,
                'orangtua' => $user->orangtua,
            ]
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Berhasil logout']);
    }
}
