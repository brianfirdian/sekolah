<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Kontak;
use App\Models\Setting;

class KontakController extends Controller
{
    public function index()
    {
        $kontak = Kontak::first();
        $settings = Setting::all()->pluck('value', 'key');
        return response()->json([
            'kontak' => $kontak,
            'settings' => $settings
        ]);
    }

    public function updateKontak(Request $request)
    {
        $kontak = Kontak::first() ?? new Kontak();

        $request->validate([
            'alamat' => 'required|string',
            'telepon' => 'required|string',
            'email' => 'required|email',
            'website' => 'nullable|string',
            'maps_embed' => 'nullable|string',
            'social_media' => 'nullable|array',
            'jam_operasional' => 'nullable|array',
        ]);

        $kontak->fill($request->all());
        $kontak->save();

        return response()->json(['message' => 'Informasi kontak berhasil diperbarui', 'kontak' => $kontak]);
    }

    public function updateSettings(Request $request)
    {
        $request->validate([
            'settings' => 'required|array'
        ]);

        foreach ($request->settings as $key => $value) {
            Setting::updateOrCreate(['key' => $key], ['value' => $value]);
        }

        return response()->json(['message' => 'Pengaturan sistem berhasil disimpan']);
    }
}
