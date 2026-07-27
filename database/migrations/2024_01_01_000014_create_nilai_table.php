<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('nilai', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('siswa_id')->constrained('siswa')->onDelete('cascade');
            $table->foreignUuid('mata_pelajaran_id')->constrained('mata_pelajaran');
            $table->integer('semester');
            $table->string('tahun_ajaran');
            $table->decimal('nilai', 5, 2);
            $table->enum('jenis', ['HARIAN', 'UTS', 'UAS', 'TUGAS', 'PRAKTIK', 'SIKAP']);
            $table->text('catatan')->nullable();
            $table->foreignUuid('created_by_id')->constrained('users');
            $table->timestamps();

            $table->index(['siswa_id', 'semester', 'tahun_ajaran']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('nilai');
    }
};
