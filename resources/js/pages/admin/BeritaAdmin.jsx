import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit3, Trash2, CheckCircle, Newspaper, Tag, X } from 'lucide-react';

export default function BeritaAdmin() {
  const [beritaList, setBeritaList] = useState([]);
  const [kategoriList, setKategoriList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    judul: '',
    konten: '',
    kategori_id: '',
    excerpt: '',
    thumbnail: '',
    is_published: true
  });

  const [katModalOpen, setKatModalOpen] = useState(false);
  const [newKatNama, setNewKatNama] = useState('');

  const fetchBerita = () => {
    setLoading(true);
    axios.get('/api/admin/berita')
      .then((res) => {
        setBeritaList(res.data.berita.data || []);
        setKategoriList(res.data.kategori || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchBerita();
  }, []);

  const openCreateModal = () => {
    setEditingId(null);
    setForm({
      judul: '',
      konten: '',
      kategori_id: kategoriList[0]?.id || '',
      excerpt: '',
      thumbnail: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80',
      is_published: true
    });
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingId(item.id);
    setForm({
      judul: item.judul,
      konten: item.konten,
      kategori_id: item.kategori_id,
      excerpt: item.excerpt || '',
      thumbnail: item.thumbnail || '',
      is_published: item.is_published
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      axios.put(`/api/admin/berita/${editingId}`, form)
        .then(() => {
          setModalOpen(false);
          fetchBerita();
        });
    } else {
      axios.post('/api/admin/berita', form)
        .then(() => {
          setModalOpen(false);
          fetchBerita();
        });
    }
  };

  const handleDelete = (id) => {
    if (confirm('Apakah Anda yakin ingin menghapus berita ini?')) {
      axios.delete(`/api/admin/berita/${id}`).then(() => fetchBerita());
    }
  };

  const handleAddKategori = (e) => {
    e.preventDefault();
    if (!newKatNama) return;
    axios.post('/api/admin/kategori-berita', { nama: newKatNama })
      .then(() => {
        setNewKatNama('');
        setKatModalOpen(false);
        fetchBerita();
      });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-amber-950">Manajemen Berita Sekolah</h1>
          <p className="text-xs font-bold text-amber-800">Kelola postingan berita, pengumuman, dan kategori berita sekolah.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setKatModalOpen(true)} className="clay-card px-4 py-2 text-xs font-extrabold text-amber-900 flex items-center gap-1.5">
            <Tag className="w-4 h-4" /> + Kategori Baru
          </button>
          <button onClick={openCreateModal} className="clay-btn-orange px-5 py-2.5 text-xs flex items-center gap-1.5">
            <Plus className="w-4 h-4" /> Buat Berita Baru
          </button>
        </div>
      </div>

      {/* Table / Cards */}
      {loading ? (
        <div className="text-center py-12">
          <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
          <p className="font-bold text-amber-900 text-sm">Memuat data berita...</p>
        </div>
      ) : (
        <div className="clay-card p-4 space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-medium">
              <thead className="bg-amber-100/70 text-amber-900 font-black uppercase tracking-wider">
                <tr>
                  <th className="p-3">Berita</th>
                  <th className="p-3">Kategori</th>
                  <th className="p-3">Penulis</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-amber-100">
                {beritaList.map((item) => (
                  <tr key={item.id} className="hover:bg-amber-50/50 transition-colors">
                    <td className="p-3 flex items-center gap-3">
                      <img src={item.thumbnail} alt="" className="w-12 h-12 rounded-xl object-cover" />
                      <div>
                        <span className="font-extrabold text-sm text-amber-950 block">{item.judul}</span>
                        <span className="text-[11px] text-amber-700">{new Date(item.created_at).toLocaleDateString('id-ID')}</span>
                      </div>
                    </td>
                    <td className="p-3 font-bold text-amber-800">{item.kategori?.nama || '-'}</td>
                    <td className="p-3 font-semibold">{item.penulis?.nama || 'Admin'}</td>
                    <td className="p-3">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-black ${
                        item.is_published ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {item.is_published ? 'PUBLISHED' : 'DRAFT'}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-1">
                      <button onClick={() => openEditModal(item)} className="p-1.5 clay-card text-blue-600 hover:bg-blue-100 rounded-lg">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(item.id)} className="p-1.5 clay-card text-rose-600 hover:bg-rose-100 rounded-lg">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal Berita */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="clay-card-warm p-6 max-w-2xl w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-amber-200 pb-3">
              <h3 className="font-black text-amber-950 text-lg">{editingId ? 'Edit Berita' : 'Tambah Berita Baru'}</h3>
              <button onClick={() => setModalOpen(false)} className="p-1 text-amber-800"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-bold">
              <div>
                <label className="block mb-1 text-amber-900">Judul Berita</label>
                <input
                  type="text"
                  required
                  value={form.judul}
                  onChange={(e) => setForm({ ...form, judul: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1 text-amber-900">Kategori</label>
                  <select
                    value={form.kategori_id}
                    onChange={(e) => setForm({ ...form, kategori_id: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  >
                    {kategoriList.map((k) => (
                      <option key={k.id} value={k.id}>{k.nama}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block mb-1 text-amber-900">Thumbnail URL</label>
                  <input
                    type="text"
                    value={form.thumbnail}
                    onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 text-amber-900">Isi Konten Berita</label>
                <textarea
                  rows="6"
                  required
                  value={form.konten}
                  onChange={(e) => setForm({ ...form, konten: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                ></textarea>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="pub"
                  checked={form.is_published}
                  onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
                  className="w-4 h-4 accent-orange-500"
                />
                <label htmlFor="pub" className="text-amber-900">Publikasikan Berita Ini Langsung</label>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-amber-200">
                <button type="button" onClick={() => setModalOpen(false)} className="clay-card px-4 py-2 text-amber-800">Batal</button>
                <button type="submit" className="clay-btn-orange px-6 py-2">Simpan Berita</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Kategori */}
      {katModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="clay-card-warm p-6 max-w-md w-full space-y-4">
            <h3 className="font-black text-amber-950 text-base">Tambah Kategori Berita</h3>
            <form onSubmit={handleAddKategori} className="space-y-4">
              <input
                type="text"
                required
                placeholder="Nama Kategori..."
                value={newKatNama}
                onChange={(e) => setNewKatNama(e.target.value)}
                className="clay-input w-full text-sm font-semibold"
              />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setKatModalOpen(false)} className="clay-card px-4 py-2 text-xs">Batal</button>
                <button type="submit" className="clay-btn-orange px-5 py-2 text-xs">Tambah</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
