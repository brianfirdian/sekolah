import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import {
  Sparkles, ArrowRight, BookOpen, Users, Award,
  CheckCircle, Calendar, Newspaper, MapPin, Star
} from 'lucide-react';

export default function Home() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/beranda')
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFFDF9] flex items-center justify-center">
        <div className="clay-card-warm p-8 text-center flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="font-extrabold text-amber-900">Memuat Website SekolahKu...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-amber-950 font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="clay-card-warm p-8 md:p-14 relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6 z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 clay-card-amber text-amber-900 text-xs font-black uppercase tracking-wider rounded-full">
              <Sparkles className="w-4 h-4 text-amber-600 animate-pulse" />
              <span>Sekolah Digital Masa Kini</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-amber-950 leading-tight">
              Pendidikan Unggul dengan <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-rose-600 bg-clip-text text-transparent">Karakter & Teknologi</span>
            </h1>

            <p className="text-amber-900/80 text-base md:text-lg leading-relaxed font-medium">
              Selamat datang di SekolahKu Digital. Tempat belajar yang ramah, inovatif, dan penuh inspirasi untuk membentuk generasi hebat abad ke-21.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link to="/profil" className="clay-btn-orange px-8 py-4 text-base flex items-center gap-3">
                Jelajahi Profil Sekolah <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/login" className="clay-card px-8 py-4 text-base font-extrabold text-amber-900 hover:bg-amber-100/70">
                Portal Siswa & Ortu
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative z-10 flex justify-center">
            <div className="clay-card-coral p-4 transform rotate-2 hover:rotate-0 transition-transform duration-300 max-w-sm">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&q=80"
                alt="Siswa SekolahKu"
                className="rounded-2xl shadow-inner w-full object-cover h-64 md:h-80"
              />
              <div className="mt-4 p-3 bg-white/80 rounded-xl text-center">
                <p className="font-extrabold text-amber-900 text-sm">Cerdas, Berkarakter & Inovatif 🌟</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Badges */}
      <section className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="clay-card-warm p-6 text-center space-y-2">
            <div className="w-12 h-12 clay-card-amber mx-auto flex items-center justify-center text-2xl">👨‍🎓</div>
            <h3 className="text-3xl font-black text-amber-900">{data?.stats?.total_siswa || 850}+</h3>
            <p className="text-xs font-bold text-amber-800/80 uppercase tracking-wider">Siswa Aktif</p>
          </div>

          <div className="clay-card-mint p-6 text-center space-y-2">
            <div className="w-12 h-12 clay-card-amber mx-auto flex items-center justify-center text-2xl">👩‍🏫</div>
            <h3 className="text-3xl font-black text-emerald-900">{data?.stats?.total_guru || 45}+</h3>
            <p className="text-xs font-bold text-emerald-800/80 uppercase tracking-wider">Guru & Staf</p>
          </div>

          <div className="clay-card-sky p-6 text-center space-y-2">
            <div className="w-12 h-12 clay-card-amber mx-auto flex items-center justify-center text-2xl">🏆</div>
            <h3 className="text-3xl font-black text-sky-900">120+</h3>
            <p className="text-xs font-bold text-sky-800/80 uppercase tracking-wider">Prestasi Diraih</p>
          </div>

          <div className="clay-card-coral p-6 text-center space-y-2">
            <div className="w-12 h-12 clay-card-amber mx-auto flex items-center justify-center text-2xl">📚</div>
            <h3 className="text-3xl font-black text-rose-900">{data?.stats?.tahun_ajaran || '2024/2025'}</h3>
            <p className="text-xs font-bold text-rose-800/80 uppercase tracking-wider">Tahun Ajaran</p>
          </div>
        </div>
      </section>

      {/* Headmaster Welcome Card */}
      {data?.kepala_sekolah && (
        <section className="max-w-7xl mx-auto px-4 py-10">
          <div className="clay-card-amber p-8 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 flex justify-center">
              <div className="relative">
                <img
                  src={data.kepala_sekolah.foto || "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80"}
                  alt={data.kepala_sekolah.nama}
                  className="w-48 h-48 md:w-56 md:h-56 rounded-full object-cover border-4 border-white shadow-xl"
                />
                <div className="absolute -bottom-2 bg-orange-500 text-white font-extrabold text-xs px-4 py-1.5 rounded-full shadow-md">
                  Kepala Sekolah
                </div>
              </div>
            </div>

            <div className="md:col-span-8 space-y-4 text-amber-950">
              <span className="text-xs font-black uppercase tracking-wider text-amber-800">Sambutan Kepala Sekolah</span>
              <h2 className="text-2xl md:text-3xl font-extrabold">{data.kepala_sekolah.nama}</h2>
              <p className="text-amber-900/90 leading-relaxed italic text-base md:text-lg">
                "{data.kepala_sekolah.bio || 'Pendidikan adalah kunci pembuka gerak masa depan. Kami berkomitmen menyediakan lingkungan belajar yang hangat, berteknologi, dan mendukung potensi setiap siswa.'}"
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Featured News Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-xs font-black text-orange-600 uppercase tracking-wider">Kabar Terbaru</span>
            <h2 className="text-2xl md:text-3xl font-black text-amber-950">Berita & Kegiatan Sekolah</h2>
          </div>
          <Link to="/berita" className="clay-card px-5 py-2.5 text-xs font-extrabold text-amber-900 flex items-center gap-2">
            Lihat Semua Berita <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data?.latest_berita?.map((berita) => (
            <div key={berita.id} className="clay-card p-4 flex flex-col justify-between group hover:-translate-y-2 transition-transform">
              <div className="space-y-3">
                <div className="relative overflow-hidden rounded-xl h-48">
                  <img
                    src={berita.thumbnail || "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80"}
                    alt={berita.judul}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-extrabold px-3 py-1 rounded-full shadow">
                    {berita.kategori?.nama || 'Berita'}
                  </span>
                </div>
                <p className="text-xs font-bold text-amber-700">{new Date(berita.created_at).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <h3 className="font-extrabold text-lg text-amber-950 line-clamp-2">{berita.judul}</h3>
                <p className="text-sm text-amber-900/80 line-clamp-3">{berita.excerpt}</p>
              </div>
              <div className="pt-4 mt-4 border-t border-amber-100">
                <Link to={`/berita/${berita.slug}`} className="text-orange-600 font-extrabold text-xs flex items-center gap-1 hover:underline">
                  Baca Selengkapnya <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum & Facilities Teaser */}
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="clay-card-mint p-8 space-y-4">
            <div className="w-12 h-12 clay-card-amber flex items-center justify-center text-2xl">📘</div>
            <h3 className="text-2xl font-black text-emerald-950">Kurikulum Merdeka 2024</h3>
            <p className="text-sm text-emerald-900/80 leading-relaxed">
              Dirancang untuk mendorong minat bakat siswa, pembelajaran berbasis proyek, dan penguasaan sains serta literasi digital global.
            </p>
            <Link to="/kurikulum" className="clay-btn-emerald inline-flex items-center gap-2 px-5 py-2.5 text-xs">
              Lihat Mata Pelajaran & Silabus <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="clay-card-sky p-8 space-y-4">
            <div className="w-12 h-12 clay-card-amber flex items-center justify-center text-2xl">🏫</div>
            <h3 className="text-2xl font-black text-sky-950">Fasilitas Modern & Nyaman</h3>
            <p className="text-sm text-sky-900/80 leading-relaxed">
              Dilengkapi Laboratorium Komputer, Lab IPA, Perpustakaan Digital, Lapangan Olahraga Multifungsi, dan Ruang Kelas Ber-AC.
            </p>
            <Link to="/profil" className="clay-btn-orange inline-flex items-center gap-2 px-5 py-2.5 text-xs">
              Jelajahi Fasilitas Sekolah <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
