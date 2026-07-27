<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Kurikulum extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'kurikulum';
    protected $fillable = [
        'nama', 'deskripsi', 'jenjang', 'semester', 'tahun_ajaran', 'is_active'
    ];
    protected $casts = [
        'is_active' => 'boolean',
        'semester' => 'integer'
    ];

    public function mataPelajaran()
    {
        return $this->hasMany(MataPelajaran::class, 'kurikulum_id');
    }
}
