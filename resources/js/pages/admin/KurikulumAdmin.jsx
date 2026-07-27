import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2, BookOpen, Layers, X } from 'lucide-react';

export default function KurikulumAdmin() {
  const [kurikulumList, setKurikulumList] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [mapelModalOpen, setMapelModalOpen] = useState(false);
  const [selectedKurId, setSelectedKurId] = useState(null);

  const [kurForm, setKurForm] = useState({
    nama: '',
    jenjang: 'SMA',
    semester: 1,
    tahun_ajaran: '2024/2025',
    deskripsi: '',
    is_active: true
  });

  const [mapelForm, setMapelForm] = useState({
    nama: '',
    kode: '',
    kelas: 10,
    kurikulum_id: ''
  });

  const fetchKurikulum = () => {
    setLoading(true);
    axios.get('/api/admin/kurikulum')
      .then((res) => {
        setKurikulumList(res.data.kurikulum || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchKurikulum();
  }, []);

  const handleKurSubmit = (e) => {
    e.preventDefault();
    axios.post('/api/admin/kurikulum', kurForm).then(() => {
      setModalOpen(false);
      fetchKurikulum();
    });
  };

  const handleMapelSubmit = (e) => {
    e.preventDefault();
    axios.post('/api/admin/mata-pelajaran', mapelForm).then(() => {
      setMapelModalOpen(false);
      fetchKurikulum();
    });
  };

  const handleDeleteKur = (id) => {
    if (confirm('Hapus kurikulum ini? Semua mata pelajaran terkait akan terhapus.')) {
      axios.delete(`/api/admin/kurikulum/${id}`).then(() => fetchKurikulum());
    }
  };

  const handleDeleteMapel = (id) => {
    if (confirm('Hapus mata pelajaran ini?')) {
      axios.delete(`/api/admin/mata-pelajaran/${id}`).then(() => fetchKurikulum());
    }
  };

  const openAddMapel = (kurId) => {
    setSelectedKurId(kurId);
    setMapelForm({
      nama: '',
      kode: '',
      kelas: 10,
      kurikulum_id: kurId
    });
    setMapelModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-amber-950">Manajemen Kurikulum & Mata Pelajaran</h1>
          <p className="text-xs font-bold text-amber-800">Kelola daftar kurikulum, jenjang semester, dan mata pelajaran sekolah.</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="clay-btn-orange px-5 py-2.5 text-xs flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> + Kurikulum Baru
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
        </div>
      ) : (
        <div className="space-y-6">
          {kurikulumList.map((kur) => (
            <div key={kur.id} className="clay-card-warm p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-amber-200 pb-3">
                <div>
                  <span className="bg-orange-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full">
                    {kur.jenjang} - Sem {kur.semester}
                  </span>
                  <h3 className="text-xl font-black text-amber-950 mt-1">{kur.nama}</h3>
                  <p className="text-xs font-bold text-amber-800">Tahun Ajaran: {kur.tahun_ajaran}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => openAddMapel(kur.id)} className="clay-btn-emerald px-3 py-1.5 text-xs">
                    + Mapel
                  </button>
                  <button onClick={() => handleDeleteKur(kur.id)} className="clay-card p-2 text-rose-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Mapel Items */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {kur.mata_pelajaran?.map((m) => (
                  <div key={m.id} className="clay-card p-3 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-black text-orange-600 block">[{m.kode}]</span>
                      <h4 className="font-extrabold text-sm text-amber-950">{m.nama}</h4>
                      <p className="text-[10px] font-bold text-amber-700">Kelas {m.kelas}</p>
                    </div>
                    <button onClick={() => handleDeleteMapel(m.id)} className="text-rose-500 hover:text-rose-700 p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Kurikulum */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="clay-card-warm p-6 max-w-md w-full space-y-4">
            <h3 className="font-black text-amber-950 text-base">Tambah Kurikulum Baru</h3>
            <form onSubmit={handleKurSubmit} className="space-y-3 text-xs font-bold">
              <div>
                <label className="block mb-1 text-amber-900">Nama Kurikulum</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Kurikulum Merdeka 2024"
                  value={kurForm.nama}
                  onChange={(e) => setKurForm({ ...kurForm, nama: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-amber-900">Jenjang</label>
                  <input
                    type="text"
                    required
                    value={kurForm.jenjang}
                    onChange={(e) => setKurForm({ ...kurForm, jenjang: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-amber-900">Semester</label>
                  <input
                    type="number"
                    required
                    value={kurForm.semester}
                    onChange={(e) => setKurForm({ ...kurForm, semester: parseInt(e.target.value) })}
                    className="clay-input w-full text-sm font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 text-amber-900">Tahun Ajaran</label>
                <input
                  type="text"
                  required
                  value={kurForm.tahun_ajaran}
                  onChange={(e) => setKurForm({ ...kurForm, tahun_ajaran: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="clay-card px-4 py-2">Batal</button>
                <button type="submit" className="clay-btn-orange px-5 py-2">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Mapel */}
      {mapelModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="clay-card-warm p-6 max-w-md w-full space-y-4">
            <h3 className="font-black text-amber-950 text-base">Tambah Mata Pelajaran</h3>
            <form onSubmit={handleMapelSubmit} className="space-y-3 text-xs font-bold">
              <div>
                <label className="block mb-1 text-amber-900">Nama Mata Pelajaran</label>
                <input
                  type="text"
                  required
                  placeholder="Matematika Lanjut"
                  value={mapelForm.nama}
                  onChange={(e) => setMapelForm({ ...mapelForm, nama: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-amber-900">Kode Mapel</label>
                  <input
                    type="text"
                    required
                    placeholder="MTK-10"
                    value={mapelForm.kode}
                    onChange={(e) => setMapelForm({ ...mapelForm, kode: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-amber-900">Tingkat Kelas</label>
                  <input
                    type="number"
                    required
                    value={mapelForm.kelas}
                    onChange={(e) => setMapelForm({ ...mapelForm, kelas: parseInt(e.target.value) })}
                    className="clay-input w-full text-sm font-semibold"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setMapelModalOpen(false)} className="clay-card px-4 py-2">Batal</button>
                <button type="submit" className="clay-btn-orange px-5 py-2">Simpan Mapel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
