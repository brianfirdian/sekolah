import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Users, Mail, Phone, Award, Sparkles } from 'lucide-react';

export default function Organisasi() {
  const [grouped, setGrouped] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('semua');

  useEffect(() => {
    axios.get('/api/organisasi')
      .then((res) => {
        setGrouped(res.data.organisasi || {});
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const getList = () => {
    if (!grouped) return [];
    if (activeTab === 'kepala') return grouped.kepala_sekolah || [];
    if (activeTab === 'pengurus') return grouped.pengurus || [];
    if (activeTab === 'guru') return grouped.guru || [];
    return grouped.semua || [];
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-amber-950 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-10 space-y-10">
        {/* Header Hero */}
        <div className="clay-card-warm p-8 md:p-12 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 clay-card-amber text-amber-900 text-xs font-black uppercase tracking-wider rounded-full">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>Struktur Sekolah</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-amber-950">Jajaran & Pengurus Sekolah</h1>
          <p className="text-amber-900/80 text-sm md:text-base max-w-xl mx-auto font-medium">
            Mengenal tim pimpinan, tenaga pendidik, dan staf profesional pelayan pendidikan di SekolahKu.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center gap-2 overflow-x-auto pb-2">
          {[
            { id: 'semua', label: 'Semua Anggota' },
            { id: 'kepala', label: 'Kepala Sekolah & Pimpinan' },
            { id: 'pengurus', label: 'Pengurus & Staf' },
            { id: 'guru', label: 'Guru Mata Pelajaran' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-extrabold transition-all ${
                activeTab === tab.id
                  ? 'clay-btn-orange text-white shadow-md'
                  : 'clay-card text-amber-900 hover:bg-amber-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
            <p className="font-bold text-amber-900">Memuat Data Organisasi...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {getList().map((person) => (
              <div key={person.id} className="clay-card p-6 flex flex-col items-center text-center space-y-4 hover:-translate-y-1.5 transition-transform">
                <div className="relative">
                  <img
                    src={person.foto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80'}
                    alt={person.nama}
                    className="w-32 h-32 rounded-full object-cover border-4 border-amber-200 shadow-md"
                  />
                  <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-[10px] font-black px-3 py-1 rounded-full whitespace-nowrap shadow">
                    {person.jabatan?.nama || 'Pengurus'}
                  </span>
                </div>

                <div className="space-y-1 pt-2">
                  <h3 className="font-extrabold text-base text-amber-950">{person.nama}</h3>
                  {person.nip && <p className="text-xs text-amber-800 font-bold">NIP: {person.nip}</p>}
                </div>

                <p className="text-xs text-amber-900/80 line-clamp-3 leading-relaxed font-medium">
                  {person.bio || 'Tenaga pendidik berdedikasi dan berpengalaman dalam membentuk siswa berprestasi.'}
                </p>

                <div className="pt-2 w-full border-t border-amber-100 flex justify-center gap-4 text-xs font-bold text-amber-800">
                  {person.email && (
                    <a href={`mailto:${person.email}`} className="flex items-center gap-1 hover:text-orange-600">
                      <Mail className="w-3.5 h-3.5 text-orange-500" /> Email
                    </a>
                  )}
                  {person.telepon && (
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-orange-500" /> {person.telepon}
                    </span>
                  )}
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
