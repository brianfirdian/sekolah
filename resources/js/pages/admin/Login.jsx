import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { LogIn, Sparkles, AlertCircle, Key, UserCheck, Shield } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await axios.post('/api/auth/login', { email, password });
      login(res.data.user, res.data.token);

      const userRole = res.data.user.role;
      if (userRole === 'siswa') {
        navigate('/portal/siswa/jadwal');
      } else if (userRole === 'orangtua') {
        navigate('/portal/orangtua/dashboard');
      } else {
        navigate('/admin/dashboard');
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Login gagal. Periksa kembali email dan password Anda.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoCreds = (demoEmail) => {
    setEmail(demoEmail);
    setPassword('password123');
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-2 mb-2">
            <div className="w-12 h-12 clay-btn-orange flex items-center justify-center text-2xl">🎓</div>
          </Link>
          <h1 className="text-3xl font-black text-amber-950">Masuk Portal SekolahKu</h1>
          <p className="text-xs text-amber-800 font-bold">Silakan login sesuai role akun Anda</p>
        </div>

        <div className="clay-card-warm p-8 space-y-6">
          {error && (
            <div className="clay-card-coral p-4 text-xs font-bold text-rose-800 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-black text-amber-900 mb-1">Email Akun</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@sekolahku.id"
                className="clay-input w-full text-sm font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-black text-amber-900 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="clay-input w-full text-sm font-semibold"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="clay-btn-orange w-full py-3.5 text-sm font-bold flex items-center justify-center gap-2 shadow-md"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <LogIn className="w-4 h-4" /> Masuk Sekarang
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Login Preset Buttons */}
          <div className="pt-4 border-t border-amber-200/80 space-y-2">
            <p className="text-xs font-black text-amber-900/70 text-center uppercase tracking-wider">
              Uji Coba Cepat (Demo Logins)
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs font-bold">
              <button
                type="button"
                onClick={() => fillDemoCreds('superadmin@sekolahku.id')}
                className="p-2 clay-card bg-rose-100 hover:bg-rose-200 text-rose-800 text-center truncate"
              >
                👑 Superadmin
              </button>
              <button
                type="button"
                onClick={() => fillDemoCreds('admin.frontend@sekolahku.id')}
                className="p-2 clay-card bg-amber-100 hover:bg-amber-200 text-amber-900 text-center truncate"
              >
                🎨 Admin Frontend
              </button>
              <button
                type="button"
                onClick={() => fillDemoCreds('admin.backend@sekolahku.id')}
                className="p-2 clay-card bg-sky-100 hover:bg-sky-200 text-sky-900 text-center truncate"
              >
                ⚙️ Admin Backend
              </button>
              <button
                type="button"
                onClick={() => fillDemoCreds('siswa@sekolahku.id')}
                className="p-2 clay-card bg-emerald-100 hover:bg-emerald-200 text-emerald-900 text-center truncate"
              >
                🎓 Siswa
              </button>
            </div>
            <button
              type="button"
              onClick={() => fillDemoCreds('orangtua@sekolahku.id')}
              className="w-full p-2 clay-card bg-orange-100 hover:bg-orange-200 text-orange-900 text-center text-xs font-bold"
            >
              👨‍👩‍👦 Orangtua Siswa
            </button>
          </div>
        </div>

        <div className="text-center">
          <Link to="/" className="text-xs font-bold text-amber-800 hover:text-orange-600">
            ← Kembali ke Website Utama
          </Link>
        </div>
      </div>
    </div>
  );
}
