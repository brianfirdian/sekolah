import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2, Edit3, Users, Shield } from 'lucide-react';

export default function OrganisasiAdmin() {
  const [orgList, setOrgList] = useState([]);
  const [jabatanList, setJabatanList] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    nama: '',
    nip: '',
    jabatan_id: '',
    email: '',
    telepon: '',
    bio: '',
    foto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
    urutan: 1,
    is_active: true
  });

  const fetchOrg = () => {
    setLoading(true);
    axios.get('/api/admin/organisasi')
      .then((res) => {
        setOrgList(res.data.organisasi || []);
        setJabatanList(res.data.jabatan || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchOrg();
  }, []);

  const openCreateModal = () => {
    setEditingId(null);
    setForm({
      nama: '',
      nip: '',
      jabatan_id: jabatanList[0]?.id || '',
      email: '',
      telepon: '',
      bio: '',
      foto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
      urutan: orgList.length + 1,
      is_active: true
    });
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingId(item.id);
    setForm({
      nama: item.nama,
      nip: item.nip || '',
      jabatan_id: item.jabatan_id,
      email: item.email || '',
      telepon: item.telepon || '',
      bio: item.bio || '',
      foto: item.foto || '',
      urutan: item.urutan || 1,
      is_active: item.is_active
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      axios.put(`/api/admin/organisasi/${editingId}`, form).then(() => {
        setModalOpen(false);
        fetchOrg();
      });
    } else {
      axios.post('/api/admin/organisasi', form).then(() => {
        setModalOpen(false);
        fetchOrg();
      });
    }
  };

  const handleDelete = (id) => {
    if (confirm('Hapus anggota organisasi ini?')) {
      axios.delete(`/api/admin/organisasi/${id}`).then(() => fetchOrg());
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-amber-950">Manajemen Organisasi & Jajaran Sekolah</h1>
          <p className="text-xs font-bold text-amber-800">Kelola data pimpinan, guru, dan pengurus sekolah.</p>
        </div>
        <button onClick={openCreateModal} className="clay-btn-orange px-5 py-2.5 text-xs flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> + Anggota Organisasi
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {orgList.map((person) => (
            <div key={person.id} className="clay-card p-5 space-y-3 relative">
              <div className="flex items-center gap-3">
                <img src={person.foto} alt="" className="w-14 h-14 rounded-full object-cover border-2 border-orange-400" />
                <div>
                  <span className="bg-orange-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
                    {person.jabatan?.nama}
                  </span>
                  <h3 className="font-extrabold text-base text-amber-950 mt-1">{person.nama}</h3>
                  {person.nip && <p className="text-[11px] text-amber-800 font-bold">NIP: {person.nip}</p>}
                </div>
              </div>

              <p className="text-xs text-amber-900/80 line-clamp-2">{person.bio || 'Tidak ada keterangan bio.'}</p>

              <div className="pt-3 border-t border-amber-100 flex items-center justify-between text-xs">
                <span className="text-[10px] font-bold text-amber-700">Urutan: #{person.urutan}</span>
                <div className="flex gap-1">
                  <button onClick={() => openEditModal(person)} className="p-1.5 clay-card text-blue-600">
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(person.id)} className="p-1.5 clay-card text-rose-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="clay-card-warm p-6 max-w-lg w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="font-black text-amber-950 text-base">{editingId ? 'Edit Anggota' : 'Tambah Anggota Organisasi'}</h3>
            <form onSubmit={handleSubmit} className="space-y-3 text-xs font-bold">
              <div>
                <label className="block mb-1 text-amber-900">Nama Lengkap & Gelar</label>
                <input
                  type="text"
                  required
                  value={form.nama}
                  onChange={(e) => setForm({ ...form, nama: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-amber-900">Jabatan</label>
                  <select
                    value={form.jabatan_id}
                    onChange={(e) => setForm({ ...form, jabatan_id: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  >
                    {jabatanList.map((j) => (
                      <option key={j.id} value={j.id}>{j.nama}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block mb-1 text-amber-900">NIP (Opsional)</label>
                  <input
                    type="text"
                    value={form.nip}
                    onChange={(e) => setForm({ ...form, nip: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-amber-900">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-amber-900">Foto URL</label>
                  <input
                    type="text"
                    value={form.foto}
                    onChange={(e) => setForm({ ...form, foto: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 text-amber-900">Bio Singkat</label>
                <textarea
                  rows="3"
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                ></textarea>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="clay-card px-4 py-2">Batal</button>
                <button type="submit" className="clay-btn-orange px-5 py-2">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
