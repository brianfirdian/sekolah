<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quiz_jawaban', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('attempt_id')->constrained('quiz_attempts')->onDelete('cascade');
            $table->foreignUuid('soal_id')->constrained('soal');
            $table->text('jawaban');
            $table->boolean('is_benar')->nullable();
            $table->decimal('skor', 5, 2)->default(0);
            $table->timestamp('waktu_jawab')->useCurrent();
            $table->timestamps();

            $table->unique(['attempt_id', 'soal_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quiz_jawaban');
    }
};
