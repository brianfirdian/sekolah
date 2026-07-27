<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Organisasi extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'organisasi';
    protected $fillable = [
        'nama', 'nip', 'foto', 'jabatan_id', 'email',
        'telepon', 'alamat', 'bio', 'is_active', 'urutan'
    ];
    protected $casts = [
        'is_active' => 'boolean',
        'urutan' => 'integer',
    ];

    public function jabatan()
    {
        return $this->belongsTo(Jabatan::class, 'jabatan_id');
    }

    public function kelasWali()
    {
        return $this->hasMany(Kelas::class, 'wali_kelas_id');
    }

    public function jadwal()
    {
        return $this->hasMany(Jadwal::class, 'guru_id');
    }
}
