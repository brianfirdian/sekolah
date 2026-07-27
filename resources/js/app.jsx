import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Public Pages
import Home from './pages/frontend/Home';
import Profil from './pages/frontend/Profil';
import Berita from './pages/frontend/Berita';
import BeritaDetail from './pages/frontend/BeritaDetail';
import Kurikulum from './pages/frontend/Kurikulum';
import Organisasi from './pages/frontend/Organisasi';
import Kontak from './pages/frontend/Kontak';

// Admin & Auth Pages
import Login from './pages/admin/Login';
import AdminLayout from './components/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import BeritaAdmin from './pages/admin/BeritaAdmin';
import KurikulumAdmin from './pages/admin/KurikulumAdmin';
import OrganisasiAdmin from './pages/admin/OrganisasiAdmin';
import KontakAdmin from './pages/admin/KontakAdmin';
import PresensiAdmin from './pages/admin/PresensiAdmin';
import NilaiAdmin from './pages/admin/NilaiAdmin';
import JadwalAdmin from './pages/admin/JadwalAdmin';
import BankSoalAdmin from './pages/admin/BankSoalAdmin';
import QuizAdmin from './pages/admin/QuizAdmin';
import UsersAdmin from './pages/admin/UsersAdmin';

// Portal Pages
import SiswaPortal from './pages/portal/SiswaPortal';
import OrangtuaPortal from './pages/portal/OrangtuaPortal';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Frontend Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/profil" element={<Profil />} />
          <Route path="/berita" element={<Berita />} />
          <Route path="/berita/:slug" element={<BeritaDetail />} />
          <Route path="/kurikulum" element={<Kurikulum />} />
          <Route path="/organisasi" element={<Organisasi />} />
          <Route path="/kontak" element={<Kontak />} />

          {/* Auth Login */}
          <Route path="/login" element={<Login />} />

          {/* Admin & Portal Routes (Authenticated) */}
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/admin/berita" element={<BeritaAdmin />} />
            <Route path="/admin/kurikulum" element={<KurikulumAdmin />} />
            <Route path="/admin/organisasi" element={<OrganisasiAdmin />} />
            <Route path="/admin/kontak" element={<KontakAdmin />} />
            <Route path="/admin/presensi" element={<PresensiAdmin />} />
            <Route path="/admin/nilai" element={<NilaiAdmin />} />
            <Route path="/admin/jadwal" element={<JadwalAdmin />} />
            <Route path="/admin/bank-soal" element={<BankSoalAdmin />} />
            <Route path="/admin/quiz" element={<QuizAdmin />} />
            <Route path="/admin/users" element={<UsersAdmin />} />

            {/* Portal Siswa */}
            <Route path="/portal/siswa/jadwal" element={<SiswaPortal />} />
            <Route path="/portal/siswa/nilai" element={<SiswaPortal />} />
            <Route path="/portal/siswa/presensi" element={<SiswaPortal />} />
            <Route path="/portal/siswa/quizzes" element={<SiswaPortal />} />

            {/* Portal Orangtua */}
            <Route path="/portal/orangtua/dashboard" element={<OrangtuaPortal />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

const container = document.getElementById('app');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
