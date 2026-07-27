<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Kelas extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'kelas';
    protected $fillable = [
        'nama', 'tingkat', 'jurusan', 'tahun_ajaran', 'wali_kelas_id', 'is_active'
    ];
    protected $casts = [
        'tingkat' => 'integer',
        'is_active' => 'boolean',
    ];

    public function waliKelas()
    {
        return $this->belongsTo(Organisasi::class, 'wali_kelas_id');
    }

    public function siswa()
    {
        return $this->hasMany(Siswa::class, 'kelas_id');
    }

    public function jadwal()
    {
        return $this->hasMany(Jadwal::class, 'kelas_id');
    }

    public function quiz()
    {
        return $this->hasMany(Quiz::class, 'kelas_id');
    }
}
