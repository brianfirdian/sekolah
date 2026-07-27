<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Nilai extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'nilai';
    protected $fillable = [
        'siswa_id', 'mata_pelajaran_id', 'semester', 'tahun_ajaran',
        'nilai', 'jenis', 'catatan', 'created_by_id'
    ];
    protected $casts = [
        'nilai' => 'float',
        'semester' => 'integer',
    ];

    public function siswa()
    {
        return $this->belongsTo(Siswa::class);
    }

    public function mataPelajaran()
    {
        return $this->belongsTo(MataPelajaran::class, 'mata_pelajaran_id');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by_id');
    }
}
