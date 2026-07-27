import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { MapPin, Phone, Mail, Clock, Send, Sparkles, CheckCircle } from 'lucide-react';

export default function Kontak() {
  const [kontak, setKontak] = useState(null);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({ nama: '', email: '', telepon: '', pesan: '' });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    axios.get('/api/kontak')
      .then((res) => {
        setKontak(res.data.kontak);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ nama: '', email: '', telepon: '', pesan: '' });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-amber-950 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-10 space-y-10">
        {/* Header Hero */}
        <div className="clay-card-coral p-8 md:p-12 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 clay-card-amber text-amber-900 text-xs font-black uppercase tracking-wider rounded-full">
            <Sparkles className="w-4 h-4 text-rose-600" />
            <span>Hubungi Kami</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-rose-950">Kontak & Lokasi Sekolah</h1>
          <p className="text-rose-900/80 text-sm md:text-base max-w-xl mx-auto font-medium">
            Punya pertanyaan seputar akademik, pendaftaran, atau kunjungan? Hubungi kami langsung!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Info Card */}
          <div className="md:col-span-5 space-y-6">
            <div className="clay-card-warm p-8 space-y-6">
              <h3 className="text-xl font-black text-amber-950 border-b border-amber-200 pb-3">
                Informasi Kontak
              </h3>

              <div className="space-y-4 text-sm font-medium">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 clay-card-amber flex items-center justify-center text-lg shrink-0">📍</div>
                  <div>
                    <h4 className="font-extrabold text-amber-950">Alamat Sekolah</h4>
                    <p className="text-amber-900/80 text-xs mt-0.5">{kontak?.alamat || 'Jl. Pendidikan Utama No. 123, Cilandak, Jakarta Selatan 12430'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 clay-card-amber flex items-center justify-center text-lg shrink-0">📞</div>
                  <div>
                    <h4 className="font-extrabold text-amber-950">Telepon & Fax</h4>
                    <p className="text-amber-900/80 text-xs mt-0.5">{kontak?.telepon || '(021) 750-1234'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 clay-card-amber flex items-center justify-center text-lg shrink-0">✉️</div>
                  <div>
                    <h4 className="font-extrabold text-amber-950">Email Layanan</h4>
                    <p className="text-amber-900/80 text-xs mt-0.5">{kontak?.email || 'info@sekolahku.sch.id'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Jam Operasional */}
            <div className="clay-card-sky p-6 space-y-3">
              <h4 className="font-black text-sky-950 text-base flex items-center gap-2">
                <Clock className="w-4 h-4 text-sky-600" /> Jam Layanan Sekretariat
              </h4>
              <div className="text-xs text-sky-900 font-semibold space-y-1">
                <p>• Senin - Jumat: 07:00 - 15:30 WIB</p>
                <p>• Sabtu: 07:30 - 12:00 WIB</p>
                <p>• Minggu & Hari Libur: Tutup</p>
              </div>
            </div>
          </div>

          {/* Form Kirim Pesan */}
          <div className="md:col-span-7">
            <div className="clay-card p-8 space-y-6">
              <div>
                <h3 className="text-2xl font-black text-amber-950">Kirim Pesan</h3>
                <p className="text-xs text-amber-800 font-bold">Tim kami akan membalas pesan Anda dalam 1x24 jam.</p>
              </div>

              {sent && (
                <div className="clay-card-mint p-4 text-emerald-900 font-bold text-xs flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                  Pesan Anda telah berhasil terkirim. Terima kasih!
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black text-amber-900 mb-1">Nama Lengkap</label>
                    <input
                      type="text"
                      required
                      value={form.nama}
                      onChange={(e) => setForm({ ...form, nama: e.target.value })}
                      placeholder="Masukkan nama Anda"
                      className="clay-input w-full text-sm font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-black text-amber-900 mb-1">Alamat Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="nama@email.com"
                      className="clay-input w-full text-sm font-semibold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black text-amber-900 mb-1">Nomor Telepon / WA</label>
                  <input
                    type="text"
                    value={form.telepon}
                    onChange={(e) => setForm({ ...form, telepon: e.target.value })}
                    placeholder="0812xxxxxxx"
                    className="clay-input w-full text-sm font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-amber-900 mb-1">Isi Pesan</label>
                  <textarea
                    required
                    rows="4"
                    value={form.pesan}
                    onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                    placeholder="Tuliskan pertanyaan atau pesan Anda..."
                    className="clay-input w-full text-sm font-semibold"
                  ></textarea>
                </div>

                <button type="submit" className="clay-btn-orange w-full py-3.5 text-sm flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" /> Kirim Pesan Sekarang
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Embedded Google Maps */}
        <div className="clay-card-warm p-4 space-y-3">
          <h3 className="font-extrabold text-amber-950 text-base flex items-center gap-2">
            <MapPin className="w-5 h-5 text-orange-500" /> Peta Lokasi Sekolah
          </h3>
          <div className="rounded-2xl overflow-hidden shadow-inner h-80">
            {kontak?.maps_embed ? (
              <div dangerouslySetInnerHTML={{ __html: kontak.maps_embed }} />
            ) : (
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.7337774163936!2d106.79373977586884!3d-6.300057093689163!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f1e737220001%3A0x123456789abcdef!2sSekolahKu!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
