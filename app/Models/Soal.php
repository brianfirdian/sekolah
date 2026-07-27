<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Soal extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'soal';
    protected $fillable = [
        'bank_soal_id', 'tipe', 'pertanyaan', 'pilihan', 'jawaban_benar', 'bobot', 'urutan'
    ];
    protected $casts = [
        'pilihan' => 'array',
        'bobot' => 'integer',
        'urutan' => 'integer',
    ];

    public function bankSoal()
    {
        return $this->belongsTo(BankSoal::class, 'bank_soal_id');
    }

    public function quizJawaban()
    {
        return $this->hasMany(QuizJawaban::class, 'soal_id');
    }
}
