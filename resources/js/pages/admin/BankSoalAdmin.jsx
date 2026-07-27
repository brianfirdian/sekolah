import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { HelpCircle, Plus, Trash2, Eye, X } from 'lucide-react';

export default function BankSoalAdmin() {
  const [bankList, setBankList] = useState([]);
  const [mapelList, setMapelList] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [detailModal, setDetailModal] = useState(null);
  const [soalModalOpen, setSoalModalOpen] = useState(false);

  const [form, setForm] = useState({
    nama: '',
    mata_pelajaran_id: '',
    kelas: 10,
    semester: 1,
    deskripsi: ''
  });

  const [soalForm, setSoalForm] = useState({
    tipe: 'PILIHAN_GANDA',
    pertanyaan: '',
    pilihan: { A: '', B: '', C: '', D: '' },
    jawaban_benar: 'A',
    bobot: 20
  });

  const fetchBank = () => {
    setLoading(true);
    axios.get('/api/admin/bank-soal')
      .then((res) => {
        setBankList(res.data.bank_soal || []);
        setMapelList(res.data.mata_pelajaran || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchBank();
  }, []);

  const openCreateModal = () => {
    setForm({
      nama: '',
      mata_pelajaran_id: mapelList[0]?.id || '',
      kelas: 10,
      semester: 1,
      deskripsi: ''
    });
    setModalOpen(true);
  };

  const handleBankSubmit = (e) => {
    e.preventDefault();
    axios.post('/api/admin/bank-soal', form).then(() => {
      setModalOpen(false);
      fetchBank();
    });
  };

  const handleViewDetail = (id) => {
    axios.get(`/api/admin/bank-soal/${id}`).then((res) => {
      setDetailModal(res.data.bank_soal);
    });
  };

  const openAddSoal = (bankId) => {
    setSoalForm({
      tipe: 'PILIHAN_GANDA',
      pertanyaan: '',
      pilihan: { A: '', B: '', C: '', D: '' },
      jawaban_benar: 'A',
      bobot: 20
    });
    setSoalModalOpen(true);
  };

  const handleSoalSubmit = (e) => {
    e.preventDefault();
    if (!detailModal) return;
    axios.post(`/api/admin/bank-soal/${detailModal.id}/soal`, soalForm).then(() => {
      setSoalModalOpen(false);
      handleViewDetail(detailModal.id);
      fetchBank();
    });
  };

  const handleDeleteSoal = (soalId) => {
    if (confirm('Hapus soal ini?')) {
      axios.delete(`/api/admin/soal/${soalId}`).then(() => {
        handleViewDetail(detailModal.id);
        fetchBank();
      });
    }
  };

  const handleDeleteBank = (id) => {
    if (confirm('Hapus Bank Soal ini beserta seluruh isi soalnya?')) {
      axios.delete(`/api/admin/bank-soal/${id}`).then(() => fetchBank());
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-amber-950">Bank Soal & Quiz</h1>
          <p className="text-xs font-bold text-amber-800">Kelola koleksi soal Pilihan Ganda dan Essay untuk ujian online (Admin Backend).</p>
        </div>
        <button onClick={openCreateModal} className="clay-btn-orange px-5 py-2.5 text-xs flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> + Buat Bank Soal Baru
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bankList.map((bank) => (
            <div key={bank.id} className="clay-card p-5 space-y-4 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="bg-sky-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full">
                  Kelas {bank.kelas} • Sem {bank.semester}
                </span>
                <h3 className="font-extrabold text-base text-amber-950 mt-1">{bank.nama}</h3>
                <p className="text-xs text-amber-800 font-bold">Mapel: {bank.mata_pelajaran?.nama}</p>
                <p className="text-xs text-amber-900/80 line-clamp-2">{bank.deskripsi}</p>
              </div>

              <div className="pt-3 border-t border-amber-100 flex items-center justify-between">
                <span className="text-xs font-black text-orange-600">{bank.soal_count || 0} Soal Tersedia</span>
                <div className="flex gap-1">
                  <button onClick={() => handleViewDetail(bank.id)} className="clay-card-sky px-3 py-1.5 text-xs font-extrabold flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" /> Kelola Soal
                  </button>
                  <button onClick={() => handleDeleteBank(bank.id)} className="p-1.5 clay-card text-rose-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Bank Soal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="clay-card-warm p-6 max-w-md w-full space-y-4">
            <h3 className="font-black text-amber-950 text-base">Buat Bank Soal Baru</h3>
            <form onSubmit={handleBankSubmit} className="space-y-3 text-xs font-bold">
              <div>
                <label className="block mb-1 text-amber-900">Nama Bank Soal</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Bank Soal Fisika Bab Kinematika"
                  value={form.nama}
                  onChange={(e) => setForm({ ...form, nama: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                />
              </div>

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

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-amber-900">Kelas</label>
                  <input
                    type="number"
                    value={form.kelas}
                    onChange={(e) => setForm({ ...form, kelas: parseInt(e.target.value) })}
                    className="clay-input w-full text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block mb-1 text-amber-900">Semester</label>
                  <input
                    type="number"
                    value={form.semester}
                    onChange={(e) => setForm({ ...form, semester: parseInt(e.target.value) })}
                    className="clay-input w-full text-sm font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 text-amber-900">Deskripsi</label>
                <textarea
                  rows="2"
                  value={form.deskripsi}
                  onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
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

      {/* Modal Detail Soal */}
      {detailModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="clay-card-warm p-6 max-w-3xl w-full space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-amber-200 pb-3">
              <div>
                <h3 className="font-black text-amber-950 text-lg">{detailModal.nama}</h3>
                <p className="text-xs text-amber-800 font-bold">Total {detailModal.soal?.length || 0} Soal</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => openAddSoal(detailModal.id)} className="clay-btn-orange px-4 py-2 text-xs">
                  + Tambah Soal
                </button>
                <button onClick={() => setDetailModal(null)} className="p-1 text-amber-800"><X className="w-5 h-5" /></button>
              </div>
            </div>

            <div className="space-y-4">
              {detailModal.soal?.map((soalItem, index) => (
                <div key={soalItem.id} className="clay-card p-4 space-y-2">
                  <div className="flex justify-between items-start">
                    <span className="font-black text-xs text-orange-600">Soal #{index + 1} ({soalItem.tipe}) - Bobot: {soalItem.bobot}</span>
                    <button onClick={() => handleDeleteSoal(soalItem.id)} className="text-rose-500 hover:text-rose-700">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="font-bold text-sm text-amber-950">{soalItem.pertanyaan}</p>

                  {soalItem.pilihan && (
                    <div className="grid grid-cols-2 gap-2 pt-2 text-xs font-semibold">
                      {Object.entries(soalItem.pilihan).map(([k, v]) => (
                        <div key={k} className={`p-2 rounded-xl border ${k === soalItem.jawaban_benar ? 'bg-emerald-100 border-emerald-400 font-black text-emerald-900' : 'bg-white border-amber-200'}`}>
                          {k}. {v} {k === soalItem.jawaban_benar && '✓ (Jawaban Benar)'}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modal Add Soal Item */}
      {soalModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="clay-card-warm p-6 max-w-lg w-full space-y-4">
            <h3 className="font-black text-amber-950 text-base">Tambah Pertanyaan Soal</h3>
            <form onSubmit={handleSoalSubmit} className="space-y-3 text-xs font-bold">
              <div>
                <label className="block mb-1 text-amber-900">Pertanyaan Soal</label>
                <textarea
                  rows="3"
                  required
                  value={soalForm.pertanyaan}
                  onChange={(e) => setSoalForm({ ...soalForm, pertanyaan: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {['A', 'B', 'C', 'D'].map((key) => (
                  <div key={key}>
                    <label className="block mb-1 text-amber-900">Pilihan {key}</label>
                    <input
                      type="text"
                      required
                      value={soalForm.pilihan[key]}
                      onChange={(e) => setSoalForm({
                        ...soalForm,
                        pilihan: { ...soalForm.pilihan, [key]: e.target.value }
                      })}
                      className="clay-input w-full text-sm font-semibold"
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-amber-900">Kunci Jawaban Benar</label>
                  <select
                    value={soalForm.jawaban_benar}
                    onChange={(e) => setSoalForm({ ...soalForm, jawaban_benar: e.target.value })}
                    className="clay-input w-full text-sm font-semibold"
                  >
                    <option value="A">Pilihan A</option>
                    <option value="B">Pilihan B</option>
                    <option value="C">Pilihan C</option>
                    <option value="D">Pilihan D</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-1 text-amber-900">Bobot Nilai</label>
                  <input
                    type="number"
                    value={soalForm.bobot}
                    onChange={(e) => setSoalForm({ ...soalForm, bobot: parseInt(e.target.value) })}
                    className="clay-input w-full text-sm font-semibold"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setSoalModalOpen(false)} className="clay-card px-4 py-2">Batal</button>
                <button type="submit" className="clay-btn-orange px-5 py-2">Simpan Soal</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
