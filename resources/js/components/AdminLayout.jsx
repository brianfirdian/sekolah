import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, Newspaper, BookOpen, Users, PhoneCall,
  CalendarCheck, Award, Calendar, HelpCircle, FileText,
  UserCheck, LogOut, Shield, ChevronRight, Menu, X, Sparkles
} from 'lucide-react';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!user) {
    navigate('/login');
    return null;
  }

  const role = user.role;

  const allNavItems = [
    {
      name: 'Dashboard',
      path: '/admin/dashboard',
      icon: LayoutDashboard,
      roles: ['superadmin', 'admin_frontend', 'admin_backend', 'siswa', 'orangtua']
    },
    // Frontend Admin Menus
    {
      name: 'Berita Sekolah',
      path: '/admin/berita',
      icon: Newspaper,
      roles: ['superadmin', 'admin_frontend']
    },
    {
      name: 'Kurikulum',
      path: '/admin/kurikulum',
      icon: BookOpen,
      roles: ['superadmin', 'admin_frontend']
    },
    {
      name: 'Organisasi & Jajaran',
      path: '/admin/organisasi',
      icon: Users,
      roles: ['superadmin', 'admin_frontend']
    },
    {
      name: 'Kontak & Pengaturan',
      path: '/admin/kontak',
      icon: PhoneCall,
      roles: ['superadmin', 'admin_frontend']
    },
    // Backend Academic Admin Menus
    {
      name: 'Presensi Siswa',
      path: '/admin/presensi',
      icon: CalendarCheck,
      roles: ['superadmin', 'admin_backend']
    },
    {
      name: 'Manajemen Nilai',
      path: '/admin/nilai',
      icon: Award,
      roles: ['superadmin', 'admin_backend']
    },
    {
      name: 'Jadwal Pelajaran',
      path: '/admin/jadwal',
      icon: Calendar,
      roles: ['superadmin', 'admin_backend']
    },
    {
      name: 'Bank Soal',
      path: '/admin/bank-soal',
      icon: HelpCircle,
      roles: ['superadmin', 'admin_backend']
    },
    {
      name: 'Penjadwalan Quiz',
      path: '/admin/quiz',
      icon: FileText,
      roles: ['superadmin', 'admin_backend']
    },
    // Superadmin User Management
    {
      name: 'Manajemen Pengguna',
      path: '/admin/users',
      icon: Shield,
      roles: ['superadmin']
    },
    // Portal Siswa Menus
    {
      name: 'Jadwal Saya',
      path: '/portal/siswa/jadwal',
      icon: Calendar,
      roles: ['siswa']
    },
    {
      name: 'Nilai & Rapor',
      path: '/portal/siswa/nilai',
      icon: Award,
      roles: ['siswa']
    },
    {
      name: 'Presensi Saya',
      path: '/portal/siswa/presensi',
      icon: CalendarCheck,
      roles: ['siswa']
    },
    {
      name: 'Quiz & Ujian',
      path: '/portal/siswa/quizzes',
      icon: FileText,
      roles: ['siswa']
    },
    // Portal Orangtua Menus
    {
      name: 'Monitoring Anak',
      path: '/portal/orangtua/dashboard',
      icon: UserCheck,
      roles: ['orangtua']
    },
  ];

  const filteredNav = allNavItems.filter((item) => item.roles.includes(role));

  const roleColors = {
    superadmin: 'clay-card-coral text-rose-700',
    admin_frontend: 'clay-card-amber text-amber-800',
    admin_backend: 'clay-card-sky text-sky-800',
    siswa: 'clay-card-mint text-emerald-800',
    orangtua: 'clay-card-warm text-orange-800'
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] flex flex-col md:flex-row">
      {/* Mobile Topbar */}
      <div className="md:hidden flex items-center justify-between p-4 clay-card-warm m-3">
        <div className="flex items-center gap-2">
          <span className="text-xl">🎓</span>
          <span className="font-extrabold text-amber-900">SekolahKu Portal</span>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-xl bg-amber-100 text-amber-900"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`w-full md:w-72 p-5 flex flex-col justify-between shrink-0 ${
          sidebarOpen ? 'block' : 'hidden md:flex'
        }`}
      >
        <div className="space-y-6">
          {/* Logo */}
          <Link to="/" className="hidden md:flex items-center gap-3 clay-card-warm p-4">
            <div className="w-10 h-10 clay-btn-orange flex items-center justify-center text-lg">🎓</div>
            <div>
              <h2 className="font-black text-amber-900 text-lg leading-tight">SekolahKu</h2>
              <span className="text-xs font-bold text-amber-700">System Control</span>
            </div>
          </Link>

          {/* User Profile Card */}
          <div className={`p-4 ${roleColors[role] || 'clay-card-warm'} space-y-2`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider bg-white/70 px-2.5 py-1 rounded-full border border-amber-200">
                {role}
              </span>
              <Sparkles className="w-4 h-4 text-amber-600" />
            </div>
            <div>
              <p className="font-extrabold text-sm line-clamp-1">{user.nama}</p>
              <p className="text-xs opacity-80 line-clamp-1">{user.email}</p>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="space-y-2">
            <p className="text-xs font-black text-amber-900/60 uppercase tracking-wider px-3 mb-2">
              Menu Navigasi
            </p>
            {filteredNav.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center justify-between px-4 py-3 rounded-2xl font-extrabold text-sm transition-all ${
                    active
                      ? 'clay-btn-orange text-white shadow-md'
                      : 'clay-card text-amber-900 hover:bg-amber-100/60 hover:translate-x-1'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </div>
                  {active && <ChevronRight className="w-4 h-4" />}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Logout & Public link */}
        <div className="pt-6 space-y-2">
          <Link
            to="/"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 clay-card text-amber-900 text-xs font-bold hover:bg-amber-100"
          >
            🌐 Ke Website Publik
          </Link>
          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 clay-btn-rose text-white text-sm font-bold shadow-md"
          >
            <LogOut className="w-4 h-4" />
            Keluar Aplikasi
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
