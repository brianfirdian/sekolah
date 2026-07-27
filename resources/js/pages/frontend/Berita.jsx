import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Search, Tag, Calendar, ArrowRight } from 'lucide-react';

export default function Berita() {
  const [berita, setBerita] = useState([]);
  const [kategori, setKategori] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedKat, setSelectedKat] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchBerita = () => {
    setLoading(true);
    axios.get('/api/berita', {
      params: { search, kategori: selectedKat }
    })
    .then((res) => {
      setBerita(res.data.berita.data || []);
      setKategori(res.data.kategori || []);
      setLoading(false);
    })
    .catch((err) => {
      console.error(err);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchBerita();
  }, [selectedKat]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchBerita();
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-amber-950 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-10 space-y-8">
        {/* Title */}
        <div className="clay-card-warm p-8 text-center space-y-3">
          <span className="text-xs font-black text-orange-600 uppercase tracking-wider">Kabar & Informasi</span>
          <h1 className="text-3xl md:text-5xl font-black text-amber-950">Berita SekolahKu</h1>
          <p className="text-amber-900/80 text-sm md:text-base max-w-xl mx-auto">
            Ikuti berbagai update kegiatan, pengumuman resmi, dan raihan prestasi terbaru dari SekolahKu.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="clay-card p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <form onSubmit={handleSearchSubmit} className="md:col-span-8 flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari berita atau pengumuman..."
                className="clay-input w-full pl-10 text-sm font-semibold"
              />
              <Search className="w-4 h-4 text-amber-600 absolute left-3.5 top-3.5" />
            </div>
            <button type="submit" className="clay-btn-orange px-6 text-sm font-bold">
              Cari
            </button>
          </form>

          {/* Kategori Tabs */}
          <div className="md:col-span-4 flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            <button
              onClick={() => setSelectedKat('')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                selectedKat === '' ? 'clay-btn-orange text-white' : 'clay-card text-amber-900'
              }`}
            >
              Semua
            </button>
            {kategori.map((kat) => (
              <button
                key={kat.id}
                onClick={() => setSelectedKat(kat.slug)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                  selectedKat === kat.slug ? 'clay-btn-orange text-white' : 'clay-card text-amber-900'
                }`}
              >
                {kat.nama}
              </button>
            ))}
          </div>
        </div>

        {/* Berita Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
            <p className="font-bold text-amber-900">Memuat Berita...</p>
          </div>
        ) : berita.length === 0 ? (
          <div className="clay-card p-12 text-center text-amber-800 font-bold">
            Tidak ada berita yang ditemukan.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {berita.map((item) => (
              <div key={item.id} className="clay-card p-4 flex flex-col justify-between hover:-translate-y-1 transition-transform">
                <div className="space-y-3">
                  <div className="relative overflow-hidden rounded-xl h-48">
                    <img
                      src={item.thumbnail || 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80'}
                      alt={item.judul}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-black px-3 py-1 rounded-full shadow">
                      {item.kategori?.nama}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-700">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{new Date(item.created_at).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <h3 className="font-extrabold text-lg text-amber-950 line-clamp-2">{item.judul}</h3>
                  <p className="text-xs text-amber-900/80 line-clamp-3">{item.excerpt}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-amber-100">
                  <Link to={`/berita/${item.slug}`} className="text-orange-600 font-extrabold text-xs flex items-center gap-1 hover:underline">
                    Baca Selengkapnya <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
