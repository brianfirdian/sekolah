import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { CalendarCheck, Save, CheckCircle, Search, Users } from 'lucide-react';

export default function PresensiAdmin() {
  const [kelasList, setKelasList] = useState([]);
  const [selectedKelas, setSelectedKelas] = useState('');
  const [tanggal, setTanggal] = useState(new Date().toISOString().split('T')[0]);
  const [siswaList, setSiswaList] = useState([]);
  const [presensiMap, setPresensiMap] = useState({});
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    axios.get('/api/admin/presensi').then((res) => {
      setKelasList(res.data.kelas || []);
      if (res.data.kelas && res.data.kelas.length > 0) {
        setSelectedKelas(res.data.kelas[0].id);
      }
    });
  }, []);

  useEffect(() => {
    if (!selectedKelas) return;
    setLoading(true);
    axios.get(`/api/admin/presensi/kelas/${selectedKelas}`).then((res) => {
      const siswa = res.data.siswa || [];
      setSiswaList(siswa);

      const initial = {};
      siswa.forEach((s) => {
        initial[s.id] = { status: 'HADIR', keterangan: '' };
      });
      setPresensiMap(initial);
      setLoading(false);
    });
  }, [selectedKelas]);

  const handleStatusChange = (siswaId, status) => {
    setPresensiMap((prev) => ({
      ...prev,
      [siswaId]: { ...prev[siswaId], status }
    }));
  };

  const handleKeteranganChange = (siswaId, keterangan) => {
    setPresensiMap((prev) => ({
      ...prev,
      [siswaId]: { ...prev[siswaId], keterangan }
    }));
  };

  const handleSaveBulk = (e) => {
    e.preventDefault();
    const payload = {
      tanggal,
      presensi_data: Object.keys(presensiMap).map((siswaId) => ({
        siswa_id: siswaId,
        status: presensiMap[siswaId].status,
        keterangan: presensiMap[siswaId].keterangan
      }))
    };

    axios.post('/api/admin/presensi/bulk', payload).then(() => {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-amber-950">Presensi & Kehadiran Siswa</h1>
        <p className="text-xs font-bold text-amber-800">Input presensi massal harian per kelas (Admin Backend).</p>
      </div>

      {/* Filter Bar */}
      <div className="clay-card p-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        <div>
          <label className="block text-xs font-black text-amber-900 mb-1">Pilih Kelas</label>
          <select
            value={selectedKelas}
            onChange={(e) => setSelectedKelas(e.target.value)}
            className="clay-input w-full text-sm font-semibold"
          >
            {kelasList.map((k) => (
              <option key={k.id} value={k.id}>{k.nama} ({k.jurusan})</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-black text-amber-900 mb-1">Tanggal Presensi</label>
          <input
            type="date"
            value={tanggal}
            onChange={(e) => setTanggal(e.target.value)}
            className="clay-input w-full text-sm font-semibold"
          />
        </div>

        <div className="flex items-end h-full pt-4">
          <button onClick={handleSaveBulk} className="clay-btn-emerald w-full py-2.5 text-xs flex items-center justify-center gap-2">
            <Save className="w-4 h-4" /> Simpan Presensi Massal
          </button>
        </div>
      </div>

      {saved && (
        <div className="clay-card-mint p-4 text-emerald-900 font-bold text-xs flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          Data presensi siswa berhasil disimpan ke database PostgreSQL!
        </div>
      )}

      {/* Table Presensi Massal */}
      {loading ? (
        <div className="text-center py-12">
          <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      ) : siswaList.length === 0 ? (
        <div className="clay-card p-8 text-center text-amber-900 font-bold text-sm">
          Belum ada siswa di kelas ini.
        </div>
      ) : (
        <div className="clay-card p-4 space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-medium">
              <thead className="bg-amber-100/70 text-amber-900 font-black uppercase tracking-wider">
                <tr>
                  <th className="p-3">NIS / NISN</th>
                  <th className="p-3">Nama Siswa</th>
                  <th className="p-3">Status Kehadiran</th>
                  <th className="p-3">Catatan / Keterangan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-amber-100">
                {siswaList.map((s) => {
                  const currentPresensi = presensiMap[s.id] || { status: 'HADIR', keterangan: '' };
                  return (
                    <tr key={s.id} className="hover:bg-amber-50/50 transition-colors">
                      <td className="p-3 font-bold text-amber-800">{s.nis}</td>
                      <td className="p-3 font-extrabold text-sm text-amber-950">{s.nama}</td>
                      <td className="p-3">
                        <div className="flex gap-1.5">
                          {['HADIR', 'IZIN', 'SAKIT', 'ALPHA'].map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => handleStatusChange(s.id, st)}
                              className={`px-3 py-1 rounded-xl text-[10px] font-black transition-all ${
                                currentPresensi.status === st
                                  ? st === 'HADIR' ? 'bg-emerald-500 text-white shadow'
                                    : st === 'IZIN' ? 'bg-amber-500 text-white shadow'
                                    : st === 'SAKIT' ? 'bg-sky-500 text-white shadow'
                                    : 'bg-rose-500 text-white shadow'
                                  : 'clay-card text-amber-900 opacity-60'
                              }`}
                            >
                              {st}
                            </button>
                          ))}
                        </div>
                      </td>
                      <td className="p-3">
                        <input
                          type="text"
                          placeholder="Opsional..."
                          value={currentPresensi.keterangan || ''}
                          onChange={(e) => handleKeteranganChange(s.id, e.target.value)}
                          className="clay-input w-full text-xs font-semibold py-1 px-2"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
