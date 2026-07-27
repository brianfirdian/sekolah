import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import {
  Calendar, Award, CalendarCheck, FileText,
  Clock, CheckCircle, AlertCircle, Play, Send, ChevronRight
} from 'lucide-react';

export default function SiswaPortal() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('jadwal'); // 'jadwal', 'nilai', 'presensi', 'quizzes'
  const [loading, setLoading] = useState(true);

  const [jadwal, setJadwal] = useState({});
  const [nilai, setNilai] = useState([]);
  const [rataRata, setRataRata] = useState(0);
  const [presensi, setPresensi] = useState([]);
  const [summaryPresensi, setSummaryPresensi] = useState({});
  const [quizzes, setQuizzes] = useState([]);

  // Active Quiz State
  const [activeQuiz, setActiveQuiz] = useState(null); // { attempt, quiz, soal }
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [quizSubmitted, setQuizSubmitted] = useState(null);

  useEffect(() => {
    fetchSiswaData();
  }, [activeTab]);

  const fetchSiswaData = () => {
    setLoading(true);
    if (activeTab === 'jadwal') {
      axios.get('/api/siswa/jadwal').then((res) => {
        setJadwal(res.data.jadwal || {});
        setLoading(false);
      });
    } else if (activeTab === 'nilai') {
      axios.get('/api/siswa/nilai').then((res) => {
        setNilai(res.data.nilai || []);
        setRataRata(res.data.rata_rata || 0);
        setLoading(false);
      });
    } else if (activeTab === 'presensi') {
      axios.get('/api/siswa/presensi').then((res) => {
        setPresensi(res.data.presensi || []);
        setSummaryPresensi(res.data.summary || {});
        setLoading(false);
      });
    } else if (activeTab === 'quizzes') {
      axios.get('/api/siswa/quizzes').then((res) => {
        setQuizzes(res.data.quizzes || []);
        setLoading(false);
      });
    }
  };

  // Timer tick for active quiz
  useEffect(() => {
    if (!activeQuiz || timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [activeQuiz, timeLeft]);

  const handleStartQuiz = (quizId) => {
    axios.post(`/api/siswa/quizzes/${quizId}/start`).then((res) => {
      setActiveQuiz(res.data);
      setTimeLeft(res.data.quiz.durasi * 60);
      setAnswers({});
      setQuizSubmitted(null);
    }).catch((err) => {
      alert(err.response?.data?.message || 'Gagal memulai quiz.');
    });
  };

  const handleSelectAnswer = (soalId, pilihanKey) => {
    setAnswers((prev) => ({ ...prev, [soalId]: pilihanKey }));
  };

  const handleSubmitQuiz = () => {
    if (!activeQuiz) return;
    if (confirm('Apakah Anda yakin ingin menyelesaikan dan mengumpulkan jawaban quiz ini?')) {
      axios.post(`/api/siswa/attempts/${activeQuiz.attempt.id}/submit`, { jawaban: answers })
        .then((res) => {
          setQuizSubmitted(res.data);
          setActiveQuiz(null);
          fetchSiswaData();
        });
    }
  };

  const handleAutoSubmit = () => {
    if (!activeQuiz) return;
    axios.post(`/api/siswa/attempts/${activeQuiz.attempt.id}/submit`, { jawaban: answers })
      .then((res) => {
        setQuizSubmitted(res.data);
        setActiveQuiz(null);
        alert('Waktu pengerjaan quiz telah habis! Jawaban Anda otomatis terkumpul.');
        fetchSiswaData();
      });
  };

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="clay-card-mint p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="bg-emerald-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase">
            PORTAL AKADEMIK SISWA
          </span>
          <h1 className="text-2xl font-black text-emerald-950 mt-1">
            Selamat Belajar, {user?.nama}! 🎓
          </h1>
          <p className="text-xs font-bold text-emerald-900">
            Akses jadwal harian, perolehan nilai rapor, presensi, dan ujian online Anda.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 bg-emerald-100/70 p-1.5 rounded-2xl border border-emerald-200">
          {[
            { id: 'jadwal', label: 'Jadwal Saya', icon: Calendar },
            { id: 'nilai', label: 'Nilai & Rapor', icon: Award },
            { id: 'presensi', label: 'Presensi', icon: CalendarCheck },
            { id: 'quizzes', label: 'Quiz / Ujian', icon: FileText },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveQuiz(null);
                  setActiveTab(tab.id);
                }}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all ${
                  activeTab === tab.id
                    ? 'clay-btn-emerald text-white shadow'
                    : 'text-emerald-950 hover:bg-emerald-200/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Quiz Player Screen */}
      {activeQuiz ? (
        <div className="clay-card-amber p-6 space-y-6 animate-fadeIn">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-amber-200 pb-4">
            <div>
              <span className="bg-orange-500 text-white text-[10px] font-black px-3 py-1 rounded-full">
                UJIAN ONLINE SEDANG BERLANGSUNG
              </span>
              <h2 className="text-2xl font-black text-amber-950 mt-1">{activeQuiz.quiz.judul}</h2>
              <p className="text-xs text-amber-800 font-bold">{activeQuiz.quiz.deskripsi}</p>
            </div>

            <div className="clay-card-coral p-3 text-center min-w-[140px]">
              <span className="text-[10px] font-black text-rose-800 uppercase tracking-wider block">Sisa Waktu</span>
              <span className="text-2xl font-black text-rose-900 animate-pulse">{formatTimer(timeLeft)}</span>
            </div>
          </div>

          <div className="space-y-6">
            {activeQuiz.soal?.map((s, idx) => (
              <div key={s.id} className="clay-card p-5 space-y-4 bg-white">
                <div className="flex justify-between items-center">
                  <span className="font-black text-xs text-orange-600">Soal No. {idx + 1} (Bobot: {s.bobot})</span>
                </div>

                <p className="font-extrabold text-base text-amber-950">{s.pertanyaan}</p>

                {s.pilihan && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                    {Object.entries(s.pilihan).map(([key, value]) => {
                      const isSelected = answers[s.id] === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleSelectAnswer(s.id, key)}
                          className={`p-3 rounded-2xl text-left text-xs font-extrabold transition-all border ${
                            isSelected
                              ? 'clay-btn-orange text-white shadow-md'
                              : 'clay-card text-amber-900 hover:bg-amber-100'
                          }`}
                        >
                          <span className="font-black mr-2">{key}.</span> {value}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-4 border-t border-amber-200">
            <button onClick={handleSubmitQuiz} className="clay-btn-emerald px-8 py-3.5 text-sm flex items-center gap-2">
              <Send className="w-4 h-4" /> Kumpulkan & Submit Jawaban
            </button>
          </div>
        </div>
      ) : (
        /* Standard Portal Tabs */
        <div>
          {/* Quiz Submission Result Toast */}
          {quizSubmitted && (
            <div className="clay-card-mint p-6 space-y-2 mb-6">
              <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-base">
                <CheckCircle className="w-6 h-6 text-emerald-600" />
                <span>{quizSubmitted.message}</span>
              </div>
              <p className="text-sm font-bold text-emerald-800">
                Skor Akhir Anda: <span className="text-xl font-black text-orange-600">{quizSubmitted.skor_akhir}</span> ({quizSubmitted.hasil?.status})
              </p>
            </div>
          )}

          {loading ? (
            <div className="text-center py-12">
              <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
              <p className="font-bold text-emerald-900 text-xs">Memuat Data Portal...</p>
            </div>
          ) : (
            <>
              {/* TAB 1: JADWAL */}
              {activeTab === 'jadwal' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Object.keys(jadwal).length === 0 ? (
                    <div className="clay-card p-8 text-center text-amber-900 font-bold text-sm col-span-full">
                      Belum ada jadwal pelajaran untuk kelas Anda.
                    </div>
                  ) : (
                    Object.entries(jadwal).map(([hari, list]) => (
                      <div key={hari} className="clay-card-warm p-5 space-y-3">
                        <h3 className="font-black text-amber-950 text-base border-b border-amber-200 pb-2">Hari {hari}</h3>
                        <div className="space-y-2">
                          {list.map((item) => (
                            <div key={item.id} className="clay-card p-3 flex items-center justify-between">
                              <div>
                                <h4 className="font-extrabold text-sm text-amber-950">{item.mataPelajaran?.nama}</h4>
                                <p className="text-xs text-amber-800 font-semibold">{item.jam_mulai} - {item.jam_selesai} ({item.ruang})</p>
                                <p className="text-[11px] text-amber-700 font-bold">Guru: {item.guru?.nama || '-'}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* TAB 2: NILAI */}
              {activeTab === 'nilai' && (
                <div className="space-y-6">
                  <div className="clay-card-sky p-6 flex justify-between items-center">
                    <div>
                      <h3 className="text-xl font-black text-sky-950">Rapor & Nilai Pelajaran</h3>
                      <p className="text-xs font-bold text-sky-900">Rekapitulasi seluruh evaluasi akademik Anda</p>
                    </div>
                    <div className="clay-card-warm px-5 py-3 text-center">
                      <span className="text-[10px] font-black text-amber-800 uppercase block">Rata-Rata Nilai</span>
                      <span className="text-2xl font-black text-orange-600">{rataRata}</span>
                    </div>
                  </div>

                  <div className="clay-card p-4">
                    <table className="w-full text-left text-xs font-medium">
                      <thead className="bg-sky-100 text-sky-900 font-black uppercase">
                        <tr>
                          <th className="p-3">Mata Pelajaran</th>
                          <th className="p-3">Jenis Evaluasi</th>
                          <th className="p-3">Nilai (0-100)</th>
                          <th className="p-3">Catatan Guru</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-amber-100">
                        {nilai.map((n) => (
                          <tr key={n.id} className="hover:bg-amber-50/50">
                            <td className="p-3 font-extrabold text-amber-950">{n.mata_pelajaran?.nama}</td>
                            <td className="p-3"><span className="bg-amber-100 text-amber-800 text-[10px] font-black px-2 py-0.5 rounded-full">{n.jenis}</span></td>
                            <td className="p-3 font-black text-sm text-orange-600">{n.nilai}</td>
                            <td className="p-3 text-amber-800">{n.catatan || '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 3: PRESENSI */}
              {activeTab === 'presensi' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="clay-card-mint p-4 text-center">
                      <span className="text-2xl font-black text-emerald-900 block">{summaryPresensi.HADIR || 0}</span>
                      <span className="text-xs font-bold text-emerald-800 uppercase">Hadir</span>
                    </div>
                    <div className="clay-card-amber p-4 text-center">
                      <span className="text-2xl font-black text-amber-900 block">{summaryPresensi.IZIN || 0}</span>
                      <span className="text-xs font-bold text-amber-800 uppercase">Izin</span>
                    </div>
                    <div className="clay-card-sky p-4 text-center">
                      <span className="text-2xl font-black text-sky-900 block">{summaryPresensi.SAKIT || 0}</span>
                      <span className="text-xs font-bold text-sky-800 uppercase">Sakit</span>
                    </div>
                    <div className="clay-card-coral p-4 text-center">
                      <span className="text-2xl font-black text-rose-900 block">{summaryPresensi.ALPHA || 0}</span>
                      <span className="text-xs font-bold text-rose-800 uppercase">Alpha</span>
                    </div>
                  </div>

                  <div className="clay-card p-4">
                    <table className="w-full text-left text-xs font-medium">
                      <thead className="bg-emerald-100 text-emerald-900 font-black uppercase">
                        <tr>
                          <th className="p-3">Tanggal</th>
                          <th className="p-3">Status Kehadiran</th>
                          <th className="p-3">Keterangan</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-amber-100">
                        {presensi.map((p) => (
                          <tr key={p.id} className="hover:bg-amber-50/50">
                            <td className="p-3 font-bold text-amber-950">{new Date(p.tanggal).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</td>
                            <td className="p-3">
                              <span className={`px-2.5 py-1 rounded-full text-[10px] font-black ${
                                p.status === 'HADIR' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                              }`}>
                                {p.status}
                              </span>
                            </td>
                            <td className="p-3 text-amber-800">{p.keterangan || '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 4: QUIZZES */}
              {activeTab === 'quizzes' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {quizzes.map((quiz) => {
                    const myAttempt = quiz.attempts && quiz.attempts.length > 0 ? quiz.attempts[0] : null;
                    const isDone = myAttempt && myAttempt.status === 'SUBMITTED';

                    return (
                      <div key={quiz.id} className="clay-card p-6 space-y-4 flex flex-col justify-between">
                        <div className="space-y-2">
                          <span className="bg-orange-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full">
                            {quiz.bank_soal?.mata_pelajaran?.nama}
                          </span>
                          <h3 className="font-extrabold text-lg text-amber-950 mt-1">{quiz.judul}</h3>
                          <p className="text-xs text-amber-800 font-bold">{quiz.deskripsi}</p>
                          <div className="flex items-center gap-3 text-xs font-semibold text-amber-900/80 pt-1">
                            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-orange-500" /> {quiz.durasi} Menit</span>
                            <span>{quiz.jumlah_soal} Soal</span>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-amber-100 flex items-center justify-between">
                          {isDone ? (
                            <div className="w-full flex items-center justify-between">
                              <span className="text-xs font-black text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                                ✓ Sudah Dikerjakan (Skor: {myAttempt.skor_akhir})
                              </span>
                            </div>
                          ) : (
                            <button
                              onClick={() => handleStartQuiz(quiz.id)}
                              className="clay-btn-orange px-5 py-2.5 text-xs w-full flex items-center justify-center gap-2"
                            >
                              <Play className="w-4 h-4 fill-white" /> Kerjakan Quiz Sekarang
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
