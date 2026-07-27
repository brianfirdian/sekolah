<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class QuizHasil extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'quiz_hasil';
    protected $fillable = [
        'attempt_id', 'total_skor', 'total_benar', 'total_salah', 'total_soal', 'status'
    ];
    protected $casts = [
        'total_skor' => 'float',
        'total_benar' => 'integer',
        'total_salah' => 'integer',
        'total_soal' => 'integer',
    ];

    public function attempt()
    {
        return $this->belongsTo(QuizAttempt::class, 'attempt_id');
    }
}
