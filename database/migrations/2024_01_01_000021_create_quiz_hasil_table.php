<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quiz_hasil', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('attempt_id')->unique()->constrained('quiz_attempts')->onDelete('cascade');
            $table->decimal('total_skor', 5, 2);
            $table->integer('total_benar');
            $table->integer('total_salah');
            $table->integer('total_soal');
            $table->string('status')->nullable(); // LULUS / TIDAK LULUS
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quiz_hasil');
    }
};
