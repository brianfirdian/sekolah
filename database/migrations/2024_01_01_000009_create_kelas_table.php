<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('kelas', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('nama'); // 10-A, 11-IPA-1
            $table->integer('tingkat'); // 10, 11, 12
            $table->string('jurusan')->nullable(); // IPA, IPS, Bahasa
            $table->string('tahun_ajaran');
            $table->foreignUuid('wali_kelas_id')->nullable()->constrained('organisasi');
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('kelas');
    }
};
