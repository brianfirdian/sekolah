import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FileText, Plus, Trash2, Eye, Calendar, Clock, X } from 'lucide-react';

export default function QuizAdmin() {
  const [quizList, setQuizList] = useState([]);
  const [bankList, setBankList] = useState([]);
  const [kelasList, setKelasList] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [resultsModal, setResultsModal] = useState(null);

  const [form, setForm] = useState({
    judul: '',
    bank_soal_id: '',
    kelas_id: '',
    waktu_mulai: new Date().toISOString().slice(0, 16),
    waktu_selesai: new Date(Date.now() + 7*24*60*60*1000).toISOString().slice(0, 16),
    durasi: 45,
    jumlah_soal: 2,
    deskripsi: '',
    is_published: true
  });

  const fetchQuiz = () => {
    setLoading(true);
    axios.get('/api/admin/quiz')
      .then((res) => {
        setQuizList(res.data.quiz || []);
        setBankList(res.data.bank_soal || []);
        setKelasList(res.data.kelas || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchQuiz();
  }, []);

  const openCreateModal = () => {
    setForm({
      judul: '',
      bank_soal_id: bankList[0]?.id || '',
      kelas_id: kelasList[0]?.id || '',
      waktu_mulai: new Date().toISOString().slice(0, 16),
      waktu_selesai: new Date(Date.now() + 7*24*60*60*1000).toISOString().slice(0, 16),
      durasi: 45,
      jumlah_soal: 2,
      deskripsi: '',
      is_published: true
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('/api/admin/quiz', form).then(() => {
      setModalOpen(false);
      fetchQuiz();
    });
  };

  const handleViewResults = (id) => {
    axios.get(`/api/admin/quiz/${id}/results`).then((res) => {
      setResultsModal(res.data);
    });
  };

  const handleDelete = (id) => {
    if (confirm('Hapus jadwal quiz ini?')) {
      axios.delete(`/api/admin/quiz/${id}`).then(() => fetchQuiz());
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-amber-950">Penjadwalan Quiz & Ujian Online</h1>
          <p className="text-xs font-bold text-amber-800">Publikasikan dan atur jadwal pelaksanaan quiz untuk siswa (Admin Backend).</p>
        </div>
        <button onClick={openCreateModal} className="clay-btn-orange px-5 py-2.5 text-xs flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> + Jadwalkan Quiz Baru
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quizList.map((q) => (
            <div key={q.id} className="clay-card-warm p-5 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="bg-emerald-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full">
                    {q.kelas?.nama}
                  </span>
                  <span className="text-xs font-extrabold text-amber-800">
                    Durasi: {q.durasi} Menit
                  </span>
                </div>
                <h3 className="font-extrabold text-lg text-amber-950 mt-1">{q.judul}</h3>
                <p className="text-xs text-amber-800 font-bold">Bank Soal: {q.bank_soal?.nama}</p>
                <div className="flex items-center gap-2 text-xs text-amber-900/80 font-semibold">
                  <Calendar className="w-3.5 h-3.5 text-orange-500" />
                  <span>Jadwal: {new Date(q.waktu_mulai).toLocaleString('id-ID')} s/d {new Date(q.waktu_selesai).toLocaleString('id-ID')}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-amber-200 flex items-center justify-between">
                <span className="text-xs font-black text-emerald-800">{q.attempts_count || 0} Siswa Sudah Mengerjakan</span>
                <div className="flex gap-1">
                  <button onClick={() => handleViewResults(q.id)} className="clay-card-sky px-3 py-1.5 text-xs font-extrabold flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" /> Hasil Siswa
                  </button>
                  <button onClick={() => handleDelete(q.id)} className="p-1.5 clay-card text-rose-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Quiz */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="clay-card-warm p-6 max-w-md w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="font-black text-amber-950 text-base">Jadwalkan Quiz / Ujian Baru</h3>
            <form onSubmit={handleSubmit} className="space-y-3 text-xs font-bold">
              <div>
                <label className="block mb-1 text-amber-900">Judul Quiz / Ujian</label>
                <input
                  type="text"
                  required
                  placeholder="Quiz Harian Bab 1"
                  value={form.judul}
                  onChange={(e) => setForm({ ...form, judul: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-amber-900">Bank Soal Sumber</label>
                  <select
                    value={form.bank_soal_id}
                    onChange={(e) => setForm({ ...form, bank_soal_id: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  >
                    {bankList.map((b) => (
                      <option key={b.id} value={b.id}>{b.nama}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block mb-1 text-amber-900">Target Kelas</label>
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
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-amber-900">Waktu Mulai</label>
                  <input
                    type="datetime-local"
                    required
                    value={form.waktu_mulai}
                    onChange={(e) => setForm({ ...form, waktu_mulai: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-amber-900">Waktu Selesai</label>
                  <input
                    type="datetime-local"
                    required
                    value={form.waktu_selesai}
                    onChange={(e) => setForm({ ...form, waktu_selesai: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-amber-900">Durasi Pengerjaan (Menit)</label>
                  <input
                    type="number"
                    required
                    value={form.durasi}
                    onChange={(e) => setForm({ ...form, durasi: parseInt(e.target.value) })}
                    className="clay-input w-full text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-amber-900">Jumlah Soal</label>
                  <input
                    type="number"
                    required
                    value={form.jumlah_soal}
                    onChange={(e) => setForm({ ...form, jumlah_soal: parseInt(e.target.value) })}
                    className="clay-input w-full text-sm font-semibold"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="clay-card px-4 py-2">Batal</button>
                <button type="submit" className="clay-btn-orange px-5 py-2">Publikasikan Quiz</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Hasil Siswa */}
      {resultsModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="clay-card-warm p-6 max-w-2xl w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-amber-200 pb-3">
              <h3 className="font-black text-amber-950 text-base">Hasil Pengerjaan Siswa: {resultsModal.quiz?.judul}</h3>
              <button onClick={() => setResultsModal(null)} className="p-1 text-amber-800"><X className="w-5 h-5" /></button>
            </div>

            <div className="space-y-3">
              {resultsModal.attempts?.length === 0 ? (
                <p className="text-xs font-bold text-amber-800 text-center py-4">Belum ada siswa yang mengerjakan quiz ini.</p>
              ) : (
                resultsModal.attempts?.map((att) => (
                  <div key={att.id} className="clay-card p-4 flex items-center justify-between text-xs">
                    <div>
                      <h4 className="font-extrabold text-sm text-amber-950">{att.siswa?.nama}</h4>
                      <p className="text-amber-800 font-bold">Waktu Submit: {new Date(att.updated_at).toLocaleString('id-ID')}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-base font-black text-orange-600 block">Skor: {att.skor_akhir ?? 0}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                        att.hasil?.status === 'LULUS' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {att.hasil?.status || 'SELESAI'}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
