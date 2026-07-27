<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quiz', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('bank_soal_id')->constrained('bank_soal');
            $table->string('judul');
            $table->text('deskripsi')->nullable();
            $table->foreignUuid('kelas_id')->constrained('kelas');
            $table->timestamp('waktu_mulai');
            $table->timestamp('waktu_selesai');
            $table->integer('durasi'); // minutes
            $table->integer('jumlah_soal');
            $table->integer('max_attempts')->default(1);
            $table->boolean('is_published')->default(false);
            $table->enum('status', ['DRAFT', 'PUBLISHED', 'SELESAI'])->default('DRAFT');
            $table->boolean('show_hasil')->default(true);
            $table->boolean('show_pembahasan')->default(false);
            $table->foreignUuid('created_by_id')->constrained('users');
            $table->timestamps();

            $table->index(['kelas_id', 'status']);
            $table->index(['waktu_mulai', 'waktu_selesai']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quiz');
    }
};
