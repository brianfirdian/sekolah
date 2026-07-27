import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { UserCheck, Award, CalendarCheck, Calendar, Sparkles, CheckCircle } from 'lucide-react';

export default function OrangtuaPortal() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedChildId, setSelectedChildId] = useState('');

  useEffect(() => {
    fetchDashboard(selectedChildId);
  }, [selectedChildId]);

  const fetchDashboard = (cId) => {
    setLoading(true);
    axios.get('/api/orangtua/dashboard', { params: { siswa_id: cId } })
      .then((res) => {
        setData(res.data);
        if (res.data.selected_child && !selectedChildId) {
          setSelectedChildId(res.data.selected_child.id);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
        <p className="font-bold text-amber-900 text-xs">Memuat Portal Orangtua...</p>
      </div>
    );
  }

  const child = data?.selected_child;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="clay-card-warm p-6 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 clay-card-amber text-amber-900 text-xs font-black uppercase tracking-wider rounded-full">
          <Sparkles className="w-4 h-4 text-amber-600" />
          <span>PORTAL MONITORED ORANG TUA</span>
        </div>
        <h1 className="text-2xl font-black text-amber-950">
          Selamat Datang, Bapak/Ibu {user?.nama}! 👨‍👩‍👦
        </h1>
        <p className="text-xs font-bold text-amber-800">
          Memantau perkembangan presensi, nilai akademik, dan jadwal sekolah putra/putri Anda.
        </p>

        {/* Child selector if multiple children */}
        {data?.children && data.children.length > 1 && (
          <div className="pt-2 flex items-center gap-2">
            <span className="text-xs font-black text-amber-900">Pilih Anak:</span>
            {data.children.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedChildId(c.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-extrabold transition-all ${
                  selectedChildId === c.id ? 'clay-btn-orange text-white' : 'clay-card text-amber-900'
                }`}
              >
                {c.nama} (Kelas {c.kelas?.nama})
              </button>
            ))}
          </div>
        )}
      </div>

      {child && (
        <div className="space-y-6">
          {/* Selected Child Info */}
          <div className="clay-card p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 clay-card-amber flex items-center justify-center text-2xl">🎓</div>
              <div>
                <h2 className="text-xl font-black text-amber-950">{child.nama}</h2>
                <p className="text-xs font-bold text-amber-800">NIS: {child.nis} | NISN: {child.nisn || '-'}</p>
                <span className="bg-orange-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full mt-1 inline-block">
                  Kelas: {child.kelas?.nama} ({child.kelas?.jurusan})
                </span>
              </div>
            </div>

            <div className="clay-card-mint p-4 text-center min-w-[150px]">
              <span className="text-[10px] font-black text-emerald-800 uppercase block">Persentase Kehadiran</span>
              <span className="text-2xl font-black text-emerald-900">{data.presensi?.persentase}%</span>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Presensi Log */}
            <div className="clay-card p-5 space-y-4">
              <h3 className="font-black text-base text-amber-950 flex items-center gap-2 border-b border-amber-100 pb-2">
                <CalendarCheck className="w-5 h-5 text-orange-500" /> Kehadiran Terakhir
              </h3>

              <div className="space-y-2">
                {data.presensi?.logs?.map((p) => (
                  <div key={p.id} className="p-2.5 clay-card flex items-center justify-between text-xs">
                    <span className="font-extrabold text-amber-950">
                      {new Date(p.tanggal).toLocaleDateString('id-ID', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black ${
                      p.status === 'HADIR' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {p.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Nilai Log */}
            <div className="clay-card p-5 space-y-4">
              <h3 className="font-black text-base text-amber-950 flex items-center gap-2 border-b border-amber-100 pb-2">
                <Award className="w-5 h-5 text-orange-500" /> Nilai Pelajaran Terbaru
              </h3>

              <div className="space-y-2">
                {data.nilai?.map((n) => (
                  <div key={n.id} className="p-2.5 clay-card flex items-center justify-between text-xs">
                    <div>
                      <span className="font-extrabold text-amber-950 block">{n.mata_pelajaran?.nama}</span>
                      <span className="text-[10px] text-amber-700 font-bold">{n.jenis}</span>
                    </div>
                    <span className="text-base font-black text-orange-600">{n.nilai}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
