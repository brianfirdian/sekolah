import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import {
  Sparkles, Newspaper, BookOpen, Users, PhoneCall,
  CalendarCheck, Award, Calendar, HelpCircle, FileText,
  Shield, UserCheck, CheckCircle
} from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    axios.get('/api/beranda').then((res) => setStats(res.data.stats)).catch(() => {});
  }, []);

  const role = user?.role;

  return (
    <div className="space-y-8">
      {/* Welcome Hero Header */}
      <div className="clay-card-warm p-8 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 clay-card-amber text-amber-900 text-xs font-black uppercase tracking-wider rounded-full">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>Selamat Datang kembali</span>
          </div>
          <h1 className="text-3xl font-black text-amber-950">
            Halo, {user?.nama}! 👋
          </h1>
          <p className="text-sm font-semibold text-amber-800">
            Role Akses Anda: <span className="uppercase font-black bg-white px-2 py-0.5 rounded-lg border border-amber-200">{role}</span>
          </p>
        </div>

        <div className="flex gap-3">
          <Link to="/" className="clay-btn-orange px-5 py-2.5 text-xs">🌐 Website Publik</Link>
        </div>
      </div>

      {/* Role-Based Overview Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-black text-amber-950">Akses Ringkas Menu</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(role === 'superadmin' || role === 'admin_frontend') && (
            <>
              <Link to="/admin/berita" className="clay-card p-6 space-y-3 hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 clay-card-amber flex items-center justify-center text-xl">📰</div>
                <h3 className="font-extrabold text-lg">Kelola Berita Sekolah</h3>
                <p className="text-xs text-amber-800">Buat, edit, dan publikasikan berita & pengumuman kegiatan sekolah.</p>
              </Link>

              <Link to="/admin/kurikulum" className="clay-card p-6 space-y-3 hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 clay-card-amber flex items-center justify-center text-xl">📘</div>
                <h3 className="font-extrabold text-lg">Kelola Kurikulum</h3>
                <p className="text-xs text-amber-800">Atur struktur kurikulum, silabus, dan daftar mata pelajaran.</p>
              </Link>

              <Link to="/admin/organisasi" className="clay-card p-6 space-y-3 hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 clay-card-amber flex items-center justify-center text-xl">👥</div>
                <h3 className="font-extrabold text-lg">Organisasi & Jajaran</h3>
                <p className="text-xs text-amber-800">Manajemen profil kepala sekolah, pengurus, guru, dan jabatan.</p>
              </Link>
            </>
          )}

          {(role === 'superadmin' || role === 'admin_backend') && (
            <>
              <Link to="/admin/presensi" className="clay-card-sky p-6 space-y-3 hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 clay-card-amber flex items-center justify-center text-xl">✅</div>
                <h3 className="font-extrabold text-lg text-sky-950">Presensi & Kehadiran</h3>
                <p className="text-xs text-sky-900 font-medium">Input presensi harian massal dan verifikasi rekapitulasi.</p>
              </Link>

              <Link to="/admin/nilai" className="clay-card-sky p-6 space-y-3 hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 clay-card-amber flex items-center justify-center text-xl">🏆</div>
                <h3 className="font-extrabold text-lg text-sky-950">Input & Rekap Nilai</h3>
                <p className="text-xs text-sky-900 font-medium">Kelola nilai harian, UTS, UAS, dan rapor perkembangan siswa.</p>
              </Link>

              <Link to="/admin/quiz" className="clay-card-sky p-6 space-y-3 hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 clay-card-amber flex items-center justify-center text-xl">📝</div>
                <h3 className="font-extrabold text-lg text-sky-950">Bank Soal & Penjadwalan Quiz</h3>
                <p className="text-xs text-sky-900 font-medium">Buat bank soal dan publikasikan ujian online otomatis.</p>
              </Link>
            </>
          )}

          {role === 'siswa' && (
            <>
              <Link to="/portal/siswa/jadwal" className="clay-card-mint p-6 space-y-3 hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 clay-card-amber flex items-center justify-center text-xl">📅</div>
                <h3 className="font-extrabold text-lg text-emerald-950">Jadwal Pelajaran Saya</h3>
                <p className="text-xs text-emerald-900">Lihat jadwal harian dan ruang kelas pelajaran Anda.</p>
              </Link>

              <Link to="/portal/siswa/nilai" className="clay-card-mint p-6 space-y-3 hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 clay-card-amber flex items-center justify-center text-xl">🎖️</div>
                <h3 className="font-extrabold text-lg text-emerald-950">Nilai & Hasil Belajar</h3>
                <p className="text-xs text-emerald-900">Pantau perolehan nilai harian dan Rapor semester.</p>
              </Link>

              <Link to="/portal/siswa/quizzes" className="clay-card-mint p-6 space-y-3 hover:-translate-y-1 transition-transform">
                <div className="w-10 h-10 clay-card-amber flex items-center justify-center text-xl">✏️</div>
                <h3 className="font-extrabold text-lg text-emerald-950">Mengerjakan Quiz / Ujian</h3>
                <p className="text-xs text-emerald-900">Ikuti quiz online terkomputerisasi dengan timer otomatis.</p>
              </Link>
            </>
          )}

          {role === 'orangtua' && (
            <Link to="/portal/orangtua/dashboard" className="clay-card-warm p-6 space-y-3 hover:-translate-y-1 transition-transform col-span-full">
              <div className="w-10 h-10 clay-btn-orange flex items-center justify-center text-xl">👨‍👩‍👦</div>
              <h3 className="font-extrabold text-lg text-amber-950">Portal Monitoring Anak</h3>
              <p className="text-xs text-amber-800">Pantau kehadiran harian, perolehan nilai, serta jadwal pelajaran anak Anda secara real-time.</p>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
