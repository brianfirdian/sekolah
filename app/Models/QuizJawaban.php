<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class QuizJawaban extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'quiz_jawaban';
    protected $fillable = [
        'attempt_id', 'soal_id', 'jawaban', 'is_benar', 'skor', 'waktu_jawab'
    ];
    protected $casts = [
        'is_benar' => 'boolean',
        'skor' => 'float',
        'waktu_jawab' => 'datetime',
    ];

    public function attempt()
    {
        return $this->belongsTo(QuizAttempt::class, 'attempt_id');
    }

    public function soal()
    {
        return $this->belongsTo(Soal::class, 'soal_id');
    }
}
