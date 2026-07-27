<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Jadwal extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'jadwal';
    protected $fillable = [
        'kelas_id', 'mata_pelajaran_id', 'hari', 'jam_mulai',
        'jam_selesai', 'ruang', 'guru_id', 'tahun_ajaran', 'semester', 'is_active'
    ];
    protected $casts = [
        'is_active' => 'boolean',
        'semester' => 'integer',
    ];

    public function kelas()
    {
        return $this->belongsTo(Kelas::class);
    }

    public function mataPelajaran()
    {
        return $this->belongsTo(MataPelajaran::class, 'mata_pelajaran_id');
    }

    public function guru()
    {
        return $this->belongsTo(Organisasi::class, 'guru_id');
    }
}
