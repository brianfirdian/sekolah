import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Shield, Plus, Trash2, Edit3, UserCheck, X } from 'lucide-react';

export default function UsersAdmin() {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    nama: '',
    email: '',
    password: '',
    role_id: '',
    is_active: true
  });

  const fetchUsers = () => {
    setLoading(true);
    axios.get('/api/admin/users')
      .then((res) => {
        setUsers(res.data.users || []);
        setRoles(res.data.roles || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const openCreateModal = () => {
    setEditingId(null);
    setForm({
      nama: '',
      email: '',
      password: 'password123',
      role_id: roles[0]?.id || '',
      is_active: true
    });
    setModalOpen(true);
  };

  const openEditModal = (userItem) => {
    setEditingId(userItem.id);
    setForm({
      nama: userItem.nama,
      email: userItem.email,
      password: '',
      role_id: userItem.role_id,
      is_active: userItem.is_active
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      axios.put(`/api/admin/users/${editingId}`, form).then(() => {
        setModalOpen(false);
        fetchUsers();
      });
    } else {
      axios.post('/api/admin/users', form).then(() => {
        setModalOpen(false);
        fetchUsers();
      });
    }
  };

  const handleDelete = (id) => {
    if (confirm('Hapus akun pengguna ini?')) {
      axios.delete(`/api/admin/users/${id}`).then(() => fetchUsers());
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-amber-950">Manajemen Pengguna & Role</h1>
          <p className="text-xs font-bold text-amber-800">Kelola pengguna sistem, peran (Roles), dan hak akses (Khusus Superadmin).</p>
        </div>
        <button onClick={openCreateModal} className="clay-btn-orange px-5 py-2.5 text-xs flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> + Tambah Pengguna Baru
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
                  <th className="p-3">Pengguna</th>
                  <th className="p-3">Role Hak Akses</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-amber-100">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-amber-50/50 transition-colors">
                    <td className="p-3">
                      <span className="font-extrabold text-sm text-amber-950 block">{u.nama}</span>
                      <span className="text-[11px] text-amber-700 font-bold">{u.email}</span>
                    </td>
                    <td className="p-3">
                      <span className="bg-orange-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase">
                        {u.role?.name}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-black ${
                        u.is_active ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {u.is_active ? 'AKTIF' : 'NONAKTIF'}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-1">
                      <button onClick={() => openEditModal(u)} className="p-1.5 clay-card text-blue-600">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(u.id)} className="p-1.5 clay-card text-rose-600">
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

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="clay-card-warm p-6 max-w-md w-full space-y-4">
            <h3 className="font-black text-amber-950 text-base">{editingId ? 'Edit Pengguna' : 'Tambah Pengguna Baru'}</h3>
            <form onSubmit={handleSubmit} className="space-y-3 text-xs font-bold">
              <div>
                <label className="block mb-1 text-amber-900">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={form.nama}
                  onChange={(e) => setForm({ ...form, nama: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block mb-1 text-amber-900">Alamat Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block mb-1 text-amber-900">Password {editingId && '(Kosongkan jika tidak diubah)'}</label>
                <input
                  type="password"
                  required={!editingId}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block mb-1 text-amber-900">Role Sistem</label>
                <select
                  value={form.role_id}
                  onChange={(e) => setForm({ ...form, role_id: e.target.value })}
                  className="clay-input w-full text-sm font-semibold"
                >
                  {roles.map((r) => (
                    <option key={r.id} value={r.id}>{r.name} - {r.description}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="act"
                  checked={form.is_active}
                  onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                  className="w-4 h-4 accent-orange-500"
                />
                <label htmlFor="act" className="text-amber-900">Status Akun Aktif</label>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="clay-card px-4 py-2">Batal</button>
                <button type="submit" className="clay-btn-orange px-5 py-2">Simpan User</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
