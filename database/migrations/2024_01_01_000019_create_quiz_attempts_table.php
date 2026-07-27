<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quiz_attempts', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('quiz_id')->constrained('quiz')->onDelete('cascade');
            $table->foreignUuid('siswa_id')->constrained('siswa')->onDelete('cascade');
            $table->timestamp('waktu_mulai');
            $table->timestamp('waktu_selesai')->nullable();
            $table->enum('status', ['IN_PROGRESS', 'SUBMITTED', 'TIMEOUT'])->default('IN_PROGRESS');
            $table->decimal('skor_akhir', 5, 2)->nullable();
            $table->timestamps();

            $table->unique(['quiz_id', 'siswa_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quiz_attempts');
    }
};
