import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Sparkles, Target, Compass, Award, CheckCircle } from 'lucide-react';

export default function Profil() {
  return (
    <div className="min-h-screen bg-[#FFFDF9] text-amber-950 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-10 space-y-12">
        {/* Header Hero */}
        <div className="clay-card-warm p-8 md:p-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 clay-card-amber text-amber-900 text-xs font-black uppercase tracking-wider rounded-full">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>Profil Lengkap</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-amber-950">
            Tentang <span className="bg-gradient-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent">SekolahKu Digital</span>
          </h1>
          <p className="max-w-2xl mx-auto text-amber-900/80 text-base md:text-lg">
            Membangun masa depan generasi berkarakter unggul, menguasai ilmu pengetahuan dan teknologi dengan dilandasi nilai keimanan.
          </p>
        </div>

        {/* Sejarah & Latar Belakang */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 space-y-4">
            <span className="text-xs font-black text-orange-600 uppercase tracking-wider">Perjalanan Sekolah</span>
            <h2 className="text-2xl md:text-3xl font-black text-amber-950">Sejarah & Perkembangan</h2>
            <p className="text-amber-900/80 leading-relaxed text-sm md:text-base">
              Didirikan pada tahun 1998, SekolahKu berawal dari sebuah lembaga pendidikan sederhana yang berkomitmen memberikan akses belajar berkualitas.
            </p>
            <p className="text-amber-900/80 leading-relaxed text-sm md:text-base">
              Seiring berjalannya waktu dan transformasi digital, SekolahKu tumbuh berkembang menjadi sekolah rujukan yang mengintegrasikan pembelajaran berbasis teknologi modern, kurikulum karakter, dan kompetensi global.
            </p>
          </div>

          <div className="md:col-span-6">
            <div className="clay-card-coral p-4 transform -rotate-1 hover:rotate-0 transition-transform">
              <img
                src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80"
                alt="Gedung SekolahKu"
                className="rounded-2xl w-full h-72 object-cover shadow"
              />
            </div>
          </div>
        </div>

        {/* Visi & Misi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="clay-card-amber p-8 space-y-4">
            <div className="w-12 h-12 clay-btn-orange flex items-center justify-center text-xl">🎯</div>
            <h3 className="text-2xl font-black text-amber-950">Visi Sekolah</h3>
            <p className="text-amber-900/90 text-lg leading-relaxed font-semibold">
              "Terwujudnya Lembaga Pendidikan Unggul yang Menghasilkan Lulusan Berakhlak Mulia, Cerdas Digital, Berwawasan Global, dan Mandiri."
            </p>
          </div>

          <div className="clay-card-sky p-8 space-y-4">
            <div className="w-12 h-12 clay-btn-orange flex items-center justify-center text-xl">🚀</div>
            <h3 className="text-2xl font-black text-sky-950">Misi Utama</h3>
            <ul className="space-y-2 text-sm text-sky-950 font-medium">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                Menyelenggarakan pembelajaran interaktif berbasis teknologi terdepan.
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                Membina karakter jujur, disiplin, toleran, dan berjiwa kepemimpinan.
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                Mengembangkan bakat akademis & non-akademis secara optimal.
              </li>
            </ul>
          </div>
        </div>

        {/* Fasilitas Sekolah */}
        <div className="space-y-6">
          <div className="text-center">
            <span className="text-xs font-black text-orange-600 uppercase tracking-wider">Lingkungan Belajar</span>
            <h2 className="text-2xl md:text-3xl font-black text-amber-950">Fasilitas Unggulan</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="clay-card p-6 space-y-3">
              <div className="text-3xl">💻</div>
              <h4 className="font-extrabold text-lg">Laboratorium Komputer AI</h4>
              <p className="text-xs text-amber-900/80 leading-relaxed">
                40 unit PC spesifikasi tinggi dengan jaringan internet cepat untuk pemrograman & desain.
              </p>
            </div>

            <div className="clay-card p-6 space-y-3">
              <div className="text-3xl">🔬</div>
              <h4 className="font-extrabold text-lg">Laboratorium Sains Terpadu</h4>
              <p className="text-xs text-amber-900/80 leading-relaxed">
                Peralatan eksperimen Fisika, Kimia, dan Biologi modern sesuai standar keamanan.
              </p>
            </div>

            <div className="clay-card p-6 space-y-3">
              <div className="text-3xl">📚</div>
              <h4 className="font-extrabold text-lg">Perpustakaan Digital</h4>
              <p className="text-xs text-amber-900/80 leading-relaxed">
                Koleksi e-book, jurnal sains, dan ruang baca nyaman ber-AC.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
