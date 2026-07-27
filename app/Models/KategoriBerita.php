<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class KategoriBerita extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'kategori_berita';
    protected $fillable = ['nama', 'slug', 'deskripsi'];

    public function berita()
    {
        return $this->hasMany(Berita::class, 'kategori_id');
    }
}
