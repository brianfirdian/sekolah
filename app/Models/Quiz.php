<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Quiz extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'quiz';
    protected $fillable = [
        'bank_soal_id', 'judul', 'deskripsi', 'kelas_id',
        'waktu_mulai', 'waktu_selesai', 'durasi', 'jumlah_soal',
        'max_attempts', 'is_published', 'status',
        'show_hasil', 'show_pembahasan', 'created_by_id'
    ];
    protected $casts = [
        'waktu_mulai' => 'datetime',
        'waktu_selesai' => 'datetime',
        'durasi' => 'integer',
        'jumlah_soal' => 'integer',
        'max_attempts' => 'integer',
        'is_published' => 'boolean',
        'show_hasil' => 'boolean',
        'show_pembahasan' => 'boolean',
    ];

    public function bankSoal()
    {
        return $this->belongsTo(BankSoal::class, 'bank_soal_id');
    }

    public function kelas()
    {
        return $this->belongsTo(Kelas::class, 'kelas_id');
    }

    public function attempts()
    {
        return $this->hasMany(QuizAttempt::class, 'quiz_id');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by_id');
    }

    public function scopePublished($query)
    {
        return $query->where('is_published', true)->where('status', 'PUBLISHED');
    }

    public function scopeAvailableForSiswa($query, Siswa $siswa)
    {
        return $query->published()
            ->where('kelas_id', $siswa->kelas_id)
            ->where('waktu_mulai', '<=', now())
            ->where('waktu_selesai', '>=', now());
    }
}
