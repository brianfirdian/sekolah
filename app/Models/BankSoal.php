<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class BankSoal extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'bank_soal';
    protected $fillable = [
        'nama', 'mata_pelajaran_id', 'kelas', 'semester', 'deskripsi', 'created_by_id'
    ];
    protected $casts = [
        'kelas' => 'integer',
        'semester' => 'integer',
    ];

    public function mataPelajaran()
    {
        return $this->belongsTo(MataPelajaran::class, 'mata_pelajaran_id');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by_id');
    }

    public function soal()
    {
        return $this->hasMany(Soal::class, 'bank_soal_id');
    }

    public function quiz()
    {
        return $this->hasMany(Quiz::class, 'bank_soal_id');
    }
}
