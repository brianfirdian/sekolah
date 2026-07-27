import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Award, Plus, Trash2, Edit3, X } from 'lucide-react';

export default function NilaiAdmin() {
  const [nilaiList, setNilaiList] = useState([]);
  const [kelasList, setKelasList] = useState([]);
  const [mapelList, setMapelList] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedKelas, setSelectedKelas] = useState('');
  const [siswaList, setSiswaList] = useState([]);

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    siswa_id: '',
    mata_pelajaran_id: '',
    semester: 1,
    tahun_ajaran: '2024/2025',
    nilai: 85,
    jenis: 'HARIAN',
    catatan: ''
  });

  const fetchNilai = () => {
    setLoading(true);
    axios.get('/api/admin/nilai')
      .then((res) => {
        setNilaiList(res.data.nilai.data || []);
        setKelasList(res.data.kelas || []);
        setMapelList(res.data.mata_pelajaran || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchNilai();
  }, []);

  const openCreateModal = () => {
    if (kelasList.length > 0) {
      setSelectedKelas(kelasList[0].id);
      fetchSiswaByKelas(kelasList[0].id);
    }
    setForm({
      siswa_id: '',
      mata_pelajaran_id: mapelList[0]?.id || '',
      semester: 1,
      tahun_ajaran: '2024/2025',
      nilai: 85,
      jenis: 'HARIAN',
      catatan: ''
    });
    setModalOpen(true);
  };

  const fetchSiswaByKelas = (kelasId) => {
    axios.get(`/api/admin/presensi/kelas/${kelasId}`).then((res) => {
      setSiswaList(res.data.siswa || []);
      if (res.data.siswa?.length > 0) {
        setForm((prev) => ({ ...prev, siswa_id: res.data.siswa[0].id }));
      }
    });
  };

  const handleKelasChange = (e) => {
    const kId = e.target.value;
    setSelectedKelas(kId);
    fetchSiswaByKelas(kId);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('/api/admin/nilai', form).then(() => {
      setModalOpen(false);
      fetchNilai();
    });
  };

  const handleDelete = (id) => {
    if (confirm('Hapus data nilai ini?')) {
      axios.delete(`/api/admin/nilai/${id}`).then(() => fetchNilai());
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-amber-950">Manajemen Nilai Siswa</h1>
          <p className="text-xs font-bold text-amber-800">Input dan kelola nilai harian, UTS, UAS, dan sikap (Admin Backend).</p>
        </div>
        <button onClick={openCreateModal} className="clay-btn-orange px-5 py-2.5 text-xs flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> + Input Nilai Baru
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      ) : (
        <div className="clay-card p-4 space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-medium">
              <thead className="bg-amber-100/70 text-amber-900 font-black uppercase tracking-wider">
                <tr>
                  <th className="p-3">Siswa</th>
                  <th className="p-3">Mata Pelajaran</th>
                  <th className="p-3">Jenis Nilai</th>
                  <th className="p-3">Nilai (0-100)</th>
                  <th className="p-3">Catatan</th>
                  <th className="p-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-amber-100">
                {nilaiList.map((item) => (
                  <tr key={item.id} className="hover:bg-amber-50/50 transition-colors">
                    <td className="p-3">
                      <span className="font-extrabold text-sm text-amber-950 block">{item.siswa?.nama}</span>
                      <span className="text-[10px] text-amber-700 font-bold">Kelas: {item.siswa?.kelas?.nama}</span>
                    </td>
                    <td className="p-3 font-bold text-amber-900">{item.mata_pelajaran?.nama}</td>
                    <td className="p-3">
                      <span className="bg-sky-100 text-sky-800 text-[10px] font-black px-2.5 py-1 rounded-full">
                        {item.jenis}
                      </span>
                    </td>
                    <td className="p-3 font-black text-sm text-orange-600">{item.nilai}</td>
                    <td className="p-3 text-amber-800 text-xs">{item.catatan || '-'}</td>
                    <td className="p-3 text-right">
                      <button onClick={() => handleDelete(item.id)} className="p-1.5 clay-card text-rose-600">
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

      {/* Modal Input Nilai */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="clay-card-warm p-6 max-w-md w-full space-y-4">
            <h3 className="font-black text-amber-950 text-base">Input Nilai Siswa</h3>
            <form onSubmit={handleSubmit} className="space-y-3 text-xs font-bold">
              <div>
                <label className="block mb-1 text-amber-900">Filter Kelas</label>
                <select value={selectedKelas} onChange={handleKelasChange} className="clay-input w-full text-sm font-semibold">
                  {kelasList.map((k) => (
                    <option key={k.id} value={k.id}>{k.nama}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-1 text-amber-900">Pilih Siswa</label>
                <select
                  value={form.siswa_id}
                  onChange={(e) => setForm({ ...form, siswa_id: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                >
                  {siswaList.map((s) => (
                    <option key={s.id} value={s.id}>{s.nama} ({s.nis})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-amber-900">Mata Pelajaran</label>
                  <select
                    value={form.mata_pelajaran_id}
                    onChange={(e) => setForm({ ...form, mata_pelajaran_id: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  >
                    {mapelList.map((m) => (
                      <option key={m.id} value={m.id}>{m.nama}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block mb-1 text-amber-900">Jenis Evaluasi</label>
                  <select
                    value={form.jenis}
                    onChange={(e) => setForm({ ...form, jenis: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  >
                    <option value="HARIAN">HARIAN</option>
                    <option value="UTS">UTS</option>
                    <option value="UAS">UAS</option>
                    <option value="TUGAS">TUGAS</option>
                    <option value="PRAKTIK">PRAKTIK</option>
                    <option value="SIKAP">SIKAP</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block mb-1 text-amber-900">Nilai Angka (0-100)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="100"
                  required
                  value={form.nilai}
                  onChange={(e) => setForm({ ...form, nilai: parseFloat(e.target.value) })}
                  className="clay-input w-full text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block mb-1 text-amber-900">Catatan Guru (Opsional)</label>
                <input
                  type="text"
                  placeholder="Sangat baik..."
                  value={form.catatan}
                  onChange={(e) => setForm({ ...form, catatan: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="clay-card px-4 py-2">Batal</button>
                <button type="submit" className="clay-btn-orange px-5 py-2">Simpan Nilai</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
