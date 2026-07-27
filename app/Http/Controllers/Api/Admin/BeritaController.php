<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Berita;
use App\Models\KategoriBerita;
use Illuminate\Support\Str;

class BeritaController extends Controller
{
    public function index(Request $request)
    {
        $query = Berita::with(['kategori', 'penulis']);

        if ($request->filled('search')) {
            $query->where('judul', 'ILIKE', '%' . $request->search . '%');
        }
        if ($request->filled('kategori_id')) {
            $query->where('kategori_id', $request->kategori_id);
        }

        $berita = $query->latest()->paginate(15);
        $kategori = KategoriBerita::all();

        return response()->json([
            'berita' => $berita,
            'kategori' => $kategori
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'judul' => 'required|string|max:255',
            'konten' => 'required|string',
            'kategori_id' => 'required|exists:kategori_berita,id',
            'excerpt' => 'nullable|string',
            'thumbnail' => 'nullable|string',
            'is_published' => 'boolean',
        ]);

        $berita = Berita::create([
            'judul' => $request->judul,
            'slug' => Str::slug($request->judul) . '-' . Str::random(5),
            'konten' => $request->konten,
            'excerpt' => $request->excerpt ?? Str::limit(strip_tags($request->konten), 150),
            'thumbnail' => $request->thumbnail ?? 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80',
            'kategori_id' => $request->kategori_id,
            'penulis_id' => $request->user()->id,
            'is_published' => $request->is_published ?? true,
            'published_at' => ($request->is_published ?? true) ? now() : null,
            'meta_title' => $request->meta_title ?? $request->judul,
            'meta_description' => $request->meta_description ?? $request->excerpt,
        ]);

        return response()->json(['message' => 'Berita berhasil dibuat', 'berita' => $berita], 201);
    }

    public function update(Request $request, $id)
    {
        $berita = Berita::findOrFail($id);

        $request->validate([
            'judul' => 'required|string|max:255',
            'konten' => 'required|string',
            'kategori_id' => 'required|exists:kategori_berita,id',
            'is_published' => 'boolean',
        ]);

        $berita->update([
            'judul' => $request->judul,
            'konten' => $request->konten,
            'excerpt' => $request->excerpt ?? Str::limit(strip_tags($request->konten), 150),
            'thumbnail' => $request->thumbnail ?? $berita->thumbnail,
            'kategori_id' => $request->kategori_id,
            'is_published' => $request->is_published ?? $berita->is_published,
            'published_at' => $request->is_published && !$berita->published_at ? now() : $berita->published_at,
        ]);

        return response()->json(['message' => 'Berita berhasil diperbarui', 'berita' => $berita]);
    }

    public function destroy($id)
    {
        $berita = Berita::findOrFail($id);
        $berita->delete();
        return response()->json(['message' => 'Berita berhasil dihapus']);
    }

    public function storeKategori(Request $request)
    {
        $request->validate([
            'nama' => 'required|string|unique:kategori_berita,nama',
            'deskripsi' => 'nullable|string'
        ]);

        $kategori = KategoriBerita::create([
            'nama' => $request->nama,
            'slug' => Str::slug($request->nama),
            'deskripsi' => $request->deskripsi
        ]);

        return response()->json(['message' => 'Kategori berhasil dibuat', 'kategori' => $kategori], 201);
    }
}
