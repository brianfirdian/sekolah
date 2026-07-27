import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-16 bg-gradient-to-b from-[#FFF9F2] to-[#FFF3E4] border-t-4 border-amber-200 py-12 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Col 1: Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 clay-btn-orange flex items-center justify-center text-lg">🎓</div>
            <span className="text-xl font-black text-amber-900">SekolahKu</span>
          </div>
          <p className="text-sm text-amber-800/80 leading-relaxed">
            Mewujudkan pendidikan unggul dengan karakter islami, kecerdasan digital, dan semangat inovasi.
          </p>
          <div className="flex gap-3 text-xl">
            <span className="clay-card p-2 text-rose-500 cursor-pointer hover:scale-110 transition-transform">📸</span>
            <span className="clay-card p-2 text-blue-500 cursor-pointer hover:scale-110 transition-transform">📘</span>
            <span className="clay-card p-2 text-red-500 cursor-pointer hover:scale-110 transition-transform">▶️</span>
          </div>
        </div>

        {/* Col 2: Navigation */}
        <div>
          <h4 className="text-md font-extrabold text-amber-900 mb-4 uppercase tracking-wider">Navigasi</h4>
          <ul className="space-y-2 text-sm text-amber-800 font-semibold">
            <li><Link to="/" className="hover:text-orange-600">Beranda</Link></li>
            <li><Link to="/profil" className="hover:text-orange-600">Profil & Visi Misi</Link></li>
            <li><Link to="/berita" className="hover:text-orange-600">Berita & Kegiatan</Link></li>
            <li><Link to="/kurikulum" className="hover:text-orange-600">Kurikulum Sekolah</Link></li>
            <li><Link to="/organisasi" className="hover:text-orange-600">Struktur Organisasi</Link></li>
            <li><Link to="/kontak" className="hover:text-orange-600">Kontak & Lokasi</Link></li>
          </ul>
        </div>

        {/* Col 3: Operational */}
        <div>
          <h4 className="text-md font-extrabold text-amber-900 mb-4 uppercase tracking-wider">Jam Operasional</h4>
          <div className="space-y-2 text-sm text-amber-800">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-orange-500" />
              <span>Senin - Jumat: 07:00 - 15:30 WIB</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-500" />
              <span>Sabtu: 07:30 - 12:00 (Eskul)</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-rose-500" />
              <span>Minggu & Libur: Tutup</span>
            </div>
          </div>
        </div>

        {/* Col 4: Contact */}
        <div>
          <h4 className="text-md font-extrabold text-amber-900 mb-4 uppercase tracking-wider">Kontak Sekolah</h4>
          <div className="space-y-3 text-sm text-amber-800 font-medium">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-1" />
              <span>Jl. Pendidikan Utama No. 123, Cilandak, Jakarta Selatan</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-orange-500 shrink-0" />
              <span>(021) 750-1234</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-orange-500 shrink-0" />
              <span>info@sekolahku.sch.id</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-amber-200/80 text-center text-xs font-bold text-amber-800/70 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} SekolahKu Digital Academy. All Rights Reserved.</p>
        <p className="flex items-center gap-1">
          Dibuat dengan <Heart className="w-4 h-4 text-rose-500 fill-rose-500 inline" /> untuk Pendidikan Indonesia
        </p>
      </div>
    </footer>
  );
}
