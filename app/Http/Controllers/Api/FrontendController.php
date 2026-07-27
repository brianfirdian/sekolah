<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Berita;
use App\Models\KategoriBerita;
use App\Models\Kurikulum;
use App\Models\Organisasi;
use App\Models\Kontak;
use App\Models\Setting;
use App\Models\Siswa;

class FrontendController extends Controller
{
    public function getBeranda()
    {
        $latestBerita = Berita::with(['kategori', 'penulis'])
            ->where('is_published', true)
            ->latest('published_at')
            ->take(3)
            ->get();

        $kepalaSekolah = Organisasi::with('jabatan')
            ->whereHas('jabatan', fn($q) => $q->where('nama', 'LIKE', '%Kepala Sekolah%'))
            ->first();

        $stats = [
            'total_siswa' => Siswa::count(),
            'total_guru' => Organisasi::whereHas('jabatan', fn($q) => $q->where('nama', 'LIKE', '%Guru%'))->count(),
            'total_kegiatan' => Berita::where('is_published', true)->count(),
            'tahun_ajaran' => Setting::where('key', 'academic_year')->value('value') ?? '2024/2025',
        ];

        $kontak = Kontak::first();

        return response()->json([
            'school_name' => Setting::where('key', 'school_name')->value('value') ?? 'SekolahKu Digital Academy',
            'tagline' => Setting::where('key', 'school_tagline')->value('value') ?? 'Membentuk Generasi Cerdas & Berkarakter',
            'latest_berita' => $latestBerita,
            'kepala_sekolah' => $kepalaSekolah,
            'stats' => $stats,
            'kontak' => $kontak,
        ]);
    }

    public function getBerita(Request $request)
    {
        $query = Berita::with(['kategori', 'penulis'])->where('is_published', true);

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function($q) use ($search) {
                $q->where('judul', 'ILIKE', "%{$search}%")
                  ->orWhere('excerpt', 'ILIKE', "%{$search}%")
                  ->orWhere('konten', 'ILIKE', "%{$search}%");
            });
        }

        if ($request->filled('kategori')) {
            $query->whereHas('kategori', fn($q) => $q->where('slug', $request->kategori));
        }

        $berita = $query->latest('published_at')->paginate(9);
        $kategori = KategoriBerita::withCount(['berita' => fn($q) => $q->where('is_published', true)])->get();

        return response()->json([
            'berita' => $berita,
            'kategori' => $kategori
        ]);
    }

    public function getBeritaDetail($slug)
    {
        $berita = Berita::with(['kategori', 'penulis'])->where('slug', $slug)->firstOrFail();
        $related = Berita::with(['kategori', 'penulis'])
            ->where('is_published', true)
            ->where('id', '!=', $berita->id)
            ->where('kategori_id', $berita->kategori_id)
            ->latest('published_at')
            ->take(3)
            ->get();

        return response()->json([
            'berita' => $berita,
            'related' => $related
        ]);
    }

    public function getKurikulum()
    {
        $kurikulum = Kurikulum::with('mataPelajaran')->where('is_active', true)->get();
        return response()->json(['kurikulum' => $kurikulum]);
    }

    public function getOrganisasi()
    {
        $organisasi = Organisasi::with('jabatan')
            ->where('is_active', true)
            ->orderBy('urutan', 'asc')
            ->get();

        $grouped = [
            'kepala_sekolah' => $organisasi->filter(fn($o) => str_contains(strtolower($o->jabatan->nama ?? ''), 'kepala sekolah') && !str_contains(strtolower($o->jabatan->nama ?? ''), 'wakil'))->values(),
            'pengurus' => $organisasi->filter(fn($o) => str_contains(strtolower($o->jabatan->nama ?? ''), 'wakil') || str_contains(strtolower($o->jabatan->nama ?? ''), 'tata usaha') || str_contains(strtolower($o->jabatan->nama ?? ''), 'pengurus'))->values(),
            'guru' => $organisasi->filter(fn($o) => str_contains(strtolower($o->jabatan->nama ?? ''), 'guru'))->values(),
            'semua' => $organisasi
        ];

        return response()->json(['organisasi' => $grouped]);
    }

    public function getKontak()
    {
        $kontak = Kontak::first();
        return response()->json(['kontak' => $kontak]);
    }
}
