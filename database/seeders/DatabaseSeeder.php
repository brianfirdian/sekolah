<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Role;
use App\Models\User;
use App\Models\Kontak;
use App\Models\KategoriBerita;
use App\Models\Berita;
use App\Models\Kurikulum;
use App\Models\MataPelajaran;
use App\Models\Jabatan;
use App\Models\Organisasi;
use App\Models\Kelas;
use App\Models\Siswa;
use App\Models\Orangtua;
use App\Models\Presensi;
use App\Models\Nilai;
use App\Models\Jadwal;
use App\Models\BankSoal;
use App\Models\Soal;
use App\Models\Quiz;
use App\Models\Setting;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Roles
        $roles = [
            'superadmin' => Role::create([
                'name' => 'superadmin',
                'description' => 'Administrator Utama dengan akses penuh ke seluruh sistem',
                'permissions' => ['*']
            ]),
            'admin_frontend' => Role::create([
                'name' => 'admin_frontend',
                'description' => 'Mengelola Konten Berita, Kurikulum, Organisasi, Kontak, dan Jajaran Sekolah',
                'permissions' => ['frontend:*']
            ]),
            'admin_backend' => Role::create([
                'name' => 'admin_backend',
                'description' => 'Mengelola Data Akademik (Presensi, Nilai, Jadwal, Bank Soal, and Quiz)',
                'permissions' => ['academic:*', 'quiz:*']
            ]),
            'siswa' => Role::create([
                'name' => 'siswa',
                'description' => 'Role Siswa untuk melihat Jadwal, Nilai, Presensi, dan Mengerjakan Quiz',
                'permissions' => ['siswa:*']
            ]),
            'orangtua' => Role::create([
                'name' => 'orangtua',
                'description' => 'Role Orangtua Siswa untuk memantau Presensi, Nilai, dan Jadwal Anak',
                'permissions' => ['orangtua:*']
            ]),
        ];

        // 2. Users
        $superadmin = User::create([
            'email' => 'superadmin@sekolahku.id',
            'password' => Hash::make('password123'),
            'nama' => 'Drs. H. Ahmad Wijaya, M.Pd.',
            'role_id' => $roles['superadmin']->id,
            'is_active' => true,
        ]);

        $adminFrontend = User::create([
            'email' => 'admin.frontend@sekolahku.id',
            'password' => Hash::make('password123'),
            'nama' => 'Siti Rahmawati, S.Kom.',
            'role_id' => $roles['admin_frontend']->id,
            'is_active' => true,
        ]);

        $adminBackend = User::create([
            'email' => 'admin.backend@sekolahku.id',
            'password' => Hash::make('password123'),
            'nama' => 'Budi Santoso, S.Pd.',
            'role_id' => $roles['admin_backend']->id,
            'is_active' => true,
        ]);

        $userSiswa = User::create([
            'email' => 'siswa@sekolahku.id',
            'password' => Hash::make('password123'),
            'nama' => 'Muhammad Rizky Pratama',
            'role_id' => $roles['siswa']->id,
            'is_active' => true,
        ]);

        $userOrangtua = User::create([
            'email' => 'orangtua@sekolahku.id',
            'password' => Hash::make('password123'),
            'nama' => 'H. Pratama Subagyo',
            'role_id' => $roles['orangtua']->id,
            'is_active' => true,
        ]);

        // 3. Kontak
        Kontak::create([
            'alamat' => 'Jl. Pendidikan Utama No. 123, Cilandak, Jakarta Selatan 12430',
            'telepon' => '(021) 750-1234',
            'email' => 'info@sekolahku.sch.id',
            'website' => 'https://sekolahku.sch.id',
            'maps_embed' => '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.7337774163936!2d106.79373977586884!3d-6.300057093689163!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f1e737220001%3A0x123456789abcdef!2sSekolahKu!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid" width="100%" height="300" style="border:0;" allowfullscreen="" loading="lazy"></iframe>',
            'social_media' => [
                'facebook' => 'https://facebook.com/sekolahku.official',
                'instagram' => 'https://instagram.com/sekolahku_id',
                'youtube' => 'https://youtube.com/@sekolahku_channel',
                'twitter' => 'https://twitter.com/sekolahku_id'
            ],
            'jam_operasional' => [
                'Senin - Jumat' => '07:00 - 15:30 WIB',
                'Sabtu' => '07:30 - 12:00 WIB (Ekstrakurikuler)',
                'Minggu & Hari Libur' => 'Tutup'
            ]
        ]);

        // 4. Jabatan & Organisasi
        $jabatans = [
            'kepala' => Jabatan::create(['nama' => 'Kepala Sekolah', 'tingkat' => 1]),
            'wakil_kurikulum' => Jabatan::create(['nama' => 'Wakil Kepala Sekolah Bidang Kurikulum', 'tingkat' => 2]),
            'wakil_kesiswaan' => Jabatan::create(['nama' => 'Wakil Kepala Sekolah Bidang Kesiswaan', 'tingkat' => 2]),
            'guru_senior' => Jabatan::create(['nama' => 'Guru Mata Pelajaran / Wali Kelas', 'tingkat' => 3]),
            'staff' => Jabatan::create(['nama' => 'Staf Tata Usaha', 'tingkat' => 4]),
        ];

        $orgKepala = Organisasi::create([
            'nama' => 'Drs. H. Ahmad Wijaya, M.Pd.',
            'nip' => '196805121993031002',
            'foto' => 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
            'jabatan_id' => $jabatans['kepala']->id,
            'email' => 'ahmad.wijaya@sekolahku.sch.id',
            'telepon' => '0812-3456-7890',
            'bio' => 'Berdedikasi lebih dari 25 tahun dalam mencerdaskan kehidupan bangsa dan memajukan pendidikan karakter di Indonesia.',
            'is_active' => true,
            'urutan' => 1
        ]);

        $orgWakil1 = Organisasi::create([
            'nama' => 'Dr. Ratna Juwita, M.Si.',
            'nip' => '197409201998022001',
            'foto' => 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
            'jabatan_id' => $jabatans['wakil_kurikulum']->id,
            'email' => 'ratna.juwita@sekolahku.sch.id',
            'telepon' => '0813-9876-5432',
            'bio' => 'Pakar pengembang kurikulum berbasis kompetensi digital dan sains terapan.',
            'is_active' => true,
            'urutan' => 2
        ]);

        $orgGuru1 = Organisasi::create([
            'nama' => 'Budi Santoso, S.Pd.',
            'nip' => '198203152006041005',
            'foto' => 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
            'jabatan_id' => $jabatans['guru_senior']->id,
            'email' => 'budi.santoso@sekolahku.sch.id',
            'telepon' => '0815-1122-3344',
            'bio' => 'Guru Matematika berprestasi tingkat provinsi tahun 2023.',
            'is_active' => true,
            'urutan' => 3
        ]);

        // 5. Kategori Berita & Berita
        $katKegiatan = KategoriBerita::create([
            'nama' => 'Kegiatan Sekolah',
            'slug' => 'kegiatan-sekolah',
            'deskripsi' => 'Informasi seputar kegiatan harian, seni, dan esktrakurikuler'
        ]);
        $katPrestasi = KategoriBerita::create([
            'nama' => 'Prestasi',
            'slug' => 'prestasi',
            'deskripsi' => 'Pengumuman dan apresiasi kemenangan lomba siswa/guru'
        ]);

        Berita::create([
            'judul' => 'Peringatan Hari Guru Nasional & Peluncuran Sekolahku Digital',
            'slug' => 'peringatan-hari-guru-dan-peluncuran-sekolahku-digital',
            'konten' => 'SekolahKu resmi meluncurkan platform Sekolahku Digital yang mengintegrasikan pembelajaran interaktif, presensi real-time, serta portal akademik terpadu untuk siswa dan orang tua.',
            'excerpt' => 'Peluncuran platform digital baru merayakan Hari Guru Nasional dengan inovasi penuh keceriaan.',
            'thumbnail' => 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80',
            'kategori_id' => $katKegiatan->id,
            'penulis_id' => $adminFrontend->id,
            'is_published' => true,
            'published_at' => now(),
            'meta_title' => 'Peringatan Hari Guru & Peluncuran Sekolahku Digital',
            'meta_description' => 'Peluncuran inovasi Sekolahku Digital di Hari Guru Nasional.'
        ]);

        Berita::create([
            'judul' => 'Tim Olimpiade Sains SekolahKu Raih Medali Emas Tingkat Nasional',
            'slug' => 'tim-olimpiade-sains-sekolahku-raih-medali-emas-tingkat-nasional',
            'konten' => 'Selamat kepada tim sains SekolahKu yang meraih 3 Medali Emas dalam kompetisi Sains Nasional 2024 bidang Informatika dan Matematika.',
            'excerpt' => 'Prestasi membanggakan diraih oleh siswa-siswi berbakat SekolahKu di tingkat nasional.',
            'thumbnail' => 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80',
            'kategori_id' => $katPrestasi->id,
            'penulis_id' => $adminFrontend->id,
            'is_published' => true,
            'published_at' => now()->subDays(2),
            'meta_title' => 'Tim Olimpiade Sains Raih Emas',
            'meta_description' => 'Prestasi luar biasa siswa SekolahKu meraih emas Olimpiade Sains.'
        ]);

        // 6. Kurikulum & Mata Pelajaran
        $kurikulum = Kurikulum::create([
            'nama' => 'Kurikulum Merdeka Belajar 2024',
            'deskripsi' => 'Fokus pada pengembangan karakter, pemikiran kritis, dan literasi digital abad 21.',
            'jenjang' => 'SMA',
            'semester' => 1,
            'tahun_ajaran' => '2024/2025',
            'is_active' => true
        ]);

        $mapelMTK = MataPelajaran::create([
            'nama' => 'Matematika Tingkat Lanjut',
            'kode' => 'MTK-10',
            'kelas' => 10,
            'kurikulum_id' => $kurikulum->id
        ]);
        $mapelFIS = MataPelajaran::create([
            'nama' => 'Fisika & Teknologi',
            'kode' => 'FIS-10',
            'kelas' => 10,
            'kurikulum_id' => $kurikulum->id
        ]);
        $mapelBIN = MataPelajaran::create([
            'nama' => 'Bahasa Indonesia & Literasi',
            'kode' => 'BIN-10',
            'kelas' => 10,
            'kurikulum_id' => $kurikulum->id
        ]);

        // 7. Kelas
        $kelas10A = Kelas::create([
            'nama' => 'X MIPA 1',
            'tingkat' => 10,
            'jurusan' => 'IPA',
            'tahun_ajaran' => '2024/2025',
            'wali_kelas_id' => $orgGuru1->id,
            'is_active' => true
        ]);

        // 8. Siswa & Orangtua
        $siswa = Siswa::create([
            'user_id' => $userSiswa->id,
            'nis' => '20241001',
            'nisn' => '0078901234',
            'nama' => 'Muhammad Rizky Pratama',
            'jenis_kelamin' => 'LAKI_LAKI',
            'tempat_lahir' => 'Jakarta',
            'tanggal_lahir' => '2008-05-14',
            'alamat' => 'Jl. Kebagusan Dalam II No. 45, Jakarta Selatan',
            'agama' => 'Islam',
            'kelas_id' => $kelas10A->id
        ]);

        $orangtua = Orangtua::create([
            'user_id' => $userOrangtua->id,
            'nama' => 'H. Pratama Subagyo',
            'telepon' => '0812-9988-7766',
            'pekerjaan' => 'Wiraswasta',
            'alamat' => 'Jl. Kebagusan Dalam II No. 45, Jakarta Selatan'
        ]);

        $orangtua->siswa()->attach($siswa->id, [
            'id' => (string) Str::uuid(),
            'hubungan' => 'Ayah'
        ]);

        // 9. Presensi
        Presensi::create([
            'siswa_id' => $siswa->id,
            'tanggal' => now()->toDateString(),
            'status' => 'HADIR',
            'keterangan' => 'Hadir tepat waktu',
            'created_by_id' => $adminBackend->id
        ]);

        Presensi::create([
            'siswa_id' => $siswa->id,
            'tanggal' => now()->subDay()->toDateString(),
            'status' => 'HADIR',
            'keterangan' => 'Hadir',
            'created_by_id' => $adminBackend->id
        ]);

        // 10. Nilai
        Nilai::create([
            'siswa_id' => $siswa->id,
            'mata_pelajaran_id' => $mapelMTK->id,
            'semester' => 1,
            'tahun_ajaran' => '2024/2025',
            'nilai' => 92.50,
            'jenis' => 'HARIAN',
            'catatan' => 'Sangat menguasai materi Persamaan Kuadrat',
            'created_by_id' => $adminBackend->id
        ]);

        Nilai::create([
            'siswa_id' => $siswa->id,
            'mata_pelajaran_id' => $mapelFIS->id,
            'semester' => 1,
            'tahun_ajaran' => '2024/2025',
            'nilai' => 88.00,
            'jenis' => 'HARIAN',
            'catatan' => 'Aktif dalam praktikum Kinematika',
            'created_by_id' => $adminBackend->id
        ]);

        // 11. Jadwal Pelajaran
        Jadwal::create([
            'kelas_id' => $kelas10A->id,
            'mata_pelajaran_id' => $mapelMTK->id,
            'hari' => 'SENIN',
            'jam_mulai' => '07:30:00',
            'jam_selesai' => '09:00:00',
            'ruang' => 'Ruang R.101',
            'guru_id' => $orgGuru1->id,
            'tahun_ajaran' => '2024/2025',
            'semester' => 1,
            'is_active' => true
        ]);

        Jadwal::create([
            'kelas_id' => $kelas10A->id,
            'mata_pelajaran_id' => $mapelFIS->id,
            'hari' => 'SENIN',
            'jam_mulai' => '09:15:00',
            'jam_selesai' => '10:45:00',
            'ruang' => 'Lab Fisika',
            'guru_id' => $orgGuru1->id,
            'tahun_ajaran' => '2024/2025',
            'semester' => 1,
            'is_active' => true
        ]);

        // 12. Bank Soal & Quiz
        $bankSoal = BankSoal::create([
            'nama' => 'Bank Soal Matematika Bab 1: Aljabar & Fungsi',
            'mata_pelajaran_id' => $mapelMTK->id,
            'kelas' => 10,
            'semester' => 1,
            'deskripsi' => 'Kumpulan soal latihan Aljabar Dasar dan Operasi Fungsi',
            'created_by_id' => $adminBackend->id
        ]);

        Soal::create([
            'bank_soal_id' => $bankSoal->id,
            'tipe' => 'PILIHAN_GANDA',
            'pertanyaan' => 'Jika f(x) = 2x + 5 dan g(x) = x^2 - 1, tentukan nilai dari (f o g)(3)!',
            'pilihan' => [
                'A' => '21',
                'B' => '19',
                'C' => '17',
                'D' => '23'
            ],
            'jawaban_benar' => 'A',
            'bobot' => 20,
            'urutan' => 1
        ]);

        Soal::create([
            'bank_soal_id' => $bankSoal->id,
            'tipe' => 'PILIHAN_GANDA',
            'pertanyaan' => 'Akar-akar dari persamaan kuadrat x^2 - 5x + 6 = 0 adalah...',
            'pilihan' => [
                'A' => 'x = 1 atau x = 6',
                'B' => 'x = 2 atau x = 3',
                'C' => 'x = -2 atau x = -3',
                'D' => 'x = -1 atau x = -6'
            ],
            'jawaban_benar' => 'B',
            'bobot' => 20,
            'urutan' => 2
        ]);

        Quiz::create([
            'bank_soal_id' => $bankSoal->id,
            'judul' => 'Quiz Harian Matematika 1: Aljabar',
            'deskripsi' => 'Kerjakan quiz pilihan ganda berikut secara jujur dan mandiri.',
            'kelas_id' => $kelas10A->id,
            'waktu_mulai' => now()->subHour(),
            'waktu_selesai' => now()->addDays(7),
            'durasi' => 45,
            'jumlah_soal' => 2,
            'max_attempts' => 1,
            'is_published' => true,
            'status' => 'PUBLISHED',
            'show_hasil' => true,
            'show_pembahasan' => true,
            'created_by_id' => $adminBackend->id
        ]);

        // 13. System Settings
        Setting::create(['key' => 'school_name', 'value' => 'SekolahKu Digital Academy', 'group' => 'general']);
        Setting::create(['key' => 'school_tagline', 'value' => 'Membentuk Generasi Cerdas, Berkarakter & Inovatif', 'group' => 'general']);
        Setting::create(['key' => 'academic_year', 'value' => '2024/2025', 'group' => 'academic']);
        Setting::create(['key' => 'current_semester', 'value' => '1', 'group' => 'academic']);
    }
}
