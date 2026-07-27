# SCHEMA — Database Schema Document
## Website Sekolah Digital (SekolahKu)

**Stack:** Laravel 11 + Eloquent ORM + PostgreSQL 16 + Laravel Migrations

---

### 1. Entity Relationship Diagram (ERD)

```
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│                                    DATABASE ERD                                              │
│                                                                                             │
│   ┌─────────────┐       ┌─────────────┐       ┌─────────────┐       ┌─────────────┐        │
│   │   users     │       │   roles     │       │  berita     │       │kategori_    │        │
│   ├─────────────┤       ├─────────────┤       ├─────────────┤       │  berita     │        │
│   │ id (PK)     │◄──────│ id (PK)     │       │ id (PK)     │◄──────├─────────────┤        │
│   │ email (UQ)  │       │ name (UQ)   │       │ judul       │       │ id (PK)     │        │
│   │ password    │       │ description │       │ slug (UQ)   │       │ nama (UQ)   │        │
│   │ nama        │       │ permissions │       │ konten      │       │ slug (UQ)   │        │
│   │ role_id (FK)├──────►│ created_at  │       │ excerpt     │       │ deskripsi   │        │
│   │ avatar      │       └─────────────┘       │ thumbnail   │       │ created_at  │        │
│   │ is_active   │                             │ kategori_id │       └─────────────┘        │
│   │ created_at  │                             │ penulis_id  │                              │
│   │ updated_at  │                             │ is_published│                              │
│   └─────────────┘                             │ published_at│                              │
│        ▲                                      │ created_at  │                              │
│        │                                      │ updated_at  │                              │
│        │                                      └─────────────┘                              │
│        │                                                                                     │
│        │                                      ┌─────────────┐       ┌─────────────┐        │
│        │                                      │ kurikulum   │       │mata_pela-   │        │
│        │                                      ├─────────────┤       │   jaran     │        │
│        │                                      │ id (PK)     │◄──────├─────────────┤        │
│        │                                      │ nama        │       │ id (PK)     │        │
│        │                                      │ deskripsi   │       │ nama        │        │
│        │                                      │ jenjang     │       │ kode (UQ)   │        │
│        │                                      │ semester    │       │ kelas       │        │
│        │                                      │ tahun_ajaran│       │kurikulum_id │        │
│        │                                      │ is_active   │       └─────────────┘        │
│        │                                      │ created_at  │                              │
│        │                                      │ updated_at  │                              │
│        │                                      └─────────────┘                              │
│        │                                                                                     │
│        │                                      ┌─────────────┐       ┌─────────────┐        │
│        │                                      │ organisasi  │       │  jabatan    │        │
│        │                                      ├─────────────┤       ├─────────────┤        │
│        │                                      │ id (PK)     │◄──────│ id (PK)     │        │
│        │                                      │ nama        │       │ nama (UQ)   │        │
│        │                                      │ nip (UQ)    │       │ tingkat     │        │
│        │                                      │ foto        │       │ created_at  │        │
│        │                                      │ jabatan_id  │       └─────────────┘        │
│        │                                      │ email       │                              │
│        │                                      │ telepon     │                              │
│        │                                      │ is_active   │                              │
│        │                                      │ created_at  │                              │
│        │                                      │ updated_at  │                              │
│        │                                      └─────────────┘                              │
│        │                                                                                     │
│        │                                      ┌─────────────┐                              │
│        │                                      │   kontak    │                              │
│        │                                      ├─────────────┤                              │
│        │                                      │ id (PK)     │                              │
│        │                                      │ alamat      │                              │
│        │                                      │ telepon     │                              │
│        │                                      │ email       │                              │
│        │                                      │ website     │                              │
│        │                                      │ maps_embed  │                              │
│        │                                      │social_media │                              │
│        │                                      │jam_operasi  │                              │
│        │                                      │ updated_at  │                              │
│        │                                      └─────────────┘                              │
│        │                                                                                     │
│        │       ┌─────────────┐       ┌─────────────┐       ┌─────────────┐                  │
│        │       │   siswa     │       │   kelas     │       │  orangtua   │                  │
│        │       ├─────────────┤       ├─────────────┤       ├─────────────┤                  │
│        │       │ id (PK)     │       │ id (PK)     │       │ id (PK)     │                  │
│        │       │ user_id (FK)├──────►│ nama        │       │ user_id (FK)├──────► users     │
│        │       │ nis (UQ)    │       │ tingkat     │       │ nama        │                  │
│        │       │ nisn (UQ)   │       │ jurusan     │       │ telepon     │                  │
│        │       │ nama        │       │tahun_ajaran │       │ pekerjaan   │                  │
│        │       │jenis_kelamin│       │wali_kelas_id├──────►│ alamat      │                  │
│        │       │tempat_lahir │       │ is_active   │       │ created_at  │                  │
│        │       │tgl_lahir    │       │ created_at  │       │ updated_at  │                  │
│        │       │ alamat      │       └─────────────┘       └──────┬──────┘                  │
│        │       │ kelas_id (FK)└                                    │                         │
│        │       │ agama       │       ┌───────────────────────────┘                         │
│        │       │ created_at  │       │                                                     │
│        │       │ updated_at  │       ▼                                                     │
│        │       └─────────────┘       ┌─────────────┐                                        │
│        │                             │orangtua_    │                                        │
│        │                             │   siswa     │                                        │
│        │                             ├─────────────┤                                        │
│        │                             │ id (PK)     │                                        │
│        │                             │orangtua_id  │                                        │
│        │                             │ siswa_id    │                                        │
│        │                             │ hubungan    │                                        │
│        │                             │ created_at  │                                        │
│        │                             └─────────────┘                                        │
│        │                                                                                     │
│        │       ┌─────────────┐       ┌─────────────┐       ┌─────────────┐                  │
│        │       │  presensi   │       │   nilai     │       │   jadwal    │                  │
│        │       ├─────────────┤       ├─────────────┤       ├─────────────┤                  │
│        │       │ id (PK)     │       │ id (PK)     │       │ id (PK)     │                  │
│        │       │ siswa_id(FK)├──────►│ siswa_id(FK)├──────►│ kelas_id(FK)│                  │
│        │       │ tanggal     │       │mata_pelajar-│       │mata_pelajar-│                  │
│        │       │ status      │       │  an_id (FK) │       │  an_id (FK) │                  │
│        │       │ keterangan  │       │ semester    │       │ hari        │                  │
│        │       │created_by_id├──────►│tahun_ajaran │       │ jam_mulai   │                  │
│        │       │ created_at  │       │ nilai       │       │jam_selesai  │                  │
│        │       │ updated_at  │       │ jenis       │       │ ruang       │                  │
│        │       └─────────────┘       │created_by_id├──────►│ guru_id(FK) │                  │
│        │                             │ created_at  │       │tahun_ajaran │                  │
│        │                             │ updated_at  │       │ semester    │                  │
│        │                             └─────────────┘       │ is_active   │                  │
│        │                                                     │ created_at  │                  │
│        │                                                     │ updated_at  │                  │
│        │                                                     └─────────────┘                  │
│        │                                                                                     │
│        │       ┌─────────────┐       ┌─────────────┐       ┌─────────────┐                  │
│        │       │  bank_soal  │       │    soal     │       │   quiz      │                  │
│        │       ├─────────────┤       ├─────────────┤       ├─────────────┤                  │
│        │       │ id (PK)     │◄──────│ id (PK)     │       │ id (PK)     │                  │
│        │       │ nama        │       │bank_soal_id │       │bank_soal_id │                  │
│        │       │mata_pelajar-│       │ tipe        │       │ judul       │                  │
│        │       │  an_id (FK) │       │ pertanyaan  │       │ deskripsi   │                  │
│        │       │ kelas       │       │ pilihan     │       │ kelas_id(FK)│                  │
│        │       │ semester    │       │jawaban_benar│       │waktu_mulai  │                  │
│        │       │created_by_id├──────►│ bobot       │       │waktu_selesai│                  │
│        │       │ created_at  │       │ urutan      │       │ durasi      │                  │
│        │       │ updated_at  │       │ created_at  │       │max_attempts │                  │
│        │       └─────────────┘       │ updated_at  │       │is_published │                  │
│        │                             └─────────────┘       │ status      │                  │
│        │                                                    │created_by_id├──────► users     │
│        │                                                    │ created_at  │                  │
│        │                                                    │ updated_at  │                  │
│        │                                                    └─────────────┘                  │
│        │                                                                                     │
│        │       ┌─────────────┐       ┌─────────────┐       ┌─────────────┐                  │
│        │       │quiz_attempt │       │quiz_jawaban │       │ quiz_hasil  │                  │
│        │       ├─────────────┤       ├─────────────┤       ├─────────────┤                  │
│        │       │ id (PK)     │       │ id (PK)     │       │ id (PK)     │                  │
│        │       │ quiz_id(FK) │       │attempt_id(FK)       │attempt_id(FK)                  │
│        │       │ siswa_id(FK)├──────►│ soal_id(FK) │       │ total_skor  │                  │
│        │       │ waktu_mulai │       │ jawaban     │       │total_benar  │                  │
│        │       │waktu_selesai│       │ is_benar    │       │total_salah  │                  │
│        │       │ status      │       │ skor        │       │ status      │                  │
│        │       │ skor_akhir  │       │waktu_jawab  │       │ created_at  │                  │
│        │       │ created_at  │       │ created_at  │       │ updated_at  │                  │
│        │       │ updated_at  │       └─────────────┘       └─────────────┘                  │
│        │       └─────────────┘                                                              │
│        │                                                                                     │
│        │       ┌─────────────┐                                                             │
│        │       │  settings   │                                                             │
│        │       ├─────────────┤                                                             │
│        │       │ id (PK)     │                                                             │
│        │       │ key (UQ)    │                                                             │
│        │       │ value       │                                                             │
│        │       │ group       │                                                             │
│        │       │ updated_at  │                                                             │
│        │       └─────────────┘                                                             │
│        │                                                                                     │
│        │       ┌─────────────┐                                                             │
│        │       │activity_log │                                                             │
│        │       ├─────────────┤                                                             │
│        │       │ id (PK)     │                                                             │
│        │       │ user_id(FK) │                                                             │
│        │       │ action      │                                                             │
│        │       │ entity      │                                                             │
│        │       │ entity_id   │                                                             │
│        │       │ details     │                                                             │
│        │       │ ip_address  │                                                             │
│        │       │ user_agent  │                                                             │
│        │       │ created_at  │                                                             │
│        │       └─────────────┘                                                             │
│        │                                                                                     │
└────────┴─────────────────────────────────────────────────────────────────────────────────────┘
```

---

### 2. Laravel Migrations

```php
// database/migrations/0001_01_01_000000_create_roles_table.php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('roles', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('name')->unique(); // superadmin, admin_frontend, admin_backend, siswa, orangtua
            $table->text('description')->nullable();
            $table->json('permissions')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('roles');
    }
};
```

```php
// database/migrations/0001_01_01_000001_create_users_table.php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('email')->unique();
            $table->string('password');
            $table->string('nama');
            $table->string('avatar')->nullable();
            $table->foreignUuid('role_id')->constrained('roles');
            $table->boolean('is_active')->default(true);
            $table->rememberToken();
            $table->timestamps();
        });

        Schema::create('password_reset_tokens', function (Blueprint $table) {
            $table->string('email')->primary();
            $table->string('token');
            $table->timestamp('created_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('users');
        Schema::dropIfExists('password_reset_tokens');
    }
};
```

```php
// database/migrations/2024_01_01_000002_create_kontak_table.php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('kontak', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->text('alamat');
            $table->string('telepon');
            $table->string('email');
            $table->string('website')->nullable();
            $table->text('maps_embed')->nullable();
            $table->json('social_media')->nullable();
            $table->json('jam_operasional')->nullable();
            $table->timestamp('updated_at')->useCurrent();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('kontak');
    }
};
```

```php
// database/migrations/2024_01_01_000003_create_kategori_berita_table.php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('kategori_berita', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('nama')->unique();
            $table->string('slug')->unique();
            $table->text('deskripsi')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('kategori_berita');
    }
};
```

```php
// database/migrations/2024_01_01_000004_create_berita_table.php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('berita', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('judul');
            $table->string('slug')->unique();
            $table->longText('konten');
            $table->text('excerpt')->nullable();
            $table->string('thumbnail')->nullable();
            $table->foreignUuid('kategori_id')->constrained('kategori_berita');
            $table->foreignUuid('penulis_id')->constrained('users');
            $table->boolean('is_published')->default(false);
            $table->timestamp('published_at')->nullable();
            $table->string('meta_title')->nullable();
            $table->text('meta_description')->nullable();
            $table->timestamps();

            $table->index(['is_published', 'published_at']);
            $table->index('slug');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('berita');
    }
};
```

```php
// database/migrations/2024_01_01_000005_create_kurikulum_table.php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('kurikulum', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('nama');
            $table->text('deskripsi')->nullable();
            $table->string('jenjang'); // SD, SMP, SMA, SMK
            $table->integer('semester');
            $table->string('tahun_ajaran');
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('kurikulum');
    }
};
```

```php
// database/migrations/2024_01_01_000006_create_mata_pelajaran_table.php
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
```

```php
// database/migrations/2024_01_01_000007_create_jabatan_table.php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('jabatan', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('nama')->unique();
            $table->integer('tingkat')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('jabatan');
    }
};
```

```php
// database/migrations/2024_01_01_000008_create_organisasi_table.php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('organisasi', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('nama');
            $table->string('nip')->unique()->nullable();
            $table->string('foto')->nullable();
            $table->foreignUuid('jabatan_id')->constrained('jabatan');
            $table->string('email')->nullable();
            $table->string('telepon')->nullable();
            $table->text('alamat')->nullable();
            $table->longText('bio')->nullable();
            $table->boolean('is_active')->default(true);
            $table->integer('urutan')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('organisasi');
    }
};
```

```php
// database/migrations/2024_01_01_000009_create_kelas_table.php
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
```

```php
// database/migrations/2024_01_01_000010_create_siswa_table.php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('siswa', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('user_id')->unique()->constrained('users')->onDelete('cascade');
            $table->string('nis')->unique();
            $table->string('nisn')->unique()->nullable();
            $table->string('nama');
            $table->enum('jenis_kelamin', ['LAKI_LAKI', 'PEREMPUAN']);
            $table->string('tempat_lahir')->nullable();
            $table->date('tanggal_lahir')->nullable();
            $table->text('alamat')->nullable();
            $table->string('agama')->nullable();
            $table->foreignUuid('kelas_id')->constrained('kelas');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('siswa');
    }
};
```

```php
// database/migrations/2024_01_01_000011_create_orangtua_table.php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('orangtua', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('user_id')->unique()->constrained('users')->onDelete('cascade');
            $table->string('nama');
            $table->string('telepon');
            $table->string('pekerjaan')->nullable();
            $table->text('alamat')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('orangtua');
    }
};
```

```php
// database/migrations/2024_01_01_000012_create_orangtua_siswa_table.php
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
```

```php
// database/migrations/2024_01_01_000013_create_presensi_table.php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('presensi', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('siswa_id')->constrained('siswa')->onDelete('cascade');
            $table->date('tanggal');
            $table->enum('status', ['HADIR', 'IZIN', 'SAKIT', 'ALPHA']);
            $table->text('keterangan')->nullable();
            $table->foreignUuid('created_by_id')->constrained('users');
            $table->timestamps();

            $table->unique(['siswa_id', 'tanggal']);
            $table->index('tanggal');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('presensi');
    }
};
```

```php
// database/migrations/2024_01_01_000014_create_nilai_table.php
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
```

```php
// database/migrations/2024_01_01_000015_create_jadwal_table.php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('jadwal', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('kelas_id')->constrained('kelas');
            $table->foreignUuid('mata_pelajaran_id')->constrained('mata_pelajaran');
            $table->enum('hari', ['SENIN', 'SELASA', 'RABU', 'KAMIS', 'JUMAT', 'SABTU']);
            $table->time('jam_mulai');
            $table->time('jam_selesai');
            $table->string('ruang')->nullable();
            $table->foreignUuid('guru_id')->nullable()->constrained('organisasi');
            $table->string('tahun_ajaran');
            $table->integer('semester');
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->index(['kelas_id', 'hari']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('jadwal');
    }
};
```

```php
// database/migrations/2024_01_01_000016_create_bank_soal_table.php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bank_soal', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('nama');
            $table->foreignUuid('mata_pelajaran_id')->constrained('mata_pelajaran');
            $table->integer('kelas');
            $table->integer('semester');
            $table->text('deskripsi')->nullable();
            $table->foreignUuid('created_by_id')->constrained('users');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bank_soal');
    }
};
```

```php
// database/migrations/2024_01_01_000017_create_soal_table.php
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
```

```php
// database/migrations/2024_01_01_000018_create_quiz_table.php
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
```

```php
// database/migrations/2024_01_01_000019_create_quiz_attempts_table.php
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
```

```php
// database/migrations/2024_01_01_000020_create_quiz_jawaban_table.php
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
```

```php
// database/migrations/2024_01_01_000021_create_quiz_hasil_table.php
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
```

```php
// database/migrations/2024_01_01_000022_create_settings_table.php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('settings', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('key')->unique();
            $table->text('value');
            $table->string('group')->default('general');
            $table->timestamp('updated_at')->useCurrent();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('settings');
    }
};
```

```php
// database/migrations/2024_01_01_000023_create_activity_logs_table.php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('activity_logs', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->foreignUuid('user_id')->nullable()->constrained('users');
            $table->string('action');
            $table->string('entity');
            $table->string('entity_id')->nullable();
            $table->json('details')->nullable();
            $table->string('ip_address')->nullable();
            $table->text('user_agent')->nullable();
            $table->timestamps();

            $table->index(['user_id', 'created_at']);
            $table->index(['entity', 'entity_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('activity_logs');
    }
};
```

```php
// database/migrations/2024_01_01_000024_create_personal_access_tokens_table.php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('personal_access_tokens', function (Blueprint $table) {
            $table->id();
            $table->morphs('tokenable');
            $table->string('name');
            $table->string('token', 64)->unique();
            $table->text('abilities')->nullable();
            $table->timestamp('last_used_at')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('personal_access_tokens');
    }
};
```

---

### 3. Eloquent Models & Relationships

```php
// app/Models/User.php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable, HasUuids;

    protected $fillable = ['email', 'password', 'nama', 'avatar', 'role_id', 'is_active'];
    protected $hidden = ['password', 'remember_token'];
    protected $casts = ['password' => 'hashed', 'is_active' => 'boolean'];

    public function role()
    {
        return $this->belongsTo(Role::class);
    }

    public function siswa()
    {
        return $this->hasOne(Siswa::class);
    }

    public function orangtua()
    {
        return $this->hasOne(Orangtua::class);
    }

    public function berita()
    {
        return $this->hasMany(Berita::class, 'penulis_id');
    }

    public function bankSoal()
    {
        return $this->hasMany(BankSoal::class, 'created_by_id');
    }

    public function quiz()
    {
        return $this->hasMany(Quiz::class, 'created_by_id');
    }

    public function presensiCreated()
    {
        return $this->hasMany(Presensi::class, 'created_by_id');
    }

    public function nilaiCreated()
    {
        return $this->hasMany(Nilai::class, 'created_by_id');
    }

    public function activities()
    {
        return $this->hasMany(ActivityLog::class);
    }

    public function hasRole($roles)
    {
        return in_array($this->role->name, (array) $roles);
    }
}
```

```php
// app/Models/Role.php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Role extends Model
{
    use HasFactory, HasUuids;

    protected $fillable = ['name', 'description', 'permissions'];
    protected $casts = ['permissions' => 'array'];
    public $timestamps = false;

    public function users()
    {
        return $this->hasMany(User::class);
    }
}
```

```php
// app/Models/Berita.php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Berita extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'berita';
    protected $fillable = [
        'judul', 'slug', 'konten', 'excerpt', 'thumbnail',
        'kategori_id', 'penulis_id', 'is_published', 'published_at',
        'meta_title', 'meta_description'
    ];
    protected $casts = [
        'is_published' => 'boolean',
        'published_at' => 'datetime',
    ];

    public function kategori()
    {
        return $this->belongsTo(KategoriBerita::class, 'kategori_id');
    }

    public function penulis()
    {
        return $this->belongsTo(User::class, 'penulis_id');
    }

    protected static function booted()
    {
        static::saved(function () {
            cache()->forget('berita:published');
        });
    }
}
```

```php
// app/Models/Siswa.php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class Siswa extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'siswa';
    protected $fillable = [
        'user_id', 'nis', 'nisn', 'nama', 'jenis_kelamin',
        'tempat_lahir', 'tanggal_lahir', 'alamat', 'agama', 'kelas_id'
    ];
    protected $casts = [
        'tanggal_lahir' => 'date',
        'jenis_kelamin' => 'string',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function kelas()
    {
        return $this->belongsTo(Kelas::class);
    }

    public function presensi()
    {
        return $this->hasMany(Presensi::class);
    }

    public function nilai()
    {
        return $this->hasMany(Nilai::class);
    }

    public function quizAttempts()
    {
        return $this->hasMany(QuizAttempt::class);
    }

    public function orangtua()
    {
        return $this->belongsToMany(Orangtua::class, 'orangtua_siswa')
            ->withPivot('hubungan')
            ->withTimestamps();
    }
}
```

```php
// app/Models/Quiz.php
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
        'is_published' => 'boolean',
        'show_hasil' => 'boolean',
        'show_pembahasan' => 'boolean',
    ];

    public function bankSoal()
    {
        return $this->belongsTo(BankSoal::class);
    }

    public function kelas()
    {
        return $this->belongsTo(Kelas::class);
    }

    public function attempts()
    {
        return $this->hasMany(QuizAttempt::class);
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by_id');
    }

    public function scopePublished($query)
    {
        return $query->where('is_published', true)
            ->where('status', 'PUBLISHED');
    }

    public function scopeAvailableForSiswa($query, Siswa $siswa)
    {
        return $query->published()
            ->where('kelas_id', $siswa->kelas_id)
            ->where('waktu_mulai', '<=', now())
            ->where('waktu_selesai', '>=', now());
    }
}
```

```php
// app/Models/QuizAttempt.php
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;

class QuizAttempt extends Model
{
    use HasFactory, HasUuids;

    protected $table = 'quiz_attempts';
    protected $fillable = [
        'quiz_id', 'siswa_id', 'waktu_mulai', 'waktu_selesai',
        'status', 'skor_akhir'
    ];
    protected $casts = [
        'waktu_mulai' => 'datetime',
        'waktu_selesai' => 'datetime',
    ];

    public function quiz()
    {
        return $this->belongsTo(Quiz::class);
    }

    public function siswa()
    {
        return $this->belongsTo(Siswa::class);
    }

    public function jawaban()
    {
        return $this->hasMany(QuizJawaban::class, 'attempt_id');
    }

    public function hasil()
    {
        return $this->hasOne(QuizHasil::class, 'attempt_id');
    }
}
```

---

### 4. Model Relationships Summary

| Model | Relationships |
|-------|--------------|
| User | belongsTo Role, hasOne Siswa, hasOne Orangtua, hasMany Berita, hasMany BankSoal, hasMany Quiz |
| Role | hasMany User |
| Berita | belongsTo KategoriBerita, belongsTo User (penulis) |
| Kurikulum | hasMany MataPelajaran |
| MataPelajaran | belongsTo Kurikulum, hasMany Nilai, hasMany Jadwal, hasMany BankSoal |
| Kelas | hasMany Siswa, hasMany Jadwal, hasMany Quiz, belongsTo Organisasi (waliKelas) |
| Siswa | belongsTo User, belongsTo Kelas, hasMany Presensi, hasMany Nilai, hasMany QuizAttempt, belongsToMany Orangtua |
| Orangtua | belongsTo User, belongsToMany Siswa |
| Presensi | belongsTo Siswa, belongsTo User (createdBy) |
| Nilai | belongsTo Siswa, belongsTo MataPelajaran, belongsTo User (createdBy) |
| Jadwal | belongsTo Kelas, belongsTo MataPelajaran, belongsTo Organisasi (guru) |
| BankSoal | belongsTo MataPelajaran, belongsTo User (createdBy), hasMany Soal, hasMany Quiz |
| Soal | belongsTo BankSoal, hasMany QuizJawaban |
| Quiz | belongsTo BankSoal, belongsTo Kelas, belongsTo User (createdBy), hasMany QuizAttempt |
| QuizAttempt | belongsTo Quiz, belongsTo Siswa, hasMany QuizJawaban, hasOne QuizHasil |
| QuizJawaban | belongsTo QuizAttempt, belongsTo Soal |
| QuizHasil | belongsTo QuizAttempt |
| Organisasi | belongsTo Jabatan, belongsTo Kelas (as waliKelas), hasMany Jadwal (as guru) |

---

### 5. Database Seeders

```php
// database/seeders/RoleSeeder.php
<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Role;

class RoleSeeder extends Seeder
{
    public function run(): void
    {
        $roles = [
            [
                'name' => 'superadmin',
                'description' => 'Administrator utama dengan akses penuh',
                'permissions' => ['*']
            ],
            [
                'name' => 'admin_frontend',
                'description' => 'Mengelola konten publik website',
                'permissions' => [
                    'frontend:view', 'frontend:berita:*', 'frontend:kurikulum:*',
                    'frontend:organisasi:*', 'frontend:kontak:*', 'frontend:konten:manage'
                ]
            ],
            [
                'name' => 'admin_backend',
                'description' => 'Mengelola data akademik dan ujian',
                'permissions' => [
                    'academic:presensi:*', 'academic:nilai:*', 'academic:jadwal:*',
                    'quiz:banksoal:*', 'quiz:soal:*', 'quiz:penjadwalan:*', 'quiz:hasil:read'
                ]
            ],
            [
                'name' => 'siswa',
                'description' => 'Mengakses data akademik dan mengerjakan quiz',
                'permissions' => [
                    'portal:siswa', 'portal:self:read', 'portal:self:presensi',
                    'portal:self:nilai', 'portal:self:jadwal', 'portal:self:quiz',
                    'quiz:attempt', 'quiz:hasil:read'
                ]
            ],
            [
                'name' => 'orangtua',
                'description' => 'Memantau perkembangan akademik anak',
                'permissions' => [
                    'portal:orangtua', 'portal:self:read', 'portal:self:presensi',
                    'portal:self:nilai', 'portal:self:jadwal'
                ]
            ],
        ];

        foreach ($roles as $role) {
            Role::create($role);
        }
    }
}
```

```php
// database/seeders/UserSeeder.php
<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Role;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $superadminRole = Role::where('name', 'superadmin')->first();

        User::create([
            'email' => 'superadmin@sekolahku.id',
            'password' => Hash::make('SuperAdmin123!'),
            'nama' => 'Super Administrator',
            'role_id' => $superadminRole->id,
            'is_active' => true,
        ]);
    }
}
```

---

### 6. Migration Commands

```bash
# Create all tables
php artisan migrate

# Fresh migrate with seed
php artisan migrate:fresh --seed

# Rollback last batch
php artisan migrate:rollback

# Reset all migrations
php artisan migrate:reset

# Check migration status
php artisan migrate:status

# Create new migration
php artisan make:migration create_nama_table

# Run specific seeder
php artisan db:seed --class=RoleSeeder
```
