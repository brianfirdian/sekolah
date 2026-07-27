import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Calendar, User, ArrowLeft, Share2 } from 'lucide-react';

export default function BeritaDetail() {
  const { slug } = useParams();
  const [berita, setBerita] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios.get(`/api/berita/${slug}`)
      .then((res) => {
        setBerita(res.data.berita);
        setRelated(res.data.related || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFFDF9] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!berita) {
    return (
      <div className="min-h-screen bg-[#FFFDF9] text-amber-950 font-sans">
        <Navbar />
        <div className="max-w-4xl mx-auto p-12 text-center clay-card my-12">
          <h2 className="text-2xl font-bold text-amber-900 mb-4">Berita Tidak Ditemukan</h2>
          <Link to="/berita" className="clay-btn-orange px-6 py-2 text-sm inline-block">Kembali ke Berita</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-amber-950 font-sans">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-10 space-y-8">
        <Link to="/berita" className="inline-flex items-center gap-2 text-xs font-bold text-amber-800 hover:text-orange-600">
          <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar Berita
        </Link>

        <article className="clay-card p-6 md:p-10 space-y-6">
          <div className="space-y-3">
            <span className="bg-orange-500 text-white text-xs font-black px-3 py-1 rounded-full">
              {berita.kategori?.nama}
            </span>
            <h1 className="text-2xl md:text-4xl font-black text-amber-950 leading-tight">
              {berita.judul}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-amber-800/80 pt-2 border-b border-amber-100 pb-4">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-orange-500" />
                {new Date(berita.created_at).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4 text-orange-500" />
                Penulis: {berita.penulis?.nama || 'Admin SekolahKu'}
              </span>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow">
            <img
              src={berita.thumbnail || 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80'}
              alt={berita.judul}
              className="w-full max-h-96 object-cover"
            />
          </div>

          <div className="prose prose-amber max-w-none text-amber-950 font-medium leading-relaxed text-base">
            {berita.konten}
          </div>
        </article>

        {/* Related News */}
        {related.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xl font-black text-amber-950">Berita Terkait</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((rel) => (
                <Link key={rel.id} to={`/berita/${rel.slug}`} className="clay-card p-3 space-y-2 hover:bg-amber-50">
                  <h4 className="font-bold text-sm text-amber-950 line-clamp-2">{rel.judul}</h4>
                  <p className="text-xs text-amber-800">{new Date(rel.created_at).toLocaleDateString('id-ID')}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
