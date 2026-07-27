# ARCHITECTURE — Technical Architecture Document
## Website Sekolah Digital (SekolahKu)

---

### 1. Tech Stack

#### 1.1 Frontend (React SPA)
| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Framework | React | 18.x | UI library |
| Build Tool | Vite | 5.x | Fast dev server & bundler |
| Language | TypeScript | 5.x | Type safety |
| Routing | React Router | 6.x | Client-side routing |
| Styling | Tailwind CSS | 3.x | Utility-first CSS framework |
| UI Components | shadcn/ui | latest | Accessible UI components |
| State Management | Zustand | 5.x | Global state management |
| Data Fetching | TanStack Query | 5.x | Server state management |
| Form Handling | React Hook Form | 7.x | Form validation & handling |
| Validation | Zod | 3.x | Client-side schema validation |
| Rich Text | Tiptap | 2.x | WYSIWYG editor untuk berita |
| Charts | Recharts | 2.x | Visualisasi data (dashboard) |
| Maps | Google Maps Embed API | - | Peta lokasi sekolah |
| Icons | Lucide React | latest | Icon library |
| HTTP Client | Axios | 1.x | HTTP requests ke Laravel API |

#### 1.2 Backend (Laravel API)
| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Framework | Laravel | 11.x | PHP framework |
| Language | PHP | 8.2+ | Server language |
| ORM | Eloquent | built-in | Database ORM |
| Auth | Laravel Sanctum | built-in | Token-based API authentication |
| Validation | Form Request | built-in | Input validation |
| API Resources | API Resource | built-in | Response transformation |
| Authorization | Policy + Gate | built-in | RBAC implementation |
| File Upload | Storage/Flysystem | built-in | File storage abstraction |
| Queue | Queue + Redis | built-in | Background jobs |
| Cache | Cache + Redis | built-in | Application caching |
| Search | Scout + PostgreSQL FTS | built-in | Full-text search |
| Email | Mail + SMTP | built-in | Email notifications |
| Scheduling | Task Scheduling | built-in | Cron jobs |
| Testing | PHPUnit + Pest | built-in | Unit & feature testing |
| Debug | Telescope | latest | Debug & monitoring |
| Export | Laravel Excel (Maatwebsite) | 3.x | Excel/CSV export |

#### 1.3 Database & Infrastructure
| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| Database | PostgreSQL | 16.x | Primary relational database |
| Cache/Queue/Session | Redis | 7.x | Cache, queue broker, session store |
| Search | PostgreSQL Full-Text Search | - | Search berita & konten |
| Hosting | VPS/Cloud (DigitalOcean/AWS/IDCloudHost) | - | Server deployment |
| Web Server | Nginx | latest | Reverse proxy, SSL termination |
| Container | Docker + Docker Compose | - | Development & deployment |
| CI/CD | GitHub Actions | - | Automated testing & deployment |
| Storage | Cloudflare R2 / AWS S3 | - | File storage (images, documents) |
| Monitoring | Laravel Telescope + UptimeRobot | - | Debug & uptime monitoring |

---

### 2. System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              CLIENT LAYER                                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │   Browser    │  │   Mobile     │  │   Browser    │  │   Browser    │   │
│  │  (React SPA) │  │  (Responsive)│  │ (Portal      │  │ (Portal      │   │
│  │  Frontend)   │  │              │  │  Siswa)      │  │  Orangtua)   │   │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘   │
└─────────┼─────────────────┼─────────────────┼─────────────────┼───────────┘
          │                 │                 │                 │
          ▼                 ▼                 ▼                 ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                           CDN / EDGE LAYER                                   │
│                    (Cloudflare / Vercel Edge Network)                        │
│                         Static Assets, Cache                                 │
└─────────────────────────────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                           API GATEWAY                                        │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │  Nginx (Reverse Proxy)                                                  │ │
│  │  ├── SSL Termination                                                    │ │
│  │  ├── Rate Limiting                                                      │ │
│  │  ├── Load Balancing                                                     │ │
│  │  ├── Static File Serving (React build)                                  │ │
│  │  └── API Proxy (/api/* → Laravel)                                       │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         APPLICATION LAYER                                    │
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │  React SPA (Vite Build)                                                 │ │
│  │  ├── React Router (Hash/History)                                        │ │
│  │  ├── Axios (HTTP Client)                                                │ │
│  │  ├── TanStack Query (Cache & Sync)                                      │ │
│  │  ├── Zustand (Global State)                                             │ │
│  │  ├── Tailwind CSS + shadcn/ui                                           │ │
│  │  └── Build Output: dist/ (static files)                                 │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
│                                    │                                         │
│                                    │ HTTP/REST API (Axios → Nginx → Laravel) │
│                                    ▼                                         │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │  Laravel API Server (PHP-FPM)                                           │ │
│  │  ├── Routes (api.php)                                                   │ │
│  │  ├── Middleware (Auth Sanctum, Role Check, Throttle)                    │ │
│  │  ├── Controllers (API Resource Controllers)                             │ │
│  │  ├── Form Requests (Validation)                                         │ │
│  │  ├── Policies (Authorization)                                           │ │
│  │  ├── Eloquent Models + Relationships                                    │ │
│  │  ├── API Resources (Response Formatting)                                │ │
│  │  ├── Services (Business Logic)                                          │ │
│  │  ├── Jobs (Queue: notifications, exports)                               │ │
│  │  └── Events + Listeners                                                 │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                           DATA LAYER                                         │
│  ┌─────────────────────┐  ┌─────────────────────┐  ┌─────────────────────┐  │
│  │   PostgreSQL        │  │      Redis          │  │   Object Storage    │  │
│  │   (Primary DB)      │  │   (Cache/Queue/     │  │   (S3/R2 via        │  │
│  │   ├── Users         │  │    Session)         │  │    Laravel Storage) │  │
│  │   ├── Content       │  │   ├── Sessions      │  │   ├── Images        │  │
│  │   ├── Academic      │  │   ├── Rate Limits   │  │   ├── Documents     │  │
│  │   └── Quiz          │  │   ├── Quiz Cache    │  │   └── Exports       │  │
│  │                     │  │   ├── Queue Jobs    │  │                     │  │
│  │                     │  │   └── Cache Store   │  │                     │  │
│  └─────────────────────┘  └─────────────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 3. Project Structure

#### 3.1 Monorepo Structure
```
sekolahku/
├── backend/                          # Laravel API
│   ├── app/
│   │   ├── Console/
│   │   │   └── Commands/             # Artisan commands
│   │   ├── Exceptions/
│   │   │   └── Handler.php           # Global exception handler
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   │   ├── Api/
│   │   │   │   │   ├── AuthController.php
│   │   │   │   │   ├── BeritaController.php
│   │   │   │   │   ├── KurikulumController.php
│   │   │   │   │   ├── OrganisasiController.php
│   │   │   │   │   ├── KontakController.php
│   │   │   │   │   ├── PresensiController.php
│   │   │   │   │   ├── NilaiController.php
│   │   │   │   │   ├── JadwalController.php
│   │   │   │   │   ├── BankSoalController.php
│   │   │   │   │   ├── SoalController.php
│   │   │   │   │   ├── QuizController.php
│   │   │   │   │   ├── QuizAttemptController.php
│   │   │   │   │   ├── SiswaController.php
│   │   │   │   │   ├── OrangtuaController.php
│   │   │   │   │   ├── UserController.php
│   │   │   │   │   ├── DashboardController.php
│   │   │   │   │   └── ReportController.php
│   │   │   │   └── Controller.php
│   │   │   ├── Middleware/
│   │   │   │   ├── Authenticate.php
│   │   │   │   ├── CheckRole.php           # Custom RBAC middleware
│   │   │   │   ├── EnsureFrontendRequestsAreStateful.php
│   │   │   │   └── ThrottleRequests.php
│   │   │   ├── Requests/
│   │   │   │   ├── Auth/
│   │   │   │   │   ├── LoginRequest.php
│   │   │   │   │   └── RegisterRequest.php
│   │   │   │   ├── Berita/
│   │   │   │   │   ├── StoreBeritaRequest.php
│   │   │   │   │   └── UpdateBeritaRequest.php
│   │   │   │   ├── Presensi/
│   │   │   │   │   └── StorePresensiRequest.php
│   │   │   │   ├── Nilai/
│   │   │   │   │   └── StoreNilaiRequest.php
│   │   │   │   ├── Soal/
│   │   │   │   │   └── StoreSoalRequest.php
│   │   │   │   └── Quiz/
│   │   │   │       └── StoreQuizRequest.php
│   │   │   └── Resources/
│   │   │       ├── BeritaResource.php
│   │   │       ├── BeritaCollection.php
│   │   │       ├── SiswaResource.php
│   │   │       ├── NilaiResource.php
│   │   │       ├── JadwalResource.php
│   │   │       ├── QuizResource.php
│   │   │       ├── QuizAttemptResource.php
│   │   │       └── UserResource.php
│   │   ├── Models/
│   │   │   ├── User.php
│   │   │   ├── Role.php
│   │   │   ├── Berita.php
│   │   │   ├── KategoriBerita.php
│   │   │   ├── Kurikulum.php
│   │   │   ├── MataPelajaran.php
│   │   │   ├── Jabatan.php
│   │   │   ├── Organisasi.php
│   │   │   ├── Kontak.php
│   │   │   ├── Kelas.php
│   │   │   ├── Siswa.php
│   │   │   ├── Orangtua.php
│   │   │   ├── OrangtuaSiswa.php
│   │   │   ├── Presensi.php
│   │   │   ├── Nilai.php
│   │   │   ├── Jadwal.php
│   │   │   ├── BankSoal.php
│   │   │   ├── Soal.php
│   │   │   ├── Quiz.php
│   │   │   ├── QuizAttempt.php
│   │   │   ├── QuizJawaban.php
│   │   │   ├── QuizHasil.php
│   │   │   ├── Setting.php
│   │   │   └── ActivityLog.php
│   │   ├── Policies/
│   │   │   ├── BeritaPolicy.php
│   │   │   ├── KurikulumPolicy.php
│   │   │   ├── OrganisasiPolicy.php
│   │   │   ├── PresensiPolicy.php
│   │   │   ├── NilaiPolicy.php
│   │   │   ├── JadwalPolicy.php
│   │   │   ├── BankSoalPolicy.php
│   │   │   ├── QuizPolicy.php
│   │   │   └── UserPolicy.php
│   │   ├── Providers/
│   │   │   ├── AppServiceProvider.php
│   │   │   ├── AuthServiceProvider.php       # Register policies & gates
│   │   │   └── RouteServiceProvider.php
│   │   ├── Services/
│   │   │   ├── AuthService.php
│   │   │   ├── BeritaService.php
│   │   │   ├── PresensiService.php
│   │   │   ├── NilaiService.php
│   │   │   ├── QuizEngineService.php
│   │   │   ├── NotificationService.php
│   │   │   └── ExportService.php
│   │   ├── Jobs/
│   │   │   ├── SendQuizReminderJob.php
│   │   │   ├── SendPresensiAlertJob.php
│   │   │   ├── ProcessNilaiUpdateJob.php
│   │   │   └── GenerateReportJob.php
│   │   ├── Events/
│   │   │   ├── QuizStarted.php
│   │   │   ├── QuizSubmitted.php
│   │   │   └── NilaiUpdated.php
│   │   └── Listeners/
│   │       ├── SendQuizNotification.php
│   │       └── LogActivity.php
│   ├── bootstrap/
│   ├── config/
│   ├── database/
│   │   ├── factories/              # Model factories for seeding
│   │   ├── migrations/             # All migration files
│   │   └── seeders/
│   │       ├── DatabaseSeeder.php
│   │       ├── RoleSeeder.php
│   │       ├── UserSeeder.php
│   │       ├── KelasSeeder.php
│   │       ├── MataPelajaranSeeder.php
│   │       └── SettingSeeder.php
│   ├── routes/
│   │   ├── api.php                 # API routes (all endpoints)
│   │   └── web.php                 # Minimal web routes
│   ├── storage/
│   │   ├── app/
│   │   │   └── public/             # Uploaded files
│   │   └── logs/
│   ├── tests/
│   │   ├── Feature/                # Feature tests
│   │   └── Unit/                   # Unit tests
│   ├── artisan
│   ├── composer.json
│   ├── phpunit.xml
│   └── .env
│
├── frontend/                         # React SPA
│   ├── public/
│   │   └── assets/                   # Static assets
│   ├── src/
│   │   ├── main.tsx                  # Entry point
│   │   ├── App.tsx                   # Root component
│   │   ├── router.tsx                # React Router config
│   │   ├── api/
│   │   │   ├── axios.ts              # Axios instance with interceptors
│   │   │   ├── auth.ts               # Auth API calls
│   │   │   ├── berita.ts             # Berita API calls
│   │   │   ├── kurikulum.ts          # Kurikulum API calls
│   │   │   ├── organisasi.ts         # Organisasi API calls
│   │   │   ├── presensi.ts           # Presensi API calls
│   │   │   ├── nilai.ts              # Nilai API calls
│   │   │   ├── jadwal.ts             # Jadwal API calls
│   │   │   ├── quiz.ts               # Quiz API calls
│   │   │   └── user.ts               # User API calls
│   │   ├── components/
│   │   │   ├── ui/                   # shadcn/ui components
│   │   │   ├── layout/               # Layout components
│   │   │   │   ├── PublicLayout.tsx
│   │   │   │   ├── AdminLayout.tsx
│   │   │   │   ├── SiswaLayout.tsx
│   │   │   │   ├── OrangtuaLayout.tsx
│   │   │   │   ├── Navbar.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   └── Footer.tsx
│   │   │   ├── forms/                # Form components
│   │   │   ├── tables/               # Data table components
│   │   │   └── charts/               # Chart components
│   │   ├── pages/
│   │   │   ├── public/               # Frontend Publik
│   │   │   │   ├── HomePage.tsx
│   │   │   │   ├── BeritaPage.tsx
│   │   │   │   ├── BeritaDetailPage.tsx
│   │   │   │   ├── KurikulumPage.tsx
│   │   │   │   ├── OrganisasiPage.tsx
│   │   │   │   ├── KontakPage.tsx
│   │   │   │   └── ProfilPage.tsx
│   │   │   ├── admin/                # Admin Panel
│   │   │   │   ├── DashboardPage.tsx
│   │   │   │   ├── berita/
│   │   │   │   ├── kurikulum/
│   │   │   │   ├── organisasi/
│   │   │   │   ├── kontak/
│   │   │   │   ├── presensi/
│   │   │   │   ├── nilai/
│   │   │   │   ├── jadwal/
│   │   │   │   ├── bank-soal/
│   │   │   │   ├── penjadwalan/
│   │   │   │   └── users/
│   │   │   ├── siswa/                # Portal Siswa
│   │   │   │   ├── DashboardPage.tsx
│   │   │   │   ├── JadwalPage.tsx
│   │   │   │   ├── NilaiPage.tsx
│   │   │   │   ├── PresensiPage.tsx
│   │   │   │   └── QuizPage.tsx
│   │   │   ├── orangtua/             # Portal Orangtua
│   │   │   │   ├── DashboardPage.tsx
│   │   │   │   ├── JadwalPage.tsx
│   │   │   │   ├── NilaiPage.tsx
│   │   │   │   └── PresensiPage.tsx
│   │   │   └── auth/
│   │   │       └── LoginPage.tsx
│   │   ├── hooks/                    # Custom React hooks
│   │   │   ├── useAuth.ts
│   │   │   ├── useRole.ts
│   │   │   └── useQuizTimer.ts
│   │   ├── stores/                   # Zustand stores
│   │   │   ├── authStore.ts
│   │   │   ├── uiStore.ts
│   │   │   └── quizStore.ts
│   │   ├── types/                    # TypeScript types
│   │   │   ├── auth.ts
│   │   │   ├── berita.ts
│   │   │   ├── siswa.ts
│   │   │   └── quiz.ts
│   │   ├── lib/
│   │   │   ├── utils.ts
│   │   │   └── constants.ts
│   │   └── styles/
│   │       └── globals.css
│   ├── index.html
│   ├── vite.config.ts
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   └── package.json
│
├── docker-compose.yml                # Docker for dev
├── nginx.conf                        # Nginx config for production
└── README.md
```

---

### 4. API Design (Laravel Routes)

#### 4.1 Authentication Endpoints (`routes/api.php`)
```php
Route::prefix('v1')->group(function () {

    // Public Auth
    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::post('/auth/forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('/auth/reset-password', [AuthController::class, 'resetPassword']);

    // Authenticated Auth
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/auth/logout', [AuthController::class, 'logout']);
        Route::get('/auth/me', [AuthController::class, 'me']);
        Route::post('/auth/refresh', [AuthController::class, 'refresh']);
    });
```

#### 4.2 Public Content Endpoints
```php
    // Public (No Auth)
    Route::get('/berita', [BeritaController::class, 'index']);
    Route::get('/berita/{slug}', [BeritaController::class, 'show']);
    Route::get('/kurikulum', [KurikulumController::class, 'index']);
    Route::get('/kurikulum/{id}', [KurikulumController::class, 'show']);
    Route::get('/organisasi/jajaran', [OrganisasiController::class, 'jajaran']);
    Route::get('/organisasi/guru', [OrganisasiController::class, 'guru']);
    Route::get('/organisasi/pengurus', [OrganisasiController::class, 'pengurus']);
    Route::get('/kontak', [KontakController::class, 'index']);
```

#### 4.3 Admin Frontend Endpoints (Admin Frontend + Superadmin)
```php
    // Admin Frontend Routes
    Route::middleware(['auth:sanctum', 'role:superadmin,admin_frontend'])->prefix('admin')->group(function () {

        // Berita CRUD
        Route::apiResource('berita', BeritaController::class);
        Route::post('berita/{id}/publish', [BeritaController::class, 'publish']);
        Route::post('berita/{id}/unpublish', [BeritaController::class, 'unpublish']);

        // Kurikulum CRUD
        Route::apiResource('kurikulum', KurikulumController::class);
        Route::apiResource('kurikulum.mata-pelajaran', MataPelajaranController::class);

        // Organisasi CRUD
        Route::apiResource('organisasi', OrganisasiController::class);
        Route::apiResource('jabatan', JabatanController::class);

        // Kontak
        Route::get('kontak', [KontakController::class, 'adminIndex']);
        Route::put('kontak', [KontakController::class, 'update']);

        // Content Management
        Route::post('upload-image', [UploadController::class, 'image']);
    });
```

#### 4.4 Admin Backend Endpoints (Admin Backend + Superadmin)
```php
    // Admin Backend Routes
    Route::middleware(['auth:sanctum', 'role:superadmin,admin_backend'])->prefix('admin')->group(function () {

        // Presensi
        Route::get('presensi', [PresensiController::class, 'index']);
        Route::post('presensi', [PresensiController::class, 'store']);
        Route::post('presensi/bulk', [PresensiController::class, 'storeBulk']);
        Route::put('presensi/{id}', [PresensiController::class, 'update']);
        Route::get('presensi/export', [PresensiController::class, 'export']);

        // Nilai
        Route::get('nilai', [NilaiController::class, 'index']);
        Route::post('nilai', [NilaiController::class, 'store']);
        Route::post('nilai/bulk', [NilaiController::class, 'storeBulk']);
        Route::put('nilai/{id}', [NilaiController::class, 'update']);
        Route::get('nilai/export', [NilaiController::class, 'export']);

        // Jadwal
        Route::apiResource('jadwal', JadwalController::class);

        // Bank Soal
        Route::apiResource('bank-soal', BankSoalController::class);
        Route::apiResource('bank-soal.soal', SoalController::class);

        // Quiz & Penjadwalan
        Route::apiResource('quiz', QuizController::class);
        Route::post('quiz/{id}/publish', [QuizController::class, 'publish']);
        Route::get('quiz/{id}/hasil', [QuizController::class, 'hasil']);
        Route::post('quiz/{id}/grade-essay', [QuizController::class, 'gradeEssay']);
    });
```

#### 4.5 Portal Endpoints (Siswa & Orangtua)
```php
    // Siswa Portal
    Route::middleware(['auth:sanctum', 'role:siswa'])->prefix('siswa')->group(function () {
        Route::get('/dashboard', [SiswaController::class, 'dashboard']);
        Route::get('/presensi', [PresensiController::class, 'siswaIndex']);
        Route::get('/nilai', [NilaiController::class, 'siswaIndex']);
        Route::get('/jadwal', [JadwalController::class, 'siswaIndex']);

        // Quiz
        Route::get('/quiz', [QuizAttemptController::class, 'available']);
        Route::get('/quiz/{id}', [QuizAttemptController::class, 'show']);
        Route::post('/quiz/{id}/start', [QuizAttemptController::class, 'start']);
        Route::get('/quiz/{id}/soal', [QuizAttemptController::class, 'getSoal']);
        Route::post('/quiz/{id}/jawab', [QuizAttemptController::class, 'jawab']);
        Route::post('/quiz/{id}/finish', [QuizAttemptController::class, 'finish']);
        Route::get('/quiz/{id}/hasil', [QuizAttemptController::class, 'hasil']);
    });

    // Orangtua Portal
    Route::middleware(['auth:sanctum', 'role:orangtua'])->prefix('orangtua')->group(function () {
        Route::get('/dashboard', [OrangtuaController::class, 'dashboard']);
        Route::get('/anak', [OrangtuaController::class, 'anak']);
        Route::get('/anak/{siswaId}/presensi', [PresensiController::class, 'orangtuaIndex']);
        Route::get('/anak/{siswaId}/nilai', [NilaiController::class, 'orangtuaIndex']);
        Route::get('/anak/{siswaId}/jadwal', [JadwalController::class, 'orangtuaIndex']);
    });
```

#### 4.6 Superadmin Only Endpoints
```php
    // Superadmin Routes
    Route::middleware(['auth:sanctum', 'role:superadmin'])->prefix('admin')->group(function () {

        // User Management
        Route::apiResource('users', UserController::class);
        Route::put('users/{id}/role', [UserController::class, 'updateRole']);
        Route::put('users/{id}/toggle-active', [UserController::class, 'toggleActive']);

        // Activity Log
        Route::get('activity-log', [ActivityLogController::class, 'index']);

        // Settings
        Route::get('settings', [SettingController::class, 'index']);
        Route::put('settings', [SettingController::class, 'update']);
        Route::put('settings/{key}', [SettingController::class, 'updateSingle']);

        // Reports
        Route::get('reports/presensi', [ReportController::class, 'presensi']);
        Route::get('reports/nilai', [ReportController::class, 'nilai']);
        Route::get('reports/quiz', [ReportController::class, 'quiz']);
    });

}); // End prefix v1
```

---

### 5. Authentication Flow (Laravel Sanctum)

```
┌─────────┐         ┌──────────────┐         ┌─────────────┐
│ Client  │         │   React SPA  │         │   Laravel   │
│         │         │  (Frontend)  │         │   (Backend) │
└────┬────┘         └──────┬───────┘         └──────┬──────┘
     │                     │                        │
     │  1. POST /login     │                        │
     │  {email, password}  │                        │
     │────────────────────>│                        │
     │                     │  2. POST /api/v1/auth/login
     │                     │  {email, password}     │
     │                     │───────────────────────>│
     │                     │                        │
     │                     │  3. Validate (Form Request)
     │                     │  4. Auth::attempt()    │
     │                     │  5. Create Sanctum token
     │                     │  6. Return {user, token}
     │                     │<───────────────────────│
     │                     │                        │
     │  5. Save token      │                        │
     │     to localStorage │                        │
     │<────────────────────│                        │
     │                     │                        │
     │  6. Request with    │                        │
     │     Authorization   │                        │
     │     Bearer {token}  │                        │
     │────────────────────>│                        │
     │                     │  7. Forward with token │
     │                     │───────────────────────>│
     │                     │                        │
     │                     │  8. Sanctum validates token
     │                     │  9. CheckRole middleware
     │                     │  10. Policy authorization
     │                     │  11. Process request   │
     │                     │<───────────────────────│
     │                     │                        │
     │  12. Response       │                        │
     │<────────────────────│                        │
```

#### 5.1 Token Strategy (Laravel Sanctum)
- **Token Type**: Sanctum personal access token (stateless)
- **Token Expiry**: No expiry (revokable), or configurable TTL
- **Token Storage**: localStorage (React SPA) + Authorization: Bearer header
- **Token Revocation**: On logout, delete token from DB
- **Token Refresh**: Re-login required (or implement token rotation)

#### 5.2 CORS Configuration
```php
// config/cors.php
return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    'allowed_methods' => ['*'],
    'allowed_origins' => [env('FRONTEND_URL', 'http://localhost:5173')],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => true,
];
```

---

### 6. Role-Based Access Control (RBAC)

```php
// app/Http/Middleware/CheckRole.php
class CheckRole
{
    public function handle(Request $request, Closure $next, ...$roles)
    {
        $user = $request->user();

        if (!$user || !in_array($user->role->name, $roles)) {
            return response()->json([
                'message' => 'Forbidden. Insufficient permissions.'
            ], 403);
        }

        return $next($request);
    }
}
```

```php
// app/Providers/AuthServiceProvider.php
class AuthServiceProvider extends ServiceProvider
{
    protected $policies = [
        Berita::class => BeritaPolicy::class,
        Kurikulum::class => KurikulumPolicy::class,
        Presensi::class => PresensiPolicy::class,
        Nilai::class => NilaiPolicy::class,
        Quiz::class => QuizPolicy::class,
    ];

    public function boot(): void
    {
        // Define Gates
        Gate::define('manage-frontend', function (User $user) {
            return in_array($user->role->name, ['superadmin', 'admin_frontend']);
        });

        Gate::define('manage-backend', function (User $user) {
            return in_array($user->role->name, ['superadmin', 'admin_backend']);
        });

        Gate::define('access-siswa-portal', function (User $user) {
            return $user->role->name === 'siswa';
        });

        Gate::define('access-orangtua-portal', function (User $user) {
            return $user->role->name === 'orangtua';
        });
    }
}
```

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      RBAC PERMISSION MATRIX                                │
│                                                                              │
│  Resource              │ Superadmin │ Admin FE │ Admin BE │ Siswa │ Ortu │
│  ──────────────────────┼────────────┼──────────┼──────────┼───────┼──────│
│  Users CRUD            │     ✓      │    ✗     │    ✗     │   ✗   │  ✗   │
│  Berita CRUD           │     ✓      │    ✓     │    ✗     │   ✗   │  ✗   │
│  Kurikulum CRUD        │     ✓      │    ✓     │    ✗     │   ✗   │  ✗   │
│  Organisasi CRUD       │     ✓      │    ✓     │    ✗     │   ✗   │  ✗   │
│  Kontak CRUD           │     ✓      │    ✓     │    ✗     │   ✗   │  ✗   │
│  Presensi CRUD         │     ✓      │    ✗     │    ✓     │   ✗   │  ✗   │
│  Nilai CRUD            │     ✓      │    ✗     │    ✓     │   ✗   │  ✗   │
│  Jadwal CRUD           │     ✓      │    ✗     │    ✓     │   ✗   │  ✗   │
│  Bank Soal CRUD        │     ✓      │    ✗     │    ✓     │   ✗   │  ✗   │
│  Penjadwalan Quiz      │     ✓      │    ✗     │    ✓     │   ✗   │  ✗   │
│  Lihat Presensi Sendiri│     ✓      │    ✗     │    ✗     │   ✓   │  ✓*  │
│  Lihat Nilai Sendiri   │     ✓      │    ✗     │    ✗     │   ✓   │  ✓*  │
│  Lihat Jadwal Sendiri  │     ✓      │    ✗     │    ✗     │   ✓   │  ✓*  │
│  Kerjakan Quiz         │     ✓      │    ✗     │    ✗     │   ✓   │  ✗   │
│                                                                              │
│  *Orangtua hanya melihat data anak yang terhubung                          │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 7. Quiz Engine Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    QUIZ ENGINE FLOW (Laravel)                                │
│                                                                              │
│  1. Admin membuat Bank Soal                                                  │
│     └── app/Models/BankSoal.php                                              │
│         └── hasMany Soal                                                     │
│                                                                              │
│  2. Admin menjadwalkan Quiz                                                  │
│     └── app/Models/Quiz.php                                                  │
│         └── belongsTo BankSoal                                               │
│         └── belongsTo Kelas                                                  │
│         └── QuizEngineService::schedule()                                    │
│                                                                              │
│  3. Siswa mengerjakan Quiz                                                   │
│     └── POST /api/v1/siswa/quiz/{id}/start                                   │
│         ├── QuizAttemptController@start                                      │
│         ├── Validate: waktu, attempts, kelas                                 │
│         ├── QuizEngineService::startAttempt()                                │
│         ├── Randomize soal dengan seed (hash(siswa_id . quiz_id))           │
│         ├── Cache::put("quiz_timer:{$attemptId}", now()->addMinutes($durasi))│
│         └── Return soal pertama (QuizResource)                               │
│                                                                              │
│  4. Siswa menjawab soal                                                      │
│     └── POST /api/v1/siswa/quiz/{id}/jawab                                   │
│         ├── QuizAttemptController@jawab                                      │
│         ├── Simpan QuizJawaban                                               │
│         ├── Auto-grade: PG & Isian                                           │
│         ├── Essay: status = 'pending_grading'                                │
│         └── Return soal berikutnya                                           │
│                                                                              │
│  5. Auto-submit (Queue Job)                                                  │
│     └── app/Jobs/AutoSubmitQuizJob.php                                       │
│         ├── dispatchAt(waktu_selesai_quiz)                                   │
│         ├── Jika attempt masih IN_PROGRESS                                   │
│         ├── QuizEngineService::autoSubmit()                                  │
│         ├── Hitung skor                                                      │
│         └── Buat QuizHasil                                                   │
│                                                                              │
│  6. Essay Grading (Admin Backend)                                            │
│     └── GET /api/v1/admin/quiz/{id}/hasil                                    │
│         ├── Filter: jawaban_essay.status = 'pending_grading'                 │
│         ├── Admin input skor manual                                          │
│         ├── Update QuizJawaban.skor                                          │
│         └── Recalculate QuizHasil.total_skor                                 │
│                                                                              │
│  ANTI-CHEATING (Laravel + React)                                             │
│  ─────────────────────────────────────────────────────────────────────────  │
│  • Randomized question order per siswa (PHP shuffle with seed)               │
│  • Randomized option order (PG)                                              │
│  • Timer server-side (Redis/Cache)                                           │
│  • Auto-submit via Laravel Queue Job                                         │
│  • Tab switch detection (React visibilitychange)                             │
│  • Fullscreen mode enforcement (React)                                       │
│  • One attempt record per quiz per siswa (DB unique constraint)              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 8. Caching Strategy (Laravel Cache)

| Data | Cache Driver | TTL | Invalidation |
|------|-------------|-----|-------------|
| User Session | Redis | 2 hours | On logout |
| Public Berita | Redis | 5 min | Model observer on save |
| Kurikulum Publik | Redis | 30 min | Model observer on save |
| Organisasi | Redis | 30 min | Model observer on save |
| Jadwal Siswa | Redis | 1 hour | On jadwal update |
| Quiz Session | Redis | Quiz duration + 5 min | On finish/timeout |
| Bank Soal | Redis | 1 hour | Model observer on save |
| Rate Limit | Redis | 1 min | Auto-expire |
| Settings | Redis | 24 hours | On setting update |

```php
// Example: Cache in Controller
public function index()
{
    $berita = Cache::remember('berita:published', 300, function () {
        return Berita::where('is_published', true)
            ->with('kategori')
            ->latest('published_at')
            ->paginate(10);
    });

    return BeritaResource::collection($berita);
}

// Cache invalidation via Model Observer
class BeritaObserver
{
    public function saved(Berita $berita)
    {
        Cache::forget('berita:published');
        Cache::forget("berita:{$berita->slug}");
    }
}
```

---

### 9. Queue Jobs (Laravel Queue + Redis)

```php
// app/Jobs/SendQuizReminderJob.php
class SendQuizReminderJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public function handle()
    {
        $quizzes = Quiz::where('waktu_mulai', '<=', now()->addDay())
            ->where('waktu_mulai', '>', now())
            ->where('is_published', true)
            ->get();

        foreach ($quizzes as $quiz) {
            $siswa = Siswa::where('kelas_id', $quiz->kelas_id)->get();

            foreach ($siswa as $s) {
                Notification::send($s->user, new QuizReminder($quiz));
            }
        }
    }
}

// app/Jobs/AutoSubmitQuizJob.php
class AutoSubmitQuizJob implements ShouldQueue
{
    public function handle(QuizEngineService $service)
    {
        $attempts = QuizAttempt::where('status', 'in_progress')
            ->whereHas('quiz', function ($q) {
                $q->where('waktu_selesai', '<=', now());
            })
            ->get();

        foreach ($attempts as $attempt) {
            $service->autoSubmit($attempt);
        }
    }
}

// app/Console/Kernel.php - Schedule
protected function schedule(Schedule $schedule): void
{
    $schedule->job(new SendQuizReminderJob)->dailyAt('06:00');
    $schedule->job(new SendPresensiAlertJob)->dailyAt('15:00');
    $schedule->job(new AutoSubmitQuizJob)->everyFiveMinutes();
}
```

---

### 10. Security Measures

| Layer | Measure | Implementation |
|-------|---------|---------------|
| Transport | HTTPS | Nginx SSL termination, HSTS header |
| Auth | Password Policy | Laravel validation: min 8, mixed case, number, symbol |
| Auth | Brute Force | Laravel Throttle: 5 attempts per 15 min |
| Auth | Session | Sanctum tokens, revokable |
| Input | SQL Injection | Eloquent ORM (parameterized queries) |
| Input | XSS | React auto-escaping, DOMPurify for rich text |
| Input | File Upload | Laravel Storage, whitelist extensions, size limit |
| Input | Validation | Form Request classes with Zod-like rules |
| Headers | Security | Laravel middleware: SecureHeaders |
| CORS | Origin Control | config/cors.php whitelist |
| Audit | Logging | Laravel Telescope + activity_log table |
| Encryption | Data at Rest | PostgreSQL encryption, Laravel encrypted casts |

---

### 11. Deployment Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                     PRODUCTION DEPLOYMENT (Laravel + React)                  │
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │  Nginx (Reverse Proxy + Static Server)                                  │ │
│  │  ├── SSL Termination (Let's Encrypt)                                    │ │
│  │  ├── Static Files: / → React build (dist/)                              │ │
│  │  ├── API Proxy: /api/* → PHP-FPM (Laravel)                              │ │
│  │  └── Storage: /storage/* → Laravel storage symlink                      │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
│                                    │                                         │
│              ┌─────────────────────┼─────────────────────┐                   │
│              ▼                     ▼                     ▼                   │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐          │
│  │   React SPA      │  │   PHP-FPM        │  │   PostgreSQL     │          │
│  │   (dist/)        │  │   (Laravel)      │  │   (Managed/      │          │
│  │   Served by Nginx│  │   Served by Nginx│  │    Self-hosted)  │          │
│  └──────────────────┘  └──────────────────┘  └──────────────────┘          │
│                                              │                               │
│                                              ▼                               │
│                                   ┌──────────────────┐                       │
│                                   │   Redis          │                       │
│                                   │   (Cache/Queue/  │                       │
│                                   │    Session)      │                       │
│                                   └──────────────────┘                       │
│                                                                              │
│  External Services:                                                          │
│  ├── Cloudflare (DNS + CDN + DDoS Protection)                                │
│  ├── Cloudflare R2 / AWS S3 (File Storage)                                   │
│  ├── SMTP (Email: Mailgun / Gmail / SendGrid)                                │
│  └── GitHub Actions (CI/CD: test → build → deploy)                           │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

### 12. Environment Variables

```env
# Laravel (.env)
APP_NAME=SekolahKu
APP_ENV=production
APP_KEY=base64:your-app-key
APP_DEBUG=false
APP_URL=https://sekolahku.id
FRONTEND_URL=https://sekolahku.id

# Database
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=sekolahku
DB_USERNAME=sekolahku
DB_PASSWORD=your-secure-password

# Redis
REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379

# Sanctum
SANCTUM_STATEFUL_DOMAINS=sekolahku.id,localhost
SESSION_DOMAIN=.sekolahku.id

# Queue
QUEUE_CONNECTION=redis

# Cache
CACHE_STORE=redis
CACHE_PREFIX=sekolahku_cache

# File Storage
FILESYSTEM_DISK=s3
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_DEFAULT_REGION=auto
AWS_BUCKET=sekolahku
AWS_ENDPOINT=https://xxx.r2.cloudflarestorage.com
AWS_USE_PATH_STYLE_ENDPOINT=true

# Mail
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=
MAIL_PASSWORD=
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=noreply@sekolahku.id
MAIL_FROM_NAME="SekolahKu"

# Google Maps
GOOGLE_MAPS_API_KEY=

# Telescope (debug)
TELESCOPE_ENABLED=false
```

---

### 13. Development Setup (Docker Compose)

```yaml
# docker-compose.yml
version: '3.8'
services:
  app:
    build:
      context: ./backend
      dockerfile: Dockerfile
    ports:
      - "8000:8000"
    volumes:
      - ./backend:/var/www/html
    depends_on:
      - db
      - redis
    environment:
      - DB_HOST=db
      - REDIS_HOST=redis

  db:
    image: postgres:16-alpine
    ports:
      - "5432:5432"
    environment:
      POSTGRES_DB: sekolahku
      POSTGRES_USER: sekolahku
      POSTGRES_PASSWORD: secret
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    ports:
      - "5173:5173"
    volumes:
      - ./frontend:/app
      - /app/node_modules
    environment:
      - VITE_API_URL=http://localhost:8000/api/v1

volumes:
  postgres_data:
```
