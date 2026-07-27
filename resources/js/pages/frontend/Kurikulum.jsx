import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { BookOpen, CheckCircle, Sparkles, Layers, FileText } from 'lucide-react';

export default function Kurikulum() {
  const [kurikulumList, setKurikulumList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/kurikulum')
      .then((res) => {
        setKurikulumList(res.data.kurikulum || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-amber-950 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-10 space-y-10">
        {/* Header Hero */}
        <div className="clay-card-mint p-8 md:p-12 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 clay-card-amber text-amber-900 text-xs font-black uppercase tracking-wider rounded-full">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Akademik & Struktur Belajar</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-emerald-950">Kurikulum & Pembelajaran</h1>
          <p className="text-emerald-900/80 text-sm md:text-base max-w-2xl mx-auto font-medium">
            Struktur kurikulum berbasis kompetensi abad 21 yang fleksibel, berorientasi proyek, dan berstandar nasional.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
            <p className="font-bold text-amber-900">Memuat Kurikulum...</p>
          </div>
        ) : (
          <div className="space-y-8">
            {kurikulumList.map((kur) => (
              <div key={kur.id} className="clay-card-warm p-6 md:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-amber-200 pb-4">
                  <div>
                    <span className="bg-orange-500 text-white text-xs font-black px-3 py-1 rounded-full">
                      Jenjang {kur.jenjang} - Semester {kur.semester}
                    </span>
                    <h2 className="text-2xl font-black text-amber-950 mt-2">{kur.nama}</h2>
                    <p className="text-xs font-extrabold text-amber-800">Tahun Ajaran: {kur.tahun_ajaran}</p>
                  </div>
                  <div className="clay-badge bg-emerald-100 text-emerald-800 border border-emerald-300">
                    STATUS: AKTIF
                  </div>
                </div>

                <p className="text-sm text-amber-900/80 leading-relaxed font-medium">{kur.deskripsi}</p>

                {/* Mata Pelajaran */}
                <div className="space-y-4">
                  <h3 className="text-lg font-black text-amber-900 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-orange-500" />
                    Daftar Mata Pelajaran
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {kur.mata_pelajaran?.map((mapel) => (
                      <div key={mapel.id} className="clay-card p-4 flex items-center gap-3">
                        <div className="w-10 h-10 clay-card-amber flex items-center justify-center font-bold text-amber-900 text-sm">
                          {mapel.kode}
                        </div>
                        <div>
                          <h4 className="font-extrabold text-sm text-amber-950">{mapel.nama}</h4>
                          <p className="text-xs text-amber-700 font-semibold">Kelas {mapel.kelas}</p>
                        </div>
                      </div>
                    ))}
                  </div>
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
