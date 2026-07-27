<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class QuizAttempt extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'quiz_attempts';
    protected $fillable = [
        'quiz_id', 'siswa_id', 'waktu_mulai', 'waktu_selesai',
        'status', 'skor_akhir'
    ];
    protected $casts = [
        'waktu_mulai' => 'datetime',
        'waktu_selesai' => 'datetime',
        'skor_akhir' => 'float',
    ];

    public function quiz()
    {
        return $this->belongsTo(Quiz::class, 'quiz_id');
    }

    public function siswa()
    {
        return $this->belongsTo(Siswa::class, 'siswa_id');
    }

    public function jawaban()
    {
        return $this->hasMany(QuizJawaban::class, 'attempt_id');
    }

    public function hasil()
    {
        return $this->hasOne(QuizHasil::class, 'attempt_id');
    }
}
