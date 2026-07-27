<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Siswa extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'siswa';
    protected $fillable = [
        'user_id', 'nis', 'nisn', 'nama', 'jenis_kelamin',
        'tempat_lahir', 'tanggal_lahir', 'alamat', 'agama', 'kelas_id'
    ];
    protected $casts = [
        'tanggal_lahir' => 'date',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function kelas()
    {
        return $this->belongsTo(Kelas::class);
    }

    public function presensi()
    {
        return $this->hasMany(Presensi::class);
    }

    public function nilai()
    {
        return $this->hasMany(Nilai::class);
    }

    public function quizAttempts()
    {
        return $this->hasMany(QuizAttempt::class);
    }

    public function orangtua()
    {
        return $this->belongsToMany(Orangtua::class, 'orangtua_siswa')
            ->withPivot('hubungan')
            ->withTimestamps();
    }
}
