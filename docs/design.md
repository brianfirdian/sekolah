# DESIGN — UI/UX Design Document
## Website Sekolah Digital (SekolahKu)

**Frontend Stack:** React 18 + Vite + TypeScript + Tailwind CSS + shadcn/ui

---

### 1. Design Philosophy

**Prinsip Desain:**
- **Professional & Trustworthy**: Warna dan tipografi yang memberikan kesan formal dan kredibel
- **Accessible**: Memenuhi standar WCAG 2.1 Level AA
- **Responsive**: Optimal di desktop, tablet, dan mobile
- **Clean & Modern**: Layout yang bersih dengan whitespace yang cukup
- **School Identity**: Menggunakan warna dan elemen yang merepresentasikan identitas sekolah

---

### 2. Design System

#### 2.1 Color Palette

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           PRIMARY COLORS                                     │
│                                                                              │
│  ████████████  Primary Blue    #1E40AF   rgb(30, 64, 175)   --primary-700 │
│  ████████████  Primary Hover   #1E3A8A   rgb(30, 58, 138)   --primary-800 │
│  ████████████  Primary Light  #DBEAFE   rgb(219, 234, 254)  --primary-100 │
│                                                                              │
│                           SECONDARY COLORS                                   │
│                                                                              │
│  ████████████  Secondary     #F59E0B   rgb(245, 158, 11)   --secondary-500│
│  ████████████  Secondary Dark #D97706   rgb(217, 119, 6)   --secondary-600│
│  ████████████  Secondary Light#FEF3C7   rgb(254, 243, 199) --secondary-100│
│                                                                              │
│                           NEUTRAL COLORS                                     │
│                                                                              │
│  ████████████  Dark          #0F172A   rgb(15, 23, 42)      --neutral-900  │
│  ████████████  Gray-700      #334155   rgb(51, 65, 85)      --neutral-700  │
│  ████████████  Gray-500      #64748B   rgb(100, 116, 139)    --neutral-500  │
│  ████████████  Gray-300      #CBD5E1   rgb(203, 213, 225)    --neutral-300  │
│  ████████████  Gray-100      #F1F5F9   rgb(241, 245, 249)    --neutral-100  │
│  ████████████  White         #FFFFFF   rgb(255, 255, 255)   --white        │
│                                                                              │
│                           SEMANTIC COLORS                                    │
│                                                                              │
│  ████████████  Success       #10B981   rgb(16, 185, 129)     --success-500  │
│  ████████████  Warning       #F59E0B   rgb(245, 158, 11)     --warning-500  │
│  ████████████  Danger        #EF4444   rgb(239, 68, 68)      --danger-500   │
│  ████████████  Info          #3B82F6   rgb(59, 130, 246)     --info-500     │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### 2.2 Typography

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           TYPOGRAPHY SCALE                                   │
│                                                                              │
│  Font Family:                                                                │
│    - Headings: Inter, system-ui, sans-serif                                  │
│    - Body: Inter, system-ui, sans-serif                                      │
│    - Mono: JetBrains Mono, monospace (untuk kode/data)                     │
│                                                                              │
│  Scale:                                                                      │
│    Display:    48px / 1.1  / font-bold   (Hero title)                        │
│    H1:         36px / 1.2  / font-bold   (Page title)                        │
│    H2:         30px / 1.2  / font-bold   (Section title)                     │
│    H3:         24px / 1.3  / font-semibold (Card title)                      │
│    H4:         20px / 1.4  / font-semibold (Sub-section)                     │
│    H5:         18px / 1.4  / font-medium  (Label)                            │
│    Body Large: 18px / 1.6  / font-normal  (Lead text)                         │
│    Body:       16px / 1.6  / font-normal  (Standard text)                    │
│    Body Small: 14px / 1.5  / font-normal  (Secondary text)                   │
│    Caption:    12px / 1.4  / font-medium  (Meta info)                        │
│                                                                              │
│  Line Height: 1.5 (body), 1.2 (headings)                                     │
│  Letter Spacing: -0.02em (headings), 0 (body)                                │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### 2.3 Spacing Scale

```
Base: 4px

xs:   4px   (space-1)
sm:   8px   (space-2)
md:   12px  (space-3)
lg:   16px  (space-4)
xl:   24px  (space-6)
2xl:  32px  (space-8)
3xl:  48px  (space-12)
4xl:  64px  (space-16)
5xl:  80px  (space-20)
6xl:  96px  (space-24)
```

#### 2.4 Border Radius

```
sm:   4px   (rounded-sm)
md:   8px   (rounded-md)
lg:   12px  (rounded-lg)
xl:   16px  (rounded-xl)
2xl:  24px  (rounded-2xl)
full: 9999px (rounded-full)
```

#### 2.5 Shadows

```
sm:   0 1px 2px 0 rgba(0, 0, 0, 0.05)
md:   0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)
lg:   0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)
xl:   0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)
```

#### 2.6 Component Tokens

```
Button Primary:
  - Background: --primary-700
  - Text: --white
  - Border Radius: --radius-md
  - Padding: 12px 24px
  - Font: 16px / font-medium
  - Hover: --primary-800
  - Active: scale(0.98)
  - Disabled: opacity 0.5, cursor not-allowed

Button Secondary:
  - Background: transparent
  - Border: 1px solid --primary-700
  - Text: --primary-700
  - Hover: --primary-100

Card:
  - Background: --white
  - Border: 1px solid --neutral-200
  - Border Radius: --radius-lg
  - Shadow: --shadow-md
  - Padding: 24px
  - Hover: --shadow-lg, translateY(-2px)

Input:
  - Background: --white
  - Border: 1px solid --neutral-300
  - Border Radius: --radius-md
  - Padding: 12px 16px
  - Focus: border --primary-500, ring 2px --primary-100
  - Error: border --danger-500, ring --danger-100

Badge:
  - Padding: 4px 12px
  - Border Radius: --radius-full
  - Font: 12px / font-medium
  - Variants: primary, secondary, success, warning, danger
```

---

### 3. Page Designs

#### 3.1 Frontend Publik — Beranda (Home)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  NAVBAR (Fixed, z-50)                                                        │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │  [Logo Sekolah]    Beranda | Profil | Berita | Kurikulum | Organisasi  │ │
│  │                      | Kontak                              [Login ▼]     │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  HERO SECTION (min-height: 80vh)                                             │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │                                                                         │ │
│  │   [Background: School image with overlay gradient]                      │ │
│  │                                                                         │ │
│  │   Selamat Datang di                                                     │ │
│  │   SEKOLAHKU                                                             │ │
│  │   ─────────────────                                                     │ │
│  │   Membangun Generasi Unggul Berkarakter dan Berprestasi                 │ │
│  │                                                                         │ │
│  │   [Pelajari Lebih Lanjut]  [Hubungi Kami]                               │ │
│  │                                                                         │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│  STATS SECTION                                                               │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐              │ │
│  │  │  1,200+  │  │   85+    │  │   25+    │  │   15+    │              │ │
│  │  │  Siswa   │  │  Guru    │  │  Kelas   │  │  Tahun   │              │ │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘              │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│  SAMBUTAN KEPALA SEKOLAH                                                     │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │  ┌────────────┐                                                         │ │
│  │  │            │   "Assalamu'alaikum Wr. Wb.                              │ │
│  │  │   [Foto    │    Selamat datang di website resmi..."                  │ │
│  │  │   Kepsek]  │                                                         │ │
│  │  │            │   — Dr. H. Ahmad Fauzi, M.Pd.                           │ │
│  │  │            │     Kepala Sekolah                                       │ │
│  │  └────────────┘                                                         │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│  BERITA TERBARU                                                              │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │  Berita Terbaru                                    [Lihat Semua →]      │ │
│  │  ─────────────────────────────────────────────────────────────────────  │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐                              │ │
│  │  │[Gambar]  │  │[Gambar]  │  │[Gambar]  │                              │ │
│  │  │          │  │          │  │          │                              │ │
│  │  │ Kategori │  │ Kategori │  │ Kategori │                              │ │
│  │  │ Judul    │  │ Judul    │  │ Judul    │                              │ │
│  │  │ Tanggal  │  │ Tanggal  │  │ Tanggal  │                              │ │
│  │  └──────────┘  └──────────┘  └──────────┘                              │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│  PROFIL SINGKAT                                                              │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌────────────┐       │ │
│  │  │   [Icon]   │  │   [Icon]   │  │   [Icon]   │  │   [Icon]   │       │ │
│  │  │  Visi &    │  │  Fasilitas │  │  Prestasi  │  │  Ekstrakur │       │ │
│  │  │  Misi      │  │  Lengkap   │  │  Membanggakan│  │  Beragam   │       │ │
│  │  │  [Detail]  │  │  [Detail]  │  │  [Detail]  │  │  [Detail]  │       │ │
│  │  └────────────┘  └────────────┘  └────────────┘  └────────────┘       │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│  FOOTER                                                                      │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌────────────┐       │ │
│  │  │  Logo &    │  │  Tautan    │  │  Kontak    │  │  Lokasi    │       │ │
│  │  │  Deskripsi │  │  Cepat     │  │  & Sosmed  │  │  [Map]     │       │ │
│  │  └────────────┘  └────────────┘  └────────────┘  └────────────┘       │ │
│  │  ─────────────────────────────────────────────────────────────────────  │ │
│  │  © 2026 SekolahKu. All rights reserved.                                │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### 3.2 Frontend Publik — Berita

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  [NAVBAR]                                                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  BREADCRUMBS: Beranda > Berita                                               │
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │  BERITA SEKOLAH                                                         │ │
│  │  ─────────────────────────────────────────────────────────────────────  │ │
│  │  [Search: Cari berita...]  [Filter: Semua Kategori ▼]                   │ │
│  │                                                                         │ │
│  │  ┌─────────────────────────────────────────────────────────────────┐   │ │
│  │  │  [Featured Image]  FEATURED                                    │   │ │
│  │  │                    Judul Berita Utama                          │   │ │
│  │  │                    Ringkasan singkat...                          │   │ │
│  │  │                    [Baca Selengkapnya →]  24 Juli 2026         │   │ │
│  │  └─────────────────────────────────────────────────────────────────┘   │ │
│  │                                                                         │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐│ │
│  │  │[Gambar]  │  │[Gambar]  │  │[Gambar]  │  │[Gambar]  │  │[Gambar]  ││ │
│  │  │ Kategori │  │ Kategori │  │ Kategori │  │ Kategori │  │ Kategori ││ │
│  │  │ Judul    │  │ Judul    │  │ Judul    │  │ Judul    │  │ Judul    ││ │
│  │  │ Tanggal  │  │ Tanggal  │  │ Tanggal  │  │ Tanggal  │  │ Tanggal  ││ │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘  └──────────┘│ │
│  │                                                                         │ │
│  │  [<< Prev]  1  2  3  ...  10  [Next >>]                                │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│  [FOOTER]                                                                    │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### 3.3 Frontend Publik — Organisasi

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  [NAVBAR]                                                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  BREADCRUMBS: Beranda > Organisasi                                           │
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │  ORGANISASI SEKOLAH                                                     │ │
│  │  ─────────────────────────────────────────────────────────────────────  │ │
│  │                                                                         │ │
│  │  TABS: [Jajaran Kepala Sekolah] [Pengurus] [Guru & Staff]              │ │
│  │                                                                         │ │
│  │  JAJARAN KEPALA SEKOLAH                                                 │ │
│  │  ┌─────────────────────────────────────────────────────────────────┐   │ │
│  │  │                                                                 │   │ │
│  │  │              ┌────────────┐                                      │   │ │
│  │  │              │   [Foto]   │    Dr. H. Ahmad Fauzi, M.Pd.       │   │ │
│  │  │              │  Kepala    │    Kepala Sekolah                    │   │ │
│  │  │              │  Sekolah   │    Periode: 2020 - Sekarang        │   │ │
│  │  │              └────────────┘                                      │   │ │
│  │  │                    │                                             │   │ │
│  │  │         ┌─────────┼─────────┐                                   │   │ │
│  │  │         │         │         │                                   │   │ │
│  │  │    ┌────┴────┐ ┌──┴───┐ ┌──┴───┐                              │   │ │
│  │  │    │[Foto]   │ │[Foto]│ │[Foto]│                              │   │ │
│  │  │    │Wakasek  │ │Wakasek│ │Wakasek│                             │   │ │
│  │  │    │Kurikulum│ │Kesiswaan│ │Sarana│                             │   │ │
│  │  │    └─────────┘ └──────┘ └──────┘                              │   │ │
│  │  │                                                                 │   │ │
│  │  └─────────────────────────────────────────────────────────────────┘   │ │
│  │                                                                         │ │
│  │  GURU & STAFF                                                           │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐              │ │
│  │  │  [Foto]  │  │  [Foto]  │  │  [Foto]  │  │  [Foto]  │              │ │
│  │  │  Nama    │  │  Nama    │  │  Nama    │  │  Nama    │              │ │
│  │  │  Mapel   │  │  Mapel   │  │  Mapel   │  │  Mapel   │              │ │
│  │  │  [Detail]│  │  [Detail]│  │  [Detail]│  │  [Detail]│              │ │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘              │ │
│  │                                                                         │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│  [FOOTER]                                                                    │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### 3.4 Admin Panel — Dashboard

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  SIDEBAR (w-64, fixed, bg-neutral-900)        │  TOPBAR (h-16, fixed)        │
│  ┌──────────────────────────────────────────┐  │  ┌─────────────────────────┐ │
│  │  [Logo] SEKOLAHKU                        │  │  │  [🔍 Search...]         │ │
│  │  ──────────────────────────────────────  │  │  │  [🔔] [👤 Admin ▼]      │ │
│  │  [📊] Dashboard                          │  │  └─────────────────────────┘ │
│  │  ──────────────────────────────────────  │  ├──────────────────────────────┤
│  │  FRONTEND                                │  │                              │
│  │  [📰] Berita                             │  │  DASHBOARD OVERVIEW          │
│  │  [📚] Kurikulum                          │  │  ┌────────┐ ┌────────┐      │
│  │  [🏛️] Organisasi                         │  │ │Siswa   │ │Guru    │      │
│  │  [📞] Kontak                             │  │ │1,200   │ │85      │      │
│  │  [🖼️] Konten Frontend                    │  │ └────────┘ └────────┘      │
│  │  ──────────────────────────────────────  │  │ ┌────────┐ ┌────────┐      │
│  │  AKADEMIK                                │  │ │Kelas   │ │Berita  │      │
│  │  [✅] Presensi                           │  │ │25      │ │12      │      │
│  │  [📝] Nilai                              │  │ └────────┘ └────────┘      │
│  │  [📅] Jadwal                             │  │                              │
│  │  [❓] Bank Soal                          │  │  CHART: Presensi Minggu Ini │
│  │  [📋] Penjadwalan Quiz                   │  │  [Bar Chart]                 │
│  │  ──────────────────────────────────────  │  │                              │
│  │  MANAJEMEN                               │  │  AKTIVITAS TERBARU           │
│  │  [👥] Users                              │  │  • Admin A input nilai...    │
│  │  [⚙️] Pengaturan                         │  │  • Berita baru dipublish...  │
│  │  [🚪] Logout                             │  │  • Quiz Matematika dimulai...│
│  └──────────────────────────────────────────┘  │                              │
│                                                 └──────────────────────────────┘
```

#### 3.5 Admin Panel — CRUD Berita

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  [SIDEBAR]                                    │  [TOPBAR]                    │
│                                               ├──────────────────────────────┤
│                                               │                              │
│                                               │  MANAJEMEN BERITA            │
│                                               │  ┌─────────────────────────┐ │
│                                               │  │ [+ Tambah Berita]       │ │
│                                               │  │ [🔍 Search...] [Filter ▼]│ │
│                                               │  ├─────────────────────────┤ │
│                                               │  │ ☑ │ Judul      │ Kategori│ │
│                                               │  │   │ Tanggal    │ Status  │ │
│                                               │  ├──┼────────────┼─────────┤ │
│                                               │  │ ☐ │ Upacara... │ Info    │ │
│                                               │  │   │ 24 Jul 26  │ ✅ Pub  │ │
│                                               │  │ ☐ │ Lomba...   │ Prestasi│ │
│                                               │  │   │ 23 Jul 26  │ ✅ Pub  │ │
│                                               │  │ ☐ │ Rapat...   │ Umum    │ │
│                                               │  │   │ 22 Jul 26  │ 📝 Draft│ │
│                                               │  ├──┴────────────┴─────────┤ │
│                                               │  │ [<<] 1 2 3 [>>]         │ │
│                                               │  └─────────────────────────┘ │
│                                               │                              │
│                                               │  MODAL: Tambah Berita        │
│                                               │  ┌─────────────────────────┐ │
│                                               │  │ Judul: [____________]   │ │
│                                               │  │ Kategori: [Dropdown ▼]  │ │
│                                               │  │ Thumbnail: [📎 Upload]  │ │
│                                               │  │ Konten: [Rich Editor    │ │
│                                               │  │          ____________]  │ │
│                                               │  │ Status: [○ Draft ● Pub] │ │
│                                               │  │ [Batal]    [Simpan ✓]   │ │
│                                               │  └─────────────────────────┘ │
│                                               │                              │
└───────────────────────────────────────────────┴──────────────────────────────┘
```

#### 3.6 Admin Panel — Input Presensi

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  [SIDEBAR]                                    │  [TOPBAR]                    │
│                                               ├──────────────────────────────┤
│                                               │                              │
│                                               │  PRESENSI SISWA              │
│                                               │  ┌─────────────────────────┐ │
│                                               │  │ Kelas: [10-A    ▼]      │ │
│                                               │  │ Tanggal: [📅 25/07/2026] │ │
│                                               │  │ [🔄 Generate] [💾 Simpan]│ │
│                                               │  ├─────────────────────────┤ │
│                                               │  │ No │ Nama       │ Status │ │
│                                               │  │ 1  │ Budi S.    │[Hadir▼]│ │
│                                               │  │ 2  │ Ani W.     │[Hadir▼]│ │
│                                               │  │ 3  │ Caca D.    │[Izin  ▼]│ │
│                                               │  │ 4  │ Dedi K.    │[Sakit ▼]│ │
│                                               │  │ 5  │ Eka R.     │[Alpha ▼]│ │
│                                               │  │ ...│ ...        │ ...    │ │
│                                               │  ├──┴────────────┴─────────┤ │
│                                               │  │ Total: 30 Hadir, 2 Izin  │ │
│                                               │  │        1 Sakit, 0 Alpha  │ │
│                                               │  └─────────────────────────┘ │
│                                               │                              │
└───────────────────────────────────────────────┴──────────────────────────────┘
```

#### 3.7 Admin Panel — Bank Soal

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  [SIDEBAR]                                    │  [TOPBAR]                    │
│                                               ├──────────────────────────────┤
│                                               │                              │
│                                               │  BANK SOAL                   │
│                                               │  ┌─────────────────────────┐ │
│                                               │  │ [+ Bank Soal Baru]      │ │
│                                               │  │ [🔍 Search...]          │ │
│                                               │  ├─────────────────────────┤ │
│                                               │  │ ┌─────────────────────┐ │ │
│                                               │  │ │ 📚 Matematika Kelas 10│ │ │
│                                               │  │ │ Mapel: Matematika     │ │ │
│                                               │  │ │ Kelas: 10             │ │ │
│                                               │  │ │ Soal: 50              │ │ │
│                                               │  │ │ [Lihat] [Edit] [Hapus]│ │ │
│                                               │  │ └─────────────────────┘ │ │
│                                               │  │ ┌─────────────────────┐ │ │
│                                               │  │ │ 📚 Bahasa Indonesia   │ │ │
│                                               │  │ │ Mapel: B. Indonesia   │ │ │
│                                               │  │ │ Kelas: 10             │ │ │
│                                               │  │ │ Soal: 30              │ │ │
│                                               │  │ │ [Lihat] [Edit] [Hapus]│ │ │
│                                               │  │ └─────────────────────┘ │ │
│                                               │  └─────────────────────────┘ │
│                                               │                              │
└───────────────────────────────────────────────┴──────────────────────────────┘
```

#### 3.8 Portal Siswa — Dashboard

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  SIDEBAR (w-64, bg-primary-700)               │  TOPBAR (h-16)               │
│  ┌──────────────────────────────────────────┐  │  ┌─────────────────────────┐ │
│  │  [Logo] PORTAL SISWA                     │  │  │  Selamat datang, Budi!  │ │
│  │  ──────────────────────────────────────  │  │  │  [🔔] [👤 Profil ▼]     │ │
│  │  [🏠] Dashboard                          │  │  └─────────────────────────┘ │
│  │  [📅] Jadwal Pelajaran                   │  ├──────────────────────────────┤
│  │  [📝] Nilai & Raport                     │  │                              │
│  │  [✅] Presensi                           │  │  DASHBOARD SISWA             │
│  │  [❓] Quiz & Ujian                       │  │  ┌─────────────────────────┐ │
│  │  [📚] Materi                             │  │  │  RINGKASAN AKADEMIK     │ │
│  │  [🚪] Logout                             │  │  │  ┌────┐ ┌────┐ ┌────┐  │ │
│  └──────────────────────────────────────────┘  │  │  │Hadir │ │Nilai│ │Quiz │  │ │
│                                                 │  │  │ 95%  │ │ 85  │ │ 3   │  │ │
│                                                 │  │  └────┘ └────┘ └────┘  │ │
│                                                 │  ├─────────────────────────┤ │
│                                                 │  │  JADWAL HARI INI        │ │
│                                                 │  │  ┌─────────────────────┐│ │
│                                                 │  │  │ 07:00 │ Matematika  ││ │
│                                                 │  │  │ 09:00 │ B. Indonesia││ │
│                                                 │  │  │ 11:00 │ IPA         ││ │
│                                                 │  │  │ 13:00 │ Olahraga    ││ │
│                                                 │  │  └─────────────────────┘│ │
│                                                 │  ├─────────────────────────┤ │
│                                                 │  │  QUIZ MENDATANG         │ │
│                                                 │  │  • UTS Matematika - 2 hari│ │
│                                                 │  │    lagi [Kerjakan →]    │ │
│                                                 │  │  • Quiz IPA - 5 hari    │ │
│                                                 │  │    lagi                 │ │
│                                                 │  └─────────────────────────┘ │
│                                                 │                              │
└─────────────────────────────────────────────────┴──────────────────────────────┘
```

#### 3.9 Portal Siswa — Pengerjaan Quiz

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  [SIDEBAR]                                    │  [TOPBAR]                    │
│                                               ├──────────────────────────────┤
│                                               │                              │
│                                               │  QUIZ: UTS MATEMATIKA        │
│                                               │  ┌─────────────────────────┐ │
│                                               │  │  ⏱️ Sisa Waktu: 45:23   │ │
│                                               │  │  📄 Soal 5 dari 20      │ │
│                                               │  ├─────────────────────────┤ │
│                                               │  │                         │ │
│                                               │  │  5. Berapakah hasil     │ │
│                                               │  │     dari 2x + 5 = 15?   │ │
│                                               │  │                         │ │
│                                               │  │  ○ A. x = 3             │ │
│                                               │  │  ○ B. x = 5             │ │
│                                               │  │  ● C. x = 5             │ │
│                                               │  │  ○ D. x = 10            │ │
│                                               │  │                         │ │
│                                               │  │  [◀ Sebelumnya]         │ │
│                                               │  │  [Selanjutnya ▶]        │ │
│                                               │  │                         │ │
│                                               │  │  [Ragu-ragu] [Selesai]  │ │
│                                               │  │                         │ │
│                                               │  ├─────────────────────────┤ │
│                                               │  │  NAVIGASI SOAL:           │ │
│                                               │  │  [1] [2] [3] [4] [5●]   │ │
│                                               │  │  [6] [7] [8] [9] [10]   │ │
│                                               │  │  [11][12][13][14][15]   │ │
│                                               │  │  [16][17][18][19][20]   │ │
│                                               │  │  ●=Aktif  ✓=Terjawab    │ │
│                                               │  │  ⚠=Ragu   ○=Belum      │ │
│                                               │  └─────────────────────────┘ │
│                                               │                              │
└───────────────────────────────────────────────┴──────────────────────────────┘
```

#### 3.10 Portal Orangtua — Dashboard

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  SIDEBAR (w-64, bg-emerald-700)               │  TOPBAR (h-16)               │
│  ┌──────────────────────────────────────────┐  │  ┌─────────────────────────┐ │
│  │  [Logo] PORTAL ORANGTUA                  │  │  │  Selamat datang, Bapak! │ │
│  │  ──────────────────────────────────────  │  │  │  [🔔] [👤 Profil ▼]     │ │
│  │  [🏠] Dashboard                          │  │  └─────────────────────────┘ │
│  │  [👶] Data Anak                          │  ├──────────────────────────────┤
│  │  [📅] Jadwal Anak                        │  │                              │
│  │  [📝] Nilai Anak                         │  │  DASHBOARD ORANGTUA          │
│  │  [✅] Presensi Anak                      │  │  ┌─────────────────────────┐ │
│  │  [🚪] Logout                             │  │  │  ANAK: Budi Santoso      │ │
│  └──────────────────────────────────────────┘  │  │  Kelas: 10-A | NIS: 001  │ │
│                                                 │  ├─────────────────────────┤ │
│                                                 │  │  RINGKASAN BULAN INI    │ │
│                                                 │  │  ┌────────┐ ┌────────┐  │ │
│                                                 │  │  │Presensi│ │Rata-rata│  │ │
│                                                 │  │  │  95%   │ │  85.5  │  │ │
│                                                 │  │  │Hadir   │ │Nilai   │  │ │
│                                                 │  │  └────────┘ └────────┘  │ │
│                                                 │  ├─────────────────────────┤ │
│                                                 │  │  GRAFIK PERKEMBANGAN    │ │
│                                                 │  │  [Line Chart: Nilai     │ │
│                                                 │  │   per bulan]            │ │
│                                                 │  ├─────────────────────────┤ │
│                                                 │  │  NOTIFIKASI             │ │
│                                                 │  │  • Budi tidak masuk     │ │
│                                                 │  │    hari ini (Sakit)     │ │
│                                                 │  │  • Ujian Matematika     │ │
│                                                 │  │    minggu depan         │ │
│                                                 │  └─────────────────────────┘ │
│                                                 │                              │
└─────────────────────────────────────────────────┴──────────────────────────────┘
```

---

### 4. Responsive Breakpoints

```
Mobile:     < 640px   (sm)
Tablet:     640px - 1024px   (md, lg)
Desktop:    > 1024px  (xl, 2xl)

Frontend Publik:
  - Mobile: Single column, hamburger menu, stacked cards
  - Tablet: 2-column grid for cards
  - Desktop: Full layout as designed

Admin Panel:
  - Mobile: Sidebar becomes drawer, tables horizontal scroll
  - Tablet: Collapsed sidebar (icons only)
  - Desktop: Full sidebar expanded

Portal Siswa/Orangtua:
  - Mobile: Bottom navigation bar, stacked layout
  - Tablet: Sidebar + main content
  - Desktop: Full layout
```

---

### 5. Animation & Interaction

| Element | Animation | Duration | Easing |
|---------|-----------|----------|--------|
| Page Load | Fade in | 300ms | ease-out |
| Card Hover | translateY(-4px) + shadow increase | 200ms | ease-in-out |
| Button Hover | Background darken + scale(1.02) | 150ms | ease-in-out |
| Modal Open | Scale(0.95→1) + fade in | 200ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Sidebar Toggle | translateX | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Toast Notification | Slide in from right | 300ms | ease-out |
| Table Row Hover | Background color change | 150ms | ease |
| Quiz Timer | Pulse animation (last 1 min) | 1s | ease-in-out, infinite |
| Skeleton Loading | Shimmer effect | 1.5s | linear, infinite |
| Route Transition | Fade between pages | 200ms | ease-in-out |

---

### 6. Iconography

```
Navigation Icons (Lucide React):
  - Dashboard: LayoutDashboard
  - Berita: Newspaper
  - Kurikulum: BookOpen
  - Organisasi: Building2
  - Kontak: Phone
  - Presensi: ClipboardCheck
  - Nilai: FileText
  - Jadwal: CalendarDays
  - Bank Soal: Library
  - Quiz: HelpCircle
  - Users: Users
  - Settings: Settings
  - Logout: LogOut
  - Search: Search
  - Notification: Bell
  - User: UserCircle
  - Edit: Pencil
  - Delete: Trash2
  - Add: Plus
  - Save: Save
  - Filter: Filter
  - Download: Download
  - Upload: Upload
  - Map: MapPin
  - Calendar: Calendar
  - Clock: Clock
  - Check: CheckCircle2
  - Warning: AlertTriangle
  - Error: XCircle
  - Info: Info
```

---

### 7. Form Design Guidelines

```
Form Layout:
  - Max width: 640px (single column), 1024px (two columns)
  - Label: Above input, font-medium, 14px
  - Input: Full width, padding 12px 16px
  - Helper text: Below input, 12px, gray-500
  - Error message: Below input, 12px, danger-500
  - Required field: Red asterisk (*)
  - Submit button: Right-aligned, primary style
  - Cancel button: Left of submit, secondary style

Validation States:
  - Default: border-gray-300
  - Focus: border-primary-500, ring-primary-100
  - Valid: border-success-500, check icon
  - Invalid: border-danger-500, ring-danger-100, error message
  - Disabled: bg-gray-100, text-gray-400

Input Types:
  - Text: Standard text input
  - Number: With increment/decrement buttons
  - Date: Date picker (native or custom)
  - Select: Dropdown with search (combobox)
  - Textarea: Auto-resize, min 3 rows
  - File: Drag & drop zone with preview
  - Rich Text: Tiptap editor with toolbar
  - Checkbox: Custom styled checkbox
  - Radio: Custom styled radio button
  - Toggle: Switch component
```

---

### 8. Data Table Design

```
Table Component:
  - Header: bg-gray-50, font-semibold, uppercase, 12px
  - Row: bg-white, hover:bg-gray-50
  - Border: 1px solid gray-200
  - Padding: 16px per cell
  - Sortable header: Click to sort, arrow indicator
  - Actions column: Edit + Delete icons (hover reveal)
  - Pagination: 10/25/50/100 rows per page
  - Empty state: Illustration + "Tidak ada data" text
  - Loading state: Skeleton rows (5 rows)
  - Selection: Checkbox per row + header checkbox (select all)
```

---

### 9. Modal Design

```
Modal Sizes:
  - Small: 400px (confirmations, alerts)
  - Medium: 560px (forms, details)
  - Large: 800px (complex forms, previews)
  - Fullscreen: 100vw x 100vh (image preview, quiz)

Modal Structure:
  - Overlay: bg-black/50, backdrop-blur-sm
  - Container: bg-white, rounded-xl, shadow-xl
  - Header: Title + close button (X)
  - Body: Scrollable content, padding 24px
  - Footer: Action buttons, right-aligned
  - Close: Click overlay, press Escape, click X
```

---

### 10. Toast/Notification Design

```
Toast Types:
  - Success: Green left border, check icon
  - Error: Red left border, X icon
  - Warning: Yellow left border, alert icon
  - Info: Blue left border, info icon

Toast Behavior:
  - Position: Top-right corner
  - Duration: 4 seconds (auto-dismiss)
  - Max visible: 5 toasts
  - Stacking: Newest on top
  - Animation: Slide in from right, fade out
  - Action: Click to dismiss, hover to pause timer
```
