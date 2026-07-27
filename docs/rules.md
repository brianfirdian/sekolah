# RULES — Business Rules & Access Control Document
## Website Sekolah Digital (SekolahKu)

**Stack:** Laravel 11 + React 18 + PostgreSQL 16 + Laravel Sanctum

---

### 1. Access Control Matrix (RBAC)

#### 1.1 Permission Definitions

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        PERMISSION DEFINITIONS                              │
│                                                                              │
│  Frontend Permissions:                                                       │
│    - frontend:view        → Melihat halaman frontend publik                  │
│    - frontend:berita:create  → Membuat berita                              │
│    - frontend:berita:read    → Melihat daftar berita (admin)               │
│    - frontend:berita:update  → Mengedit berita                             │
│    - frontend:berita:delete  → Menghapus berita                            │
│    - frontend:kurikulum:*    → CRUD kurikulum                              │
│    - frontend:organisasi:*   → CRUD organisasi                               │
│    - frontend:kontak:*       → CRUD kontak                                   │
│    - frontend:konten:manage  → Mengelola semua konten frontend               │
│                                                                              │
│  Academic Permissions:                                                       │
│    - academic:presensi:create  → Input presensi                              │
│    - academic:presensi:read    → Melihat presensi                            │
│    - academic:presensi:update  → Update presensi                             │
│    - academic:nilai:create     → Input nilai                                 │
│    - academic:nilai:read       → Melihat nilai                               │
│    - academic:nilai:update     → Update nilai                                │
│    - academic:jadwal:*         → CRUD jadwal                                 │
│                                                                              │
│  Quiz Permissions:                                                           │
│    - quiz:banksoal:*         → CRUD bank soal                                │
│    - quiz:soal:*             → CRUD soal                                      │
│    - quiz:penjadwalan:*      → CRUD penjadwalan quiz                        │
│    - quiz:attempt            → Mengerjakan quiz                              │
│    - quiz:hasil:read         → Melihat hasil quiz                            │
│                                                                              │
│  System Permissions:                                                         │
│    - users:*                 → CRUD users & roles                           │
│    - settings:*              → Mengubah pengaturan sistem                     │
│    - activity:read           → Melihat log aktivitas                        │
│    - reports:export          → Export laporan                                │
│                                                                              │
│  Portal Permissions:                                                         │
│    - portal:siswa            → Akses portal siswa                            │
│    - portal:orangtua         → Akses portal orangtua                         │
│    - portal:self:read        → Melihat data sendiri                         │
│    - portal:self:presensi    → Melihat presensi sendiri/anak                 │
│    - portal:self:nilai       → Melihat nilai sendiri/anak                    │
│    - portal:self:jadwal      → Melihat jadwal sendiri/anak                   │
│    - portal:self:quiz        → Mengerjakan quiz                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### 1.2 Role-Permission Mapping (Laravel Gates)

```php
// app/Providers/AuthServiceProvider.php

class AuthServiceProvider extends ServiceProvider
{
    protected $policies = [
        Berita::class => BeritaPolicy::class,
        Kurikulum::class => KurikulumPolicy::class,
        Organisasi::class => OrganisasiPolicy::class,
        Presensi::class => PresensiPolicy::class,
        Nilai::class => NilaiPolicy::class,
        Jadwal::class => JadwalPolicy::class,
        BankSoal::class => BankSoalPolicy::class,
        Quiz::class => QuizPolicy::class,
        User::class => UserPolicy::class,
    ];

    public function boot(): void
    {
        // Role-based Gates
        Gate::define('manage-frontend', function (User $user) {
            return in_array($user->role->name, ['superadmin', 'admin_frontend']);
        });

        Gate::define('manage-backend', function (User $user) {
            return in_array($user->role->name, ['superadmin', 'admin_backend']);
        });

        Gate::define('manage-users', function (User $user) {
            return $user->role->name === 'superadmin';
        });

        Gate::define('access-siswa-portal', function (User $user) {
            return $user->role->name === 'siswa';
        });

        Gate::define('access-orangtua-portal', function (User $user) {
            return $user->role->name === 'orangtua';
        });

        // Permission-based Gates
        Gate::define('create-berita', function (User $user) {
            return $user->hasRole(['superadmin', 'admin_frontend']);
        });

        Gate::define('manage-presensi', function (User $user) {
            return $user->hasRole(['superadmin', 'admin_backend']);
        });

        Gate::define('manage-nilai', function (User $user) {
            return $user->hasRole(['superadmin', 'admin_backend']);
        });

        Gate::define('manage-quiz', function (User $user) {
            return $user->hasRole(['superadmin', 'admin_backend']);
        });

        Gate::define('attempt-quiz', function (User $user) {
            return $user->role->name === 'siswa';
        });
    }
}
```

#### 1.3 Laravel Policies

```php
// app/Policies/BeritaPolicy.php

class BeritaPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasRole(['superadmin', 'admin_frontend']);
    }

    public function view(User $user, Berita $berita): bool
    {
        return $user->hasRole(['superadmin', 'admin_frontend']);
    }

    public function create(User $user): bool
    {
        return $user->hasRole(['superadmin', 'admin_frontend']);
    }

    public function update(User $user, Berita $berita): bool
    {
        // Superadmin can edit all, admin_frontend can edit their own
        if ($user->role->name === 'superadmin') return true;
        return $user->id === $berita->penulis_id;
    }

    public function delete(User $user, Berita $berita): bool
    {
        if ($user->role->name === 'superadmin') return true;
        return $user->id === $berita->penulis_id;
    }

    public function publish(User $user): bool
    {
        return $user->hasRole(['superadmin', 'admin_frontend']);
    }
}
```

```php
// app/Policies/PresensiPolicy.php

class PresensiPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasRole(['superadmin', 'admin_backend']);
    }

    public function viewSiswa(User $user, Siswa $siswa): bool
    {
        // Siswa can view their own
        if ($user->role->name === 'siswa' && $user->siswa?->id === $siswa->id) {
            return true;
        }
        // Orangtua can view their child's
        if ($user->role->name === 'orangtua') {
            return $user->orangtua?->siswa()->where('siswa.id', $siswa->id)->exists();
        }
        return $user->hasRole(['superadmin', 'admin_backend']);
    }

    public function create(User $user): bool
    {
        return $user->hasRole(['superadmin', 'admin_backend']);
    }

    public function update(User $user, Presensi $presensi): bool
    {
        return $user->hasRole(['superadmin', 'admin_backend']);
    }
}
```

```php
// app/Policies/QuizPolicy.php

class QuizPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasRole(['superadmin', 'admin_backend']);
    }

    public function create(User $user): bool
    {
        return $user->hasRole(['superadmin', 'admin_backend']);
    }

    public function attempt(User $user, Quiz $quiz): bool
    {
        if ($user->role->name !== 'siswa') return false;

        $siswa = $user->siswa;
        if (!$siswa) return false;

        // Check class match
        if ($siswa->kelas_id !== $quiz->kelas_id) return false;

        // Check time window
        $now = now();
        if ($now < $quiz->waktu_mulai || $now > $quiz->waktu_selesai) return false;

        // Check max attempts
        $attemptCount = QuizAttempt::where('quiz_id', $quiz->id)
            ->where('siswa_id', $siswa->id)
            ->count();
        if ($attemptCount >= $quiz->max_attempts) return false;

        // Check no in-progress attempt
        $inProgress = QuizAttempt::where('quiz_id', $quiz->id)
            ->where('siswa_id', $siswa->id)
            ->where('status', 'IN_PROGRESS')
            ->exists();
        if ($inProgress) return false;

        return true;
    }

    public function viewHasil(User $user, QuizAttempt $attempt): bool
    {
        if ($user->role->name === 'siswa') {
            return $attempt->siswa->user_id === $user->id;
        }
        return $user->hasRole(['superadmin', 'admin_backend']);
    }
}
```

---

### 2. Laravel Middleware Configuration

```php
// app/Http/Middleware/CheckRole.php

class CheckRole
{
    public function handle(Request $request, Closure $next, ...$roles)
    {
        $user = $request->user();

        if (!$user || !in_array($user->role->name, $roles)) {
            return response()->json([
                'success' => false,
                'error' => [
                    'code' => 'FORBIDDEN',
                    'message' => 'Anda tidak memiliki akses ke resource ini.'
                ]
            ], 403);
        }

        return $next($request);
    }
}
```

```php
// bootstrap/app.php or app/Http/Kernel.php (Laravel 11)

->withMiddleware(function (Middleware $middleware) {
    $middleware->alias([
        'role' => \App\Http\Middleware\CheckRole::class,
    ]);
})
```

```php
// routes/api.php - Route Groups with Middleware

Route::prefix('v1')->group(function () {

    // Public routes
    Route::get('/berita', [BeritaController::class, 'index']);
    Route::get('/berita/{slug}', [BeritaController::class, 'show']);
    Route::get('/kurikulum', [KurikulumController::class, 'index']);
    Route::get('/organisasi/jajaran', [OrganisasiController::class, 'jajaran']);
    Route::get('/organisasi/guru', [OrganisasiController::class, 'guru']);
    Route::get('/organisasi/pengurus', [OrganisasiController::class, 'pengurus']);
    Route::get('/kontak', [KontakController::class, 'index']);

    // Auth routes
    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::post('/auth/forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('/auth/reset-password', [AuthController::class, 'resetPassword']);

    // Authenticated routes
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::get('/auth/me', [AuthController::class, 'me']);

        // Admin Frontend
        Route::middleware('role:superadmin,admin_frontend')
            ->prefix('admin')
            ->group(function () {
                Route::apiResource('berita', BeritaController::class);
                Route::post('berita/{id}/publish', [BeritaController::class, 'publish']);
                Route::apiResource('kurikulum', KurikulumController::class);
                Route::apiResource('organisasi', OrganisasiController::class);
                Route::get('kontak', [KontakController::class, 'adminIndex']);
                Route::put('kontak', [KontakController::class, 'update']);
            });

        // Admin Backend
        Route::middleware('role:superadmin,admin_backend')
            ->prefix('admin')
            ->group(function () {
                Route::apiResource('presensi', PresensiController::class);
                Route::post('presensi/bulk', [PresensiController::class, 'storeBulk']);
                Route::apiResource('nilai', NilaiController::class);
                Route::post('nilai/bulk', [NilaiController::class, 'storeBulk']);
                Route::apiResource('jadwal', JadwalController::class);
                Route::apiResource('bank-soal', BankSoalController::class);
                Route::apiResource('bank-soal.soal', SoalController::class);
                Route::apiResource('quiz', QuizController::class);
                Route::post('quiz/{id}/publish', [QuizController::class, 'publish']);
                Route::get('quiz/{id}/hasil', [QuizController::class, 'hasil']);
                Route::post('quiz/{id}/grade-essay', [QuizController::class, 'gradeEssay']);
            });

        // Siswa Portal
        Route::middleware('role:siswa')
            ->prefix('siswa')
            ->group(function () {
                Route::get('/dashboard', [SiswaController::class, 'dashboard']);
                Route::get('/presensi', [PresensiController::class, 'siswaIndex']);
                Route::get('/nilai', [NilaiController::class, 'siswaIndex']);
                Route::get('/jadwal', [JadwalController::class, 'siswaIndex']);
                Route::get('/quiz', [QuizAttemptController::class, 'available']);
                Route::get('/quiz/{id}', [QuizAttemptController::class, 'show']);
                Route::post('/quiz/{id}/start', [QuizAttemptController::class, 'start']);
                Route::get('/quiz/{id}/soal', [QuizAttemptController::class, 'getSoal']);
                Route::post('/quiz/{id}/jawab', [QuizAttemptController::class, 'jawab']);
                Route::post('/quiz/{id}/finish', [QuizAttemptController::class, 'finish']);
                Route::get('/quiz/{id}/hasil', [QuizAttemptController::class, 'hasil']);
            });

        // Orangtua Portal
        Route::middleware('role:orangtua')
            ->prefix('orangtua')
            ->group(function () {
                Route::get('/dashboard', [OrangtuaController::class, 'dashboard']);
                Route::get('/anak', [OrangtuaController::class, 'anak']);
                Route::get('/anak/{siswaId}/presensi', [PresensiController::class, 'orangtuaIndex']);
                Route::get('/anak/{siswaId}/nilai', [NilaiController::class, 'orangtuaIndex']);
                Route::get('/anak/{siswaId}/jadwal', [JadwalController::class, 'orangtuaIndex']);
            });

        // Superadmin Only
        Route::middleware('role:superadmin')
            ->prefix('admin')
            ->group(function () {
                Route::apiResource('users', UserController::class);
                Route::put('users/{id}/role', [UserController::class, 'updateRole']);
                Route::get('activity-log', [ActivityLogController::class, 'index']);
                Route::get('settings', [SettingController::class, 'index']);
                Route::put('settings', [SettingController::class, 'update']);
            });
    });
});
```

---

### 3. Data Ownership Rules

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       DATA OWNERSHIP RULES                                   │
│                                                                              │
│  RULE DO-01: Self Data Access                                               │
│    - Siswa hanya dapat mengakses data presensi, nilai, dan jadwal MILIKNYA  │
│    - Orangtua hanya dapat mengakses data anak yang TERHUBUNG dengannya       │
│    - Implementasi: Gunakan Policy dengan pengecekan user_id / siswa_id      │
│    - Contoh: PresensiPolicy::viewSiswa()                                    │
│                                                                              │
│  RULE DO-02: Content Ownership                                              │
│    - Admin Frontend dapat mengedit/menghapus berita yang DIBUATNYA SENDIRI  │
│    - Superadmin dapat mengedit/menghapus SEMUA berita                       │
│    - Implementasi: BeritaPolicy::update() dan ::delete()                    │
│    - CreatedBy field wajib diisi untuk audit trail                          │
│                                                                              │
│  RULE DO-03: Academic Data Protection                                        │
│    - Nilai siswa hanya dapat diinput oleh Admin Backend atau Superadmin       │
│    - Nilai yang sudah diinput hanya dapat diubah dalam periode 7 hari        │
│    - Setelah 7 hari, perubahan nilai memerlukan approval Superadmin          │
│    - Implementasi: NilaiPolicy::update() dengan pengecekan created_at        │
│                                                                              │
│  RULE DO-04: Quiz Data Isolation                                             │
│    - Siswa hanya dapat melihat quiz yang DIJADWALKAN untuk kelasnya          │
│    - Jawaban quiz disimpan terpisah per attempt                              │
│    - Hasil quiz hanya visible untuk siswa bersangkutan dan admin             │
│    - Implementasi: QuizPolicy::attempt() dan QuizPolicy::viewHasil()        │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 4. Validation Rules (Laravel Form Request)

#### 4.1 User Management Validation

```php
// app/Http/Requests/Auth/RegisterRequest.php

class RegisterRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users'],
            'password' => [
                'required', 'string', 'min:8', 'max:128',
                'regex:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/',
                'confirmed'
            ],
            'nama' => ['required', 'string', 'min:2', 'max:100', 'regex:/^[a-zA-Z\s\.'\-]+$/'],
            'role_id' => ['required', 'exists:roles,id'],
        ];
    }

    public function messages(): array
    {
        return [
            'password.regex' => 'Password harus mengandung huruf besar, huruf kecil, angka, dan karakter spesial.',
            'nama.regex' => 'Nama hanya boleh mengandung huruf, spasi, titik, dan apostrof.',
        ];
    }
}
```

#### 4.2 Content Validation

```php
// app/Http/Requests/Berita/StoreBeritaRequest.php

class StoreBeritaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return Gate::allows('create-berita');
    }

    public function rules(): array
    {
        return [
            'judul' => ['required', 'string', 'min:5', 'max:200'],
            'konten' => ['required', 'string', 'min:50'],
            'kategori_id' => ['required', 'exists:kategori_berita,id'],
            'thumbnail' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'is_published' => ['boolean'],
            'meta_title' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string', 'max:500'],
        ];
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'slug' => Str::slug($this->judul),
            'excerpt' => Str::limit(strip_tags($this->konten), 150),
        ]);
    }
}
```

```php
// app/Http/Requests/Presensi/StorePresensiRequest.php

class StorePresensiRequest extends FormRequest
{
    public function authorize(): bool
    {
        return Gate::allows('manage-presensi');
    }

    public function rules(): array
    {
        return [
            'kelas_id' => ['required', 'exists:kelas,id'],
            'tanggal' => ['required', 'date', 'before_or_equal:today'],
            'presensi' => ['required', 'array'],
            'presensi.*.siswa_id' => ['required', 'exists:siswa,id'],
            'presensi.*.status' => ['required', 'in:HADIR,IZIN,SAKIT,ALPHA'],
            'presensi.*.keterangan' => [
                'required_if:presensi.*.status,IZIN,SAKIT',
                'string', 'min:5'
            ],
        ];
    }
}
```

```php
// app/Http/Requests/Nilai/StoreNilaiRequest.php

class StoreNilaiRequest extends FormRequest
{
    public function authorize(): bool
    {
        return Gate::allows('manage-nilai');
    }

    public function rules(): array
    {
        return [
            'siswa_id' => ['required', 'exists:siswa,id'],
            'mata_pelajaran_id' => ['required', 'exists:mata_pelajaran,id'],
            'semester' => ['required', 'in:1,2'],
            'tahun_ajaran' => ['required', 'string', 'regex:/^\d{4}\/\d{4}$/'],
            'nilai' => ['required', 'numeric', 'min:0', 'max:100'],
            'jenis' => ['required', 'in:HARIAN,UTS,UAS,TUGAS,PRAKTIK,SIKAP'],
            'catatan' => ['nullable', 'string', 'max:500'],
        ];
    }
}
```

```php
// app/Http/Requests/Quiz/StoreQuizRequest.php

class StoreQuizRequest extends FormRequest
{
    public function authorize(): bool
    {
        return Gate::allows('manage-quiz');
    }

    public function rules(): array
    {
        return [
            'bank_soal_id' => ['required', 'exists:bank_soal,id'],
            'judul' => ['required', 'string', 'min:3', 'max:200'],
            'deskripsi' => ['nullable', 'string'],
            'kelas_id' => ['required', 'exists:kelas,id'],
            'waktu_mulai' => ['required', 'date', 'after:now'],
            'waktu_selesai' => ['required', 'date', 'after:waktu_mulai'],
            'durasi' => ['required', 'integer', 'min:5', 'max:180'],
            'jumlah_soal' => ['required', 'integer', 'min:1'],
            'max_attempts' => ['required', 'integer', 'min:1', 'max:10'],
            'show_hasil' => ['boolean'],
            'show_pembahasan' => ['boolean'],
        ];
    }
}
```

---

### 5. Business Workflow Rules

#### 5.1 Berita Publication Workflow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    BERITA PUBLICATION WORKFLOW                               │
│                                                                              │
│  [DRAFT] ──► [PUBLISHED] ──► [ARCHIVED]                                     │
│                                                                              │
│  RULE WF-B-01: Draft State                                                 │
│    - Berita baru default state: is_published = false                        │
│    - Hanya visible di admin panel                                           │
│    - Bisa diedit tanpa batas                                               │
│                                                                              │
│  RULE WF-B-02: Publish Action                                              │
│    - Admin Frontend atau Superadmin dapat publish                           │
│    - published_at di-set ke now()                                           │
│    - Berita muncul di frontend publik                                       │
│    - Slug di-generate otomatis dan tidak boleh diubah setelah publish       │
│    - Cache::forget('berita:published')                                      │
│                                                                              │
│  RULE WF-B-03: Unpublish Action                                            │
│    - Published berita dapat di-unpublish                                     │
│    - is_published = false                                                   │
│    - published_at = null                                                    │
│    - Berita tidak lagi muncul di frontend                                   │
│                                                                              │
│  RULE WF-B-04: Archive Action                                              │
│    - Berita yang sudah lama dapat di-archive                                │
│    - Tambahkan field status atau soft delete                                │
│    - Tidak muncul di frontend, tetap ada di admin                           │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### 5.2 Presensi Input Workflow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    PRESENSI INPUT WORKFLOW                                   │
│                                                                              │
│  RULE WF-P-01: Daily Input                                                 │
│    - Presensi di-input per hari per kelas                                   │
│    - Default status: HADIR untuk semua siswa                                │
│    - Admin Backend hanya perlu mengubah yang tidak hadir                    │
│                                                                              │
│  RULE WF-P-02: Input Window                                                │
│    - Presensi dapat di-input mulai jam 06:00 pagi                          │
│    - Presensi dapat di-edit hingga 3 hari setelah tanggal input             │
│    - Setelah 3 hari, perubahan memerlukan approval Superadmin               │
│    - Implementasi: PresensiPolicy::update() dengan pengecekan tanggal      │
│                                                                              │
│  RULE WF-P-03: Bulk Operations                                             │
│    - Support input massal via form (check all, uncheck all)                 │
│    - Support import dari Excel/CSV (Laravel Excel)                         │
│    - Validasi duplikat: unique(siswa_id, tanggal)                           │
│                                                                              │
│  RULE WF-P-04: Attendance Calculation                                      │
│    - Persentase kehadiran = (Hadir / Total Hari Efektif) × 100             │
│    - Hari efektif = Hari sekolah - Libur - Event                           │
│    - Update otomatis setiap kali presensi di-input/edit                     │
│    - Implementasi: PresensiService::hitungPersentase()                      │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### 5.3 Nilai Input Workflow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      NILAI INPUT WORKFLOW                                    │
│                                                                              │
│  RULE WF-N-01: Input Period                                                │
│    - Nilai dapat di-input kapan saja selama semester aktif                   │
│    - Nilai UTS hanya dapat di-input setelah UTS selesai                     │
│    - Nilai UAS hanya dapat di-input setelah UAS selesai                     │
│                                                                              │
│  RULE WF-N-02: Edit Window                                                  │
│    - Nilai dapat di-edit dalam 7 hari setelah input                         │
│    - Setelah 7 hari, perubahan memerlukan:                                  │
│      1. Alasan perubahan (min 20 characters)                                  │
│      2. Approval Superadmin                                                 │
│      3. Log perubahan disimpan di activity_logs                             │
│    - Implementasi: NilaiPolicy::update()                                    │
│                                                                              │
│  RULE WF-N-03: Grade Calculation                                             │
│    - Nilai Akhir = (2×UH + UTS + 2×UAS + Tugas) / 6                        │
│    - UH = Ulangan Harian, Tugas = rata-rata tugas                           │
│    - Predikat: A (≥85), B (≥70), C (≥60), D (<60)                          │
│    - Update otomatis saat nilai baru di-input                               │
│    - Implementasi: NilaiService::hitungNilaiAkhir()                         │
│                                                                              │
│  RULE WF-N-04: Report Generation                                            │
│    - Rapor dapat di-generate per semester                                    │
│    - Format: PDF dengan template sekolah (Laravel PDF / DomPDF)             │
│    - Hanya Superadmin yang dapat generate rapor final                       │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### 5.4 Quiz Engine Workflow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      QUIZ ENGINE WORKFLOW (Laravel)                          │
│                                                                              │
│  PHASE 1: CREATION                                                          │
│  ─────────────────────────────────────────────────────────────────────────  │
│  RULE WF-Q-01: Bank Soal Creation                                            │
│    - Admin Backend membuat bank soal per mata pelajaran per kelas           │
│    - Minimum 10 soal per bank soal                                           │
│    - Soal dapat di-reuse di multiple quiz                                    │
│    - Model: BankSoal → hasMany Soal                                         │
│                                                                              │
│  RULE WF-Q-02: Quiz Creation                                                 │
│    - Pilih bank soal                                                        │
│    - Atur jumlah soal (random pick dari bank)                               │
│    - Atur waktu mulai, waktu selesai, durasi                                │
│    - Pilih target kelas                                                     │
│    - Status default: DRAFT                                                  │
│    - Validation: StoreQuizRequest                                           │
│                                                                              │
│  PHASE 2: PUBLICATION                                                       │
│  ─────────────────────────────────────────────────────────────────────────  │
│  RULE WF-Q-03: Quiz Publish                                                  │
│    - Quiz dapat di-publish setelah review                                   │
│    - Siswa dapat melihat quiz setelah publish                               │
│    - Quiz belum bisa dikerjakan sebelum waktu_mulai                         │
│    - Dispatch SendQuizReminderJob 24 jam sebelum waktu_mulai                │
│                                                                              │
│  PHASE 3: EXECUTION                                                         │
│  ─────────────────────────────────────────────────────────────────────────  │
│  RULE WF-Q-04: Start Quiz                                                    │
│    - Siswa klik "Mulai Quiz"                                                │
│    - QuizAttemptController@start                                            │
│    - Validasi: QuizPolicy::attempt()                                        │
│    - Generate QuizAttempt record                                            │
│    - Randomize soal dengan seed: hash(siswa_id . quiz_id)                   │
│    - Cache::put("quiz_timer:{$attemptId}", now()->addMinutes($durasi))      │
│    - Return soal pertama (QuizResource)                                     │
│                                                                              │
│  RULE WF-Q-05: Answer Submission                                             │
│    - Siswa submit jawaban per soal                                          │
│    - Simpan QuizJawaban                                                     │
│    - Auto-grade untuk PG dan ISIAN                                          │
│    - ESSAY: status = 'pending_grading'                                      │
│    - Update Cache timer                                                     │
│                                                                              │
│  RULE WF-Q-06: Auto-Submit (Queue Job)                                      │
│    - AutoSubmitQuizJob di-schedule saat quiz creation                       │
│    - Timer habis → auto-submit semua jawaban                                 │
│    - Status attempt: TIMEOUT                                                │
│    - Hitung skor dari jawaban yang sudah dijawab                            │
│                                                                              │
│  RULE WF-Q-07: Manual Submit                                                 │
│    - Siswa klik "Selesai"                                                   │
│    - Validasi: semua soal sudah dijawab (warning jika belum)                │
│    - Status attempt: SUBMITTED                                               │
│    - Hitung total skor                                                      │
│    - Buat QuizHasil record                                                  │
│    - Hapus Cache timer                                                      │
│    - Dispatch notification                                                  │
│                                                                              │
│  PHASE 4: RESULTS                                                           │
│  ─────────────────────────────────────────────────────────────────────────  │
│  RULE WF-Q-08: Result Display                                                │
│    - Jika show_hasil = true: tampilkan skor segera setelah submit           │
│    - Jika show_hasil = false: tampilkan "Sedang diproses"                   │
│    - Jika show_pembahasan = true: tampilkan jawaban benar                   │
│    - ESSAY: tampilkan "Menunggu penilaian guru"                            │
│                                                                              │
│  RULE WF-Q-09: Essay Grading                                                │
│    - Admin Backend melihat daftar jawaban ESSAY yang pending               │
│    - Input skor per jawaban (0 - bobot soal)                                │
│    - Update total skor setelah grading selesai                              │
│    - Notifikasi ke siswa setelah essay dinilai                             │
│    - Implementasi: QuizController@gradeEssay                                │
│                                                                              │
│  ANTI-CHEATING RULES                                                         │
│  ─────────────────────────────────────────────────────────────────────────  │
│  RULE WF-Q-10: Question Randomization                                        │
│    - Urutan soal diacak per siswa (PHP shuffle dengan seed)                 │
│    - Urutan pilihan PG diacak per siswa                                     │
│    - Seed: md5(siswa_id . quiz_id)                                          │
│                                                                              │
│  RULE WF-Q-11: Tab Switch Detection                                         │
│    - Client-side: React detect visibilitychange event                       │
│    - Setiap tab switch: catat sebagai suspicious activity                   │
│    - 3 tab switches: auto-submit quiz                                       │
│    - Kirim ke API: POST /quiz/{id}/tab-switch                               │
│                                                                              │
│  RULE WF-Q-12: Fullscreen Mode                                              │
│    - Quiz mode mendorong fullscreen (optional enforcement)                   │
│    - Exit fullscreen: warning, kemudian auto-submit setelah 3x              │
│                                                                              │
│  RULE WF-Q-13: Copy-Paste Prevention                                        │
│    - Disable copy-paste di halaman quiz (React)                             │
│    - Disable right-click context menu                                       │
│    - Disable text selection (optional)                                     │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 6. Notification Rules (Laravel Notifications + Queue)

```php
// app/Notifications/QuizReminderNotification.php

class QuizReminderNotification extends Notification implements ShouldQueue
{
    use Queueable;

    public function __construct(public Quiz $quiz) {}

    public function via(object $notifiable): array
    {
        return ['database', 'mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('Pengingat Quiz: ' . $this->quiz->judul)
            ->line('Quiz akan dimulai dalam 24 jam.')
            ->line('Judul: ' . $this->quiz->judul)
            ->line('Waktu: ' . $this->quiz->waktu_mulai->format('d M Y H:i'))
            ->action('Lihat Detail', url('/siswa/quiz/' . $this->quiz->id));
    }

    public function toArray(object $notifiable): array
    {
        return [
            'quiz_id' => $this->quiz->id,
            'judul' => $this->quiz->judul,
            'waktu_mulai' => $this->quiz->waktu_mulai,
            'type' => 'quiz_reminder',
        ];
    }
}
```

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      NOTIFICATION RULES                                      │
│                                                                              │
│  RULE NOTIF-01: Berita Publish                                              │
│    - Trigger: Berita dipublish                                              │
│    - Target: Semua user yang subscribe notifikasi berita                    │
│    - Channel: Database notification (in-app)                                │
│                                                                              │
│  RULE NOTIF-02: Quiz Reminder                                               │
│    - Trigger: 24 jam sebelum quiz dimulai                                   │
│    - Target: Siswa yang terdaftar di kelas target                           │
│    - Channel: Database + Email                                              │
│    - Implementation: SendQuizReminderJob (scheduled daily at 06:00)        │
│                                                                              │
│  RULE NOTIF-03: Quiz Result                                                 │
│    - Trigger: Quiz selesai dikerjakan (submit/timeout)                      │
│    - Target: Siswa bersangkutan                                             │
│    - Channel: Database notification                                         │
│    - Implementation: QuizSubmitted event → SendQuizNotification listener    │
│                                                                              │
│  RULE NOTIF-04: Nilai Update                                                │
│    - Trigger: Nilai baru diinput untuk siswa                                │
│    - Target: Siswa dan orangtua siswa                                       │
│    - Channel: Database notification                                         │
│    - Implementation: NilaiUpdated event                                     │
│                                                                              │
│  RULE NOTIF-05: Presensi Alert                                              │
│    - Trigger: Siswa status ALPHA atau SAKIT                                  │
│    - Target: Orangtua siswa                                                 │
│    - Channel: Database + Email                                              │
│    - Delay: Kirim jam 15:00 (setelah jam pulang sekolah)                   │
│    - Implementation: SendPresensiAlertJob (scheduled daily at 15:00)       │
│                                                                              │
│  RULE NOTIF-06: Essay Graded                                                │
│    - Trigger: Essay siswa selesai dinilai                                   │
│    - Target: Siswa bersangkutan                                             │
│    - Channel: Database notification                                         │
│    - Implementation: QuizHasilUpdated event                                 │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 7. Audit & Logging Rules

```php
// app/Listeners/LogActivityListener.php

class LogActivityListener
{
    public function handle($event)
    {
        if (method_exists($event, 'getActivityLogData')) {
            $data = $event->getActivityLogData();

            ActivityLog::create([
                'user_id' => auth()->id(),
                'action' => $data['action'],
                'entity' => $data['entity'],
                'entity_id' => $data['entity_id'] ?? null,
                'details' => $data['details'] ?? null,
                'ip_address' => request()->ip(),
                'user_agent' => request()->userAgent(),
            ]);
        }
    }
}
```

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      AUDIT & LOGGING RULES                                   │
│                                                                              │
│  RULE AUDIT-01: Activity Logging                                            │
│    - Setiap CREATE, UPDATE, DELETE dicatat di activity_logs                 │
│    - Fields: user_id, action, entity, entity_id, details, ip_address, userAgent│
│    - Retention: 1 tahun                                                     │
│    - Implementation: Model Observers + ActivityLog model                    │
│                                                                              │
│  RULE AUDIT-02: Sensitive Operations                                        │
│    - Perubahan role user: log detail (oldRole → newRole)                   │
│    - Perubahan nilai setelah 7 hari: log alasan + approver                  │
│    - Penghapusan data: soft delete dengan log alasan                        │
│    - Implementation: Custom events + LogActivityListener                    │
│                                                                              │
│  RULE AUDIT-03: Login Tracking                                              │
│    - Setiap login dicatat: waktu, ip_address, userAgent, status             │
│    - 5 failed login attempts → temporary lock 15 menit                      │
│    - Implementation: Laravel Fortify / custom LoginController               │
│    - Login dari IP baru: kirim email notifikasi                             │
│                                                                              │
│  RULE AUDIT-04: Data Export                                                 │
│    - Export data akademik: log siapa yang export, kapan, data apa            │
│    - Export maksimal 1000 records per request                               │
│    - Hanya Superadmin dan Admin Backend yang dapat export                   │
│    - Implementation: ExportService::logExport()                             │
│                                                                              │
│  RULE AUDIT-05: Laravel Telescope                                           │
│    - Telescope enabled di development & staging                             │
│    - Telescope disabled di production (TELESCOPE_ENABLED=false)             │
│    - Monitor: requests, exceptions, logs, database queries, queue jobs      │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 8. Rate Limiting Rules (Laravel Throttle)

```php
// app/Providers/AppServiceProvider.php

public function boot(): void
{
    RateLimiter::for('login', function (Request $request) {
        return Limit::perMinutes(15, 5)->by($request->ip());
    });

    RateLimiter::for('api', function (Request $request) {
        return Limit::perMinute(100)->by($request->user()?->id ?: $request->ip());
    });

    RateLimiter::for('quiz', function (Request $request) {
        return Limit::perMinute(60)->by($request->user()?->id ?: $request->ip());
    });

    RateLimiter::for('export', function (Request $request) {
        return Limit::perHour(5)->by($request->user()?->id ?: $request->ip());
    });
}
```

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      RATE LIMITING RULES                                     │
│                                                                              │
│  Endpoint Category        │ Limit              │ Window    │ Action         │
│  ─────────────────────────┼────────────────────┼───────────┼────────────────│
│  Auth Login               │ 5 requests         │ 15 min    │ Throttle       │
│  Auth Register            │ 3 requests         │ 1 hour    │ Throttle       │
│  Password Reset           │ 3 requests         │ 1 hour    │ Throttle       │
│  General API              │ 100 requests       │ 1 min     │ 429 Too Many   │
│  Quiz Start               │ 10 requests        │ 1 min     │ 429 Too Many   │
│  Quiz Answer Submit       │ 60 requests        │ 1 min     │ 429 Too Many   │
│  File Upload              │ 10 requests        │ 1 min     │ 429 Too Many   │
│  Data Export              │ 5 requests         │ 1 hour    │ 429 Too Many   │
│                                                                              │
│  RULE RL-01: Rate limit applied per IP address + user ID (if authenticated) │
│  RULE RL-02: Rate limit headers included in response:                         │
│              X-RateLimit-Limit, X-RateLimit-Remaining, Retry-After          │
│  RULE RL-03: Whitelist for admin panel IPs (optional)                        │
│  RULE RL-04: Throttle middleware: Route::middleware('throttle:api')          │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 9. File Upload Rules (Laravel Storage)

```php
// app/Http/Controllers/Api/UploadController.php

class UploadController extends Controller
{
    public function image(Request $request)
    {
        $request->validate([
            'file' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'folder' => ['required', 'string', 'in:berita,organisasi,siswa,exports'],
        ]);

        $file = $request->file('file');

        // Validate by magic number
        $mime = $file->getMimeType();
        if (!in_array($mime, ['image/jpeg', 'image/png', 'image/webp'])) {
            return response()->json(['error' => 'Invalid file type'], 422);
        }

        $filename = time() . '_' . Str::random(8) . '_' . Str::slug($file->getClientOriginalName());
        $path = $request->folder . '/' . date('Y') . '/' . date('m');

        $disk = Storage::disk('s3'); // or 'public'
        $filepath = $disk->putFileAs($path, $file, $filename);

        // Generate thumbnail (using Intervention Image)
        $thumbnailPath = $path . '/thumbs/' . $filename;
        $image = Image::make($file)->fit(300, 200);
        $disk->put($thumbnailPath, (string) $image->encode('webp'));

        return response()->json([
            'url' => $disk->url($filepath),
            'thumbnail' => $disk->url($thumbnailPath),
            'filename' => $filename,
        ]);
    }
}
```

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      FILE UPLOAD RULES                                       │
│                                                                              │
│  RULE UP-01: Allowed File Types                                              │
│    - Images: jpg, jpeg, png, webp, gif (max 5MB each)                       │
│    - Documents: pdf (max 10MB)                                               │
│    - Imports: xlsx, csv (max 2MB)                                           │
│                                                                              │
│  RULE UP-02: File Naming                                                     │
│    - Format: {timestamp}_{random}_{originalName}                             │
│    - Example: 1698765432_a1b2c3_berita.jpg                                  │
│    - Sanitize: remove special characters, lowercase                          │
│                                                                              │
│  RULE UP-03: Storage Structure (Laravel Storage)                             │
│    - storage/app/public/berita/{year}/{month}/{filename}                    │
│    - storage/app/public/organisasi/{filename}                               │
│    - storage/app/public/siswa/{siswaId}/{filename}                          │
│    - storage/app/public/exports/{filename}                                  │
│                                                                              │
│  RULE UP-04: Image Processing (Intervention Image)                           │
│    - Thumbnail: 300x200px, webp format                                      │
│    - Medium: 800x600px, webp format                                         │
│    - Original: preserved                                                    │
│                                                                              │
│  RULE UP-05: Security                                                        │
│    - Scan file type by magic number (bukan hanya extension)                 │
│    - No executable files allowed                                            │
│    - No SVG files (XSS risk)                                               │
│    - Laravel Storage disk: 'public' (local) atau 's3' (cloud)               │
│    - php artisan storage:link untuk public access                           │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 10. Error Handling Rules (Laravel Exception Handler)

```php
// app/Exceptions/Handler.php

class Handler extends ExceptionHandler
{
    public function register(): void
    {
        $this->renderable(function (ValidationException $e, Request $request) {
            if ($request->is('api/*')) {
                return response()->json([
                    'success' => false,
                    'error' => [
                        'code' => 'VALIDATION_ERROR',
                        'message' => 'Validasi gagal.',
                        'details' => collect($e->errors())->map(function ($messages, $field) {
                            return ['field' => $field, 'message' => $messages[0]];
                        })->values(),
                    ]
                ], 422);
            }
        });

        $this->renderable(function (AuthenticationException $e, Request $request) {
            if ($request->is('api/*')) {
                return response()->json([
                    'success' => false,
                    'error' => [
                        'code' => 'UNAUTHENTICATED',
                        'message' => 'Token tidak valid atau sudah expired.',
                    ]
                ], 401);
            }
        });

        $this->renderable(function (AccessDeniedHttpException $e, Request $request) {
            if ($request->is('api/*')) {
                return response()->json([
                    'success' => false,
                    'error' => [
                        'code' => 'FORBIDDEN',
                        'message' => 'Anda tidak memiliki akses ke resource ini.',
                    ]
                ], 403);
            }
        });

        $this->renderable(function (NotFoundHttpException $e, Request $request) {
            if ($request->is('api/*')) {
                return response()->json([
                    'success' => false,
                    'error' => [
                        'code' => 'NOT_FOUND',
                        'message' => 'Resource tidak ditemukan.',
                    ]
                ], 404);
            }
        });

        $this->renderable(function (Throwable $e, Request $request) {
            if ($request->is('api/*') && !config('app.debug')) {
                // Log error
                Log::error('Unhandled exception', [
                    'message' => $e->getMessage(),
                    'trace' => $e->getTraceAsString(),
                ]);

                return response()->json([
                    'success' => false,
                    'error' => [
                        'code' => 'INTERNAL_ERROR',
                        'message' => 'Terjadi kesalahan pada server. Silakan coba lagi.',
                    ]
                ], 500);
            }
        });
    }
}
```

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      ERROR HANDLING RULES                                    │
│                                                                              │
│  HTTP Status Codes:                                                          │
│  ─────────────────────────────────────────────────────────────────────────  │
│  200 OK              → GET request successful                                │
│  201 Created         → POST request successful                               │
│  204 No Content      → DELETE request successful                             │
│  400 Bad Request     → Validation error, invalid input                         │
│  401 Unauthorized    → Missing or invalid Sanctum token                        │
│  403 Forbidden       → Valid token but insufficient permissions (Policy/Gate)│
│  404 Not Found       → Resource not found                                    │
│  409 Conflict        → Resource conflict (duplicate, unique violation)      │
│  422 Unprocessable   → Business rule violation                                │
│  429 Too Many Requests → Rate limit exceeded (Throttle)                      │
│  500 Internal Error  → Unexpected server error                                 │
│                                                                              │
│  Error Response Format:                                                      │
│  {                                                                           │
│    "success": false,                                                         │
│    "error": {                                                                │
│      "code": "VALIDATION_ERROR",                                             │
│      "message": "Detail error message",                                      │
│      "details": [                                                            │
│        { "field": "email", "message": "Email tidak valid" }                  │
│      ]                                                                       │
│    }                                                                         │
│  }                                                                           │
│                                                                              │
│  RULE ERR-01: Jangan expose detail error internal ke client                  │
│  RULE ERR-02: Log semua error 500 ke Laravel Log / Telescope                 │
│  RULE ERR-03: Kirim notifikasi ke admin jika error 500 > 10 dalam 1 jam     │
│  RULE ERR-04: Gunakan ValidationException untuk error validasi               │
│  RULE ERR-05: Gunakan Policy/AuthorizationException untuk error akses        │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 11. Data Retention & Backup Rules

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    DATA RETENTION & BACKUP RULES                             │
│                                                                              │
│  RULE BK-01: Database Backup                                                 │
│    - Frequency: Harian, jam 02:00 WIB                                       │
│    - Tool: Laravel Backup (spatie/laravel-backup) atau cron pg_dump        │
│    - Retention: 30 hari                                                       │
│    - Location: Cloud storage (S3/R2) + Local backup server                    │
│    - Encryption: AES-256                                                      │
│    - Command: php artisan backup:run --only-db                               │
│                                                                              │
│  RULE BK-02: File Backup                                                     │
│    - Frequency: Real-time sync ke cloud storage (S3/R2)                     │
│    - Laravel Storage disk: 's3'                                              │
│    - Retention: Sesuai kebutuhan (tidak dihapus otomatis)                   │
│                                                                              │
│  RULE BK-03: Activity Log Retention                                          │
│    - Retention: 1 tahun                                                     │
│    - Archive: Setelah 1 tahun, pindah ke cold storage / export CSV          │
│    - Command: php artisan activity-log:cleanup --days=365                   │
│                                                                              │
│  RULE BK-04: Quiz Attempt Data                                               │
│    - Retention: 2 tahun setelah semester selesai                            │
│    - Archive: Export ke PDF sebelum dihapus                                 │
│    - Command: php artisan quiz:cleanup --semester=2026/2027-1               │
│                                                                              │
│  RULE BK-05: Soft Delete Policy                                            │
│    - Berita yang dihapus: soft delete (deleted_at), bisa restore 30 hari    │
│    - User yang dihapus: soft delete, bisa restore 90 hari                   │
│    - Hard delete: Hanya Superadmin, dengan konfirmasi dua tahap            │
│    - Implementation: Use SoftDeletes trait pada Model                        │
│                                                                              │
│  RULE BK-06: Disaster Recovery                                             │
│    - RTO (Recovery Time Objective): 4 jam                                    │
│    - RPO (Recovery Point Objective): 24 jam (daily backup)                 │
│    - DR Site: Cloud backup aktif, switch manual                              │
│    - Command: php artisan backup:restore (custom)                            │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 12. Laravel Queue Configuration

```php
// config/queue.php

return [
    'default' => env('QUEUE_CONNECTION', 'redis'),

    'connections' => [
        'redis' => [
            'driver' => 'redis',
            'connection' => 'default',
            'queue' => 'default',
            'retry_after' => 90,
            'block_for' => null,
        ],

        'notifications' => [
            'driver' => 'redis',
            'connection' => 'default',
            'queue' => 'notifications',
            'retry_after' => 90,
        ],

        'exports' => [
            'driver' => 'redis',
            'connection' => 'default',
            'queue' => 'exports',
            'retry_after' => 3600,
        ],
    ],
];
```

```bash
# Run queue worker
php artisan queue:work redis --queue=default,notifications,exports

# Run queue worker with supervisor (production)
# /etc/supervisor/conf.d/sekolahku-worker.conf
[program:sekolahku-worker]
process_name=%(program_name)s_%(process_num)02d
command=php /var/www/html/artisan queue:work redis --sleep=3 --tries=3 --max-time=3600
autostart=true
autorestart=true
stopasgroup=true
killasgroup=true
user=www-data
numprocs=2
redirect_stderr=true
stdout_logfile=/var/log/sekolahku-worker.log
```
