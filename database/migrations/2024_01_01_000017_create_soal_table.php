<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('soal', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('bank_soal_id')->constrained('bank_soal')->onDelete('cascade');
            $table->enum('tipe', ['PILIHAN_GANDA', 'ESSAY', 'ISIAN_SINGKAT']);
            $table->longText('pertanyaan');
            $table->json('pilihan')->nullable(); // For PG
            $table->text('jawaban_benar');
            $table->integer('bobot')->default(1);
            $table->integer('urutan')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('soal');
    }
};
