import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Save, CheckCircle, Phone, MapPin, Globe } from 'lucide-react';

export default function KontakAdmin() {
  const [form, setForm] = useState({
    alamat: '',
    telepon: '',
    email: '',
    website: '',
    maps_embed: ''
  });

  const [settings, setSettings] = useState({
    school_name: '',
    school_tagline: '',
    academic_year: '2024/2025'
  });

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    axios.get('/api/admin/kontak').then((res) => {
      if (res.data.kontak) setForm(res.data.kontak);
      if (res.data.settings) {
        setSettings({
          school_name: res.data.settings.school_name || 'SekolahKu Digital Academy',
          school_tagline: res.data.settings.school_tagline || 'Membentuk Generasi Cerdas & Inovatif',
          academic_year: res.data.settings.academic_year || '2024/2025'
        });
      }
    });
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    Promise.all([
      axios.post('/api/admin/kontak', form),
      axios.post('/api/admin/settings', { settings })
    ]).then(() => {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-black text-amber-950">Pengaturan Kontak & Website Sekolah</h1>
        <p className="text-xs font-bold text-amber-800">Ubah alamat, nomor kontak, peta lokasi, dan identitas utama sekolah.</p>
      </div>

      {saved && (
        <div className="clay-card-mint p-4 text-emerald-900 font-bold text-xs flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          Pengaturan berhasil diperbarui!
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* Identitas Sekolah */}
        <div className="clay-card-warm p-6 space-y-4">
          <h3 className="font-black text-amber-950 text-base border-b border-amber-200 pb-2">Identitas Utama Sekolah</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-bold">
            <div>
              <label className="block mb-1 text-amber-900">Nama Sekolah</label>
              <input
                type="text"
                required
                value={settings.school_name}
                onChange={(e) => setSettings({ ...settings, school_name: e.target.value })}
                className="clay-input w-full text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block mb-1 text-amber-900">Tahun Ajaran Aktif</label>
              <input
                type="text"
                required
                value={settings.academic_year}
                onChange={(e) => setSettings({ ...settings, academic_year: e.target.value })}
                className="clay-input w-full text-sm font-semibold"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block mb-1 text-amber-900">Tagline / Motto Sekolah</label>
              <input
                type="text"
                value={settings.school_tagline}
                onChange={(e) => setSettings({ ...settings, school_tagline: e.target.value })}
                className="clay-input w-full text-sm font-semibold"
              />
            </div>
          </div>
        </div>

        {/* Informasi Kontak & Maps */}
        <div className="clay-card p-6 space-y-4">
          <h3 className="font-black text-amber-950 text-base border-b border-amber-100 pb-2">Kontak & Lokasi Peta</h3>
          <div className="space-y-4 text-xs font-bold">
            <div>
              <label className="block mb-1 text-amber-900">Alamat Lengkap</label>
              <textarea
                rows="2"
                required
                value={form.alamat}
                onChange={(e) => setForm({ ...form, alamat: e.target.value })}
                className="clay-input w-full text-sm font-semibold"
              ></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block mb-1 text-amber-900">Nomor Telepon</label>
                <input
                  type="text"
                  required
                  value={form.telepon}
                  onChange={(e) => setForm({ ...form, telepon: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block mb-1 text-amber-900">Email Resmi</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block mb-1 text-amber-900">Website URL</label>
                <input
                  type="text"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="block mb-1 text-amber-900">Embed Google Maps Iframe HTML</label>
              <textarea
                rows="3"
                value={form.maps_embed}
                onChange={(e) => setForm({ ...form, maps_embed: e.target.value })}
                placeholder="<iframe src='...'></iframe>"
                className="clay-input w-full text-sm font-semibold"
              ></textarea>
            </div>
          </div>
        </div>

        <button type="submit" className="clay-btn-orange px-8 py-3 text-sm flex items-center gap-2">
          <Save className="w-4 h-4" /> Simpan Perubahan Kontak & Website
        </button>
      </form>
    </div>
  );
}
