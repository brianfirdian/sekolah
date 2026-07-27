# PRD — Product Requirements Document
## Website Sekolah Digital (SekolahKu)

---

### 1. Overview
Website sekolah terintegrasi yang terdiri dari **Frontend Publik** (informasi sekolah) dan **Backend/Admin Panel** (manajemen data sekolah, akademik, dan ujian). Sistem mendukung multi-role dengan hak akses terstruktur.

**Tech Stack:** Laravel 11 (Backend REST API) + React 18 (Frontend) + PostgreSQL 16

---

### 2. Goals & Objectives
| Goal | Description |
|------|-------------|
| G1 | Menyediakan informasi publik sekolah yang selalu up-to-date |
| G2 | Mengotomasi manajemen konten sekolah (berita, kurikulum, organisasi) |
| G3 | Mendigitalisasi proses akademik (presensi, nilai, jadwal, ujian) |
| G4 | Memberikan transparansi kepada orang tua siswa terkait perkembangan akademik |
| G5 | Mendukung ujian online dengan bank soal dan penjadwalan otomatis |

---

### 3. User Personas & Roles

| Role | Description | Jumlah Estimasi |
|------|-------------|-----------------|
| **Superadmin** | Administrator utama, akses penuh ke seluruh sistem | 1-2 |
| **Admin Frontend** | Mengelola konten publik sekolah | 2-5 |
| **Admin Backend** | Mengelola data akademik, presensi, nilai, soal | 3-10 |
| **Siswa** | Mengakses jadwal, nilai, presensi, mengerjakan quiz | 500-2000 |
| **Orangtua Siswa** | Memantau perkembangan akademik anak | 500-2000 |

---

### 4. Feature Requirements

#### 4.1 Frontend Publik (React SPA)

| ID | Feature | Priority | Description |
|----|---------|----------|-------------|
| F-FE-01 | Halaman Beranda | P0 | Hero section, sambutan kepala sekolah, highlight berita, statistik sekolah |
| F-FE-02 | Profil Sekolah | P0 | Sejarah, visi & misi, fasilitas, galeri foto/video |
| F-FE-03 | Berita Sekolah | P0 | Daftar berita dengan kategori, detail berita, pagination, search |
| F-FE-04 | Kurikulum | P0 | Informasi kurikulum per jenjang/tingkat, mata pelajaran, silabus |
| F-FE-05 | Organisasi Sekolah | P0 | Struktur organisasi, jajaran kepala sekolah, pengurus, data guru & staff |
| F-FE-06 | Kontak & Lokasi | P0 | Informasi kontak, form kontak, peta lokasi (Google Maps embed) |
| F-FE-07 | PPDB (Opsional) | P1 | Informasi penerimaan peserta didik baru |
| F-FE-08 | Kalender Akademik | P1 | Kalender kegiatan sekolah |

#### 4.2 Backend/Admin Panel (React SPA + Laravel API)

| ID | Feature | Priority | Role |
|----|---------|----------|------|
| F-BE-01 | Dashboard Admin | P0 | All |
| F-BE-02 | Autentikasi & Autorisasi | P0 | All |
| F-BE-03 | Manajemen User & Role | P0 | Superadmin |
| F-BE-04 | CRUD Berita Sekolah | P0 | Superadmin, Admin Frontend |
| F-BE-05 | CRUD Kurikulum | P0 | Superadmin, Admin Frontend |
| F-BE-06 | CRUD Organisasi (Jajaran, Pengurus, Guru) | P0 | Superadmin, Admin Frontend |
| F-BE-07 | CRUD Kontak & Lokasi | P0 | Superadmin, Admin Frontend |
| F-BE-08 | Manajemen Konten Frontend | P0 | Superadmin, Admin Frontend |
| F-BE-09 | Presensi Siswa | P0 | Superadmin, Admin Backend |
| F-BE-10 | Manajemen Nilai Siswa | P0 | Superadmin, Admin Backend |
| F-BE-11 | Jadwal Pelajaran Siswa | P0 | Superadmin, Admin Backend |
| F-BE-12 | Bank Soal/Quiz | P0 | Superadmin, Admin Backend |
| F-BE-13 | Penjadwalan Ujian/Quiz | P0 | Superadmin, Admin Backend |
| F-BE-14 | Pengerjaan Soal/Quiz oleh Siswa | P0 | Siswa |
| F-BE-15 | Laporan & Export Data | P1 | Superadmin, Admin Backend |

---

### 5. User Stories

#### 5.1 Superadmin
- Sebagai Superadmin, saya ingin login ke dashboard admin agar dapat mengelola seluruh sistem.
- Sebagai Superadmin, saya ingin membuat/mengedit/menghapus user dengan role berbeda agar hak akses terstruktur.
- Sebagai Superadmin, saya ingin melihat seluruh aktivitas sistem agar dapat memonitor keamanan.

#### 5.2 Admin Frontend
- Sebagai Admin Frontend, saya ingin membuat berita baru dengan editor rich text agar konten menarik.
- Sebagai Admin Frontend, saya ingin mengunggah foto untuk galeri sekolah agar tampilan website menarik.
- Sebagai Admin Frontend, saya ingin mengupdate data jajaran kepala sekolah agar informasi selalu akurat.

#### 5.3 Admin Backend
- Sebagai Admin Backend, saya ingin menginput presensi harian siswa agar data tercatat otomatis.
- Sebagai Admin Backend, saya ingin menginput nilai siswa per mata pelajaran agar dapat diakses siswa/orangtua.
- Sebagai Admin Backend, saya ingin membuat soal pilihan ganda dan essay untuk bank soal agar dapat digunakan berulang.
- Sebagai Admin Backend, saya ingin menjadwalkan ujian dengan waktu mulai dan selesai agar siswa dapat mengerjakan sesuai jadwal.

#### 5.4 Siswa
- Sebagai Siswa, saya ingin login ke portal siswa agar dapat melihat data akademik saya.
- Sebagai Siswa, saya ingin melihat jadwal pelajaran harian/mingguan agar saya tidak ketinggalan kelas.
- Sebagai Siswa, saya ingin melihat nilai dan rapor saya agar saya mengetahui perkembangan akademik.
- Sebagai Siswa, saya ingin mengerjakan quiz/ujian online dengan timer agar saya dapat mengikuti evaluasi dari mana saja.

#### 5.5 Orangtua Siswa
- Sebagai Orangtua, saya ingin login ke portal orangtua agar dapat memantau anak saya.
- Sebagai Orangtua, saya ingin melihat presensi harian anak saya agar mengetahui kehadirannya.
- Sebagai Orangtua, saya ingin melihat nilai dan rapor anak saya agar dapat mendukung perkembangan akademiknya.
- Sebagai Orangtua, saya ingin melihat jadwal pelajaran anak saya agar dapat mengatur aktivitas di rumah.

---

### 6. Non-Functional Requirements

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-01 | Performance | Halaman frontend load < 2 detik, admin panel < 3 detik |
| NFR-02 | Availability | Uptime 99.5%, maintenance window terjadwal |
| NFR-03 | Security | Password hashed (bcrypt), Laravel Sanctum, HTTPS, SQL injection prevention, XSS protection |
| NFR-04 | Scalability | Mendukung hingga 5000 concurrent users |
| NFR-05 | Backup | Database backup otomatis harian, retensi 30 hari |
| NFR-06 | Mobile Responsive | Frontend dan portal mobile-friendly (min 320px width) |
| NFR-07 | Browser Support | Chrome, Firefox, Safari, Edge (2 versi terakhir) |
| NFR-08 | Accessibility | WCAG 2.1 Level AA compliance |

---

### 7. Acceptance Criteria

#### 7.1 Berita Sekolah
- [ ] Admin dapat membuat berita dengan judul, konten (rich text), kategori, thumbnail, dan tanggal publish
- [ ] Berita yang belum dipublish tidak muncul di frontend
- [ ] Frontend menampilkan berita terbaru dengan pagination 10 item per halaman
- [ ] Search berita berfungsi dengan filter kategori

#### 7.2 Presensi
- [ ] Admin Backend dapat input presensi massal per kelas per hari
- [ ] Status presensi: Hadir, Izin, Sakit, Alpha
- [ ] Siswa dan Orangtua dapat melihat riwayat presensi per semester
- [ ] Sistem menghitung persentase kehadiran otomatis

#### 7.3 Quiz/Ujian
- [ ] Admin Backend dapat membuat quiz dengan tipe soal: Pilihan Ganda, Essay, Isian Singkat
- [ ] Quiz dapat diatur: waktu mulai, waktu selesai, durasi, jumlah percobaan
- [ ] Siswa hanya dapat mengerjakan quiz pada jadwal yang ditentukan
- [ ] Sistem otomatis mengoreksi soal Pilihan Ganda dan Isian Singkat
- [ ] Nilai quiz langsung muncul setelah submit (untuk auto-grade)

#### 7.4 Role-Based Access
- [ ] Superadmin dapat mengakses semua menu tanpa exception
- [ ] Admin Frontend tidak dapat mengakses menu akademik (presensi, nilai, soal)
- [ ] Admin Backend tidak dapat mengakses menu konten frontend (berita, kurikulum publik)
- [ ] Siswa hanya melihat data dirinya sendiri
- [ ] Orangtua hanya melihat data anak yang terhubung dengannya

---

### 8. Milestones

| Phase | Timeline | Deliverables |
|-------|----------|--------------|
| Phase 1 | Week 1-2 | Setup Laravel + React project, database migration, autentikasi Sanctum |
| Phase 2 | Week 3-4 | Frontend publik (beranda, profil, berita, kontak) |
| Phase 3 | Week 5-6 | Admin Frontend (CRUD berita, kurikulum, organisasi, kontak) |
| Phase 4 | Week 7-8 | Admin Backend (presensi, nilai, jadwal) |
| Phase 5 | Week 9-10 | Bank soal, quiz engine, penjadwalan |
| Phase 6 | Week 11-12 | Portal Siswa & Orangtua, testing, deployment |

---

### 9. Risks & Mitigation

| Risk | Impact | Mitigation |
|------|--------|------------|
| Server downtime saat ujian online | High | Load balancing, CDN, monitoring |
| Data nilai hilang | Critical | Backup otomatis, transaction logging |
| Cheating saat ujian online | Medium | Randomized questions, timer, fullscreen mode, anti-tab switch |
| User tidak terbiasa dengan sistem | Low | User manual, video tutorial, training session |

---

### 10. Glossary

| Term | Definition |
|------|------------|
| CRUD | Create, Read, Update, Delete |
| PPDB | Penerimaan Peserta Didik Baru |
| Sanctum | Laravel authentication package (token-based) |
| CDN | Content Delivery Network |
| WCAG | Web Content Accessibility Guidelines |
| Eloquent | Laravel ORM |
| Migration | Laravel database schema versioning |
| Policy | Laravel authorization rules |
| Queue | Laravel background job processing |
