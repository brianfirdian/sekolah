import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, Plus, Trash2, Edit3, Clock } from 'lucide-react';

export default function JadwalAdmin() {
  const [jadwalList, setJadwalList] = useState([]);
  const [kelasList, setKelasList] = useState([]);
  const [mapelList, setMapelList] = useState([]);
  const [guruList, setGuruList] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    kelas_id: '',
    mata_pelajaran_id: '',
    hari: 'SENIN',
    jam_mulai: '07:30',
    jam_selesai: '09:00',
    ruang: 'Ruang R.101',
    guru_id: '',
    tahun_ajaran: '2024/2025',
    semester: 1
  });

  const fetchJadwal = () => {
    setLoading(true);
    axios.get('/api/admin/jadwal')
      .then((res) => {
        setJadwalList(res.data.jadwal || []);
        setKelasList(res.data.kelas || []);
        setMapelList(res.data.mata_pelajaran || []);
        setGuruList(res.data.guru || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchJadwal();
  }, []);

  const openCreateModal = () => {
    setForm({
      kelas_id: kelasList[0]?.id || '',
      mata_pelajaran_id: mapelList[0]?.id || '',
      hari: 'SENIN',
      jam_mulai: '07:30',
      jam_selesai: '09:00',
      ruang: 'Ruang R.101',
      guru_id: guruList[0]?.id || '',
      tahun_ajaran: '2024/2025',
      semester: 1
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('/api/admin/jadwal', form).then(() => {
      setModalOpen(false);
      fetchJadwal();
    });
  };

  const handleDelete = (id) => {
    if (confirm('Hapus jadwal ini?')) {
      axios.delete(`/api/admin/jadwal/${id}`).then(() => fetchJadwal());
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-amber-950">Manajemen Jadwal Pelajaran</h1>
          <p className="text-xs font-bold text-amber-800">Atur alokasi jam, mata pelajaran, guru pengampu, dan ruang kelas.</p>
        </div>
        <button onClick={openCreateModal} className="clay-btn-orange px-5 py-2.5 text-xs flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> + Tambah Jadwal Baru
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {['SENIN', 'SELASA', 'RABU', 'KAMIS', 'JUMAT', 'SABTU'].map((hari) => {
            const listHari = jadwalList.filter((j) => j.hari === hari);
            if (listHari.length === 0) return null;

            return (
              <div key={hari} className="clay-card-warm p-5 space-y-3">
                <h3 className="font-black text-amber-950 text-base flex items-center gap-2 border-b border-amber-200 pb-2">
                  <Calendar className="w-4 h-4 text-orange-500" /> Hari {hari}
                </h3>
                <div className="space-y-2">
                  {listHari.map((item) => (
                    <div key={item.id} className="clay-card p-3 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-black text-white bg-orange-500 px-2 py-0.5 rounded-full">
                          {item.kelas?.nama}
                        </span>
                        <h4 className="font-extrabold text-sm text-amber-950 mt-1">{item.mataPelajaran?.nama}</h4>
                        <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 mt-0.5">
                          <Clock className="w-3.5 h-3.5 text-amber-600" />
                          <span>{item.jam_mulai} - {item.jam_selesai} WIB ({item.ruang})</span>
                        </div>
                        <p className="text-[11px] text-amber-700 font-bold mt-0.5">Guru: {item.guru?.nama || '-'}</p>
                      </div>
                      <button onClick={() => handleDelete(item.id)} className="text-rose-500 hover:text-rose-700 p-1">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="clay-card-warm p-6 max-w-md w-full space-y-4">
            <h3 className="font-black text-amber-950 text-base">Tambah Jadwal Pelajaran</h3>
            <form onSubmit={handleSubmit} className="space-y-3 text-xs font-bold">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-amber-900">Kelas</label>
                  <select
                    value={form.kelas_id}
                    onChange={(e) => setForm({ ...form, kelas_id: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  >
                    {kelasList.map((k) => (
                      <option key={k.id} value={k.id}>{k.nama}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block mb-1 text-amber-900">Hari</label>
                  <select
                    value={form.hari}
                    onChange={(e) => setForm({ ...form, hari: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  >
                    {['SENIN', 'SELASA', 'RABU', 'KAMIS', 'JUMAT', 'SABTU'].map((h) => (
                      <option key={h} value={h}>{h}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block mb-1 text-amber-900">Mata Pelajaran</label>
                <select
                  value={form.mata_pelajaran_id}
                  onChange={(e) => setForm({ ...form, mata_pelajaran_id: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                >
                  {mapelList.map((m) => (
                    <option key={m.id} value={m.id}>{m.nama} (Kelas {m.kelas})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-amber-900">Jam Mulai</label>
                  <input
                    type="time"
                    required
                    value={form.jam_mulai}
                    onChange={(e) => setForm({ ...form, jam_mulai: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-amber-900">Jam Selesai</label>
                  <input
                    type="time"
                    required
                    value={form.jam_selesai}
                    onChange={(e) => setForm({ ...form, jam_selesai: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-amber-900">Guru Pengampu</label>
                  <select
                    value={form.guru_id}
                    onChange={(e) => setForm({ ...form, guru_id: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  >
                    {guruList.map((g) => (
                      <option key={g.id} value={g.id}>{g.nama}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block mb-1 text-amber-900">Ruangan</label>
                  <input
                    type="text"
                    value={form.ruang}
                    onChange={(e) => setForm({ ...form, ruang: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="clay-card px-4 py-2">Batal</button>
                <button type="submit" className="clay-btn-orange px-5 py-2">Simpan Jadwal</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
