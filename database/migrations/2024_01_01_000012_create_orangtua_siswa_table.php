<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('orangtua_siswa', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('orangtua_id')->constrained('orangtua')->onDelete('cascade');
            $table->foreignUuid('siswa_id')->constrained('siswa')->onDelete('cascade');
            $table->string('hubungan'); // Ayah, Ibu, Wali
            $table->timestamps();

            $table->unique(['orangtua_id', 'siswa_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('orangtua_siswa');
    }
};
