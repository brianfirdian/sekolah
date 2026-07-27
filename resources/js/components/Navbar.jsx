import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, Menu, X, LogIn, UserCheck, School, BookOpen, Users, Phone, Newspaper, ShieldAlert } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Beranda', path: '/', icon: School },
    { name: 'Profil', path: '/profil', icon: Sparkles },
    { name: 'Berita', path: '/berita', icon: Newspaper },
    { name: 'Kurikulum', path: '/kurikulum', icon: BookOpen },
    { name: 'Organisasi', path: '/organisasi', icon: Users },
    { name: 'Kontak', path: '/kontak', icon: Phone },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 px-4 py-3 bg-[#FFFDF9]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto clay-card-warm px-6 py-3.5 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 clay-btn-orange flex items-center justify-center text-xl shadow-md group-hover:scale-105 transition-transform">
            🎓
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-orange-600 via-amber-600 to-rose-600 bg-clip-text text-transparent">
              SekolahKu
            </span>
            <span className="block text-xs font-semibold text-amber-700/80 -mt-1">
              Digital Academy
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1.5 bg-amber-50/60 p-1.5 rounded-2xl border border-amber-200/50">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  active
                    ? 'clay-btn-orange text-white'
                    : 'text-amber-900 hover:bg-amber-100/70 hover:text-orange-600'
                }`}
              >
                <Icon className="w-4 h-4" />
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Auth Button / User Badge */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <Link
                to="/admin/dashboard"
                className="clay-btn-amber px-4 py-2 text-sm flex items-center gap-2 shadow-md"
              >
                <UserCheck className="w-4 h-4" />
                Dashboard ({user.role})
              </Link>
              <button
                onClick={logout}
                className="px-3 py-2 text-xs font-bold text-rose-600 bg-rose-100 hover:bg-rose-200 rounded-xl transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="clay-btn-orange px-5 py-2 text-sm flex items-center gap-2 shadow-md"
            >
              <LogIn className="w-4 h-4" />
              Masuk / Portal
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2.5 rounded-xl bg-amber-100 text-amber-800"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 p-4 clay-card-warm flex flex-col gap-2 animate-fadeIn">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold ${
                  isActive(link.path)
                    ? 'clay-btn-orange text-white'
                    : 'text-amber-900 hover:bg-amber-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                {link.name}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-amber-200">
            {user ? (
              <div className="flex flex-col gap-2">
                <Link
                  to="/admin/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="clay-btn-amber py-3 text-center text-sm"
                >
                  Dashboard ({user.role})
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="py-2 text-rose-600 bg-rose-100 rounded-xl text-center text-sm font-bold"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="clay-btn-orange py-3 text-center text-sm block"
              >
                Masuk / Portal Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
