<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('mata_pelajaran', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('nama');
            $table->string('kode');
            $table->integer('kelas'); // 10, 11, 12
            $table->foreignUuid('kurikulum_id')->constrained('kurikulum')->onDelete('cascade');
            $table->timestamps();

            $table->unique(['kode', 'kelas']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('mata_pelajaran');
    }
};
