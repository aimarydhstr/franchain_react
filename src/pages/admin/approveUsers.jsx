import React, { useEffect, useState } from 'react';
import {
  getListUser,
  activateUser,
  softDeleteUser,
} from '../../services/user';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '', role: '' });
  const [editId, setEditId] = useState(null);

  const loadUsers = () => {
    getListUser().then((res) => setUsers(res.data));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleActive = async (id) => {
    await activateUser(id);
    loadUsers();
  };
  const handleDelete = async (id) => {
    await softDeleteUser(id);
    loadUsers();
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Manajemen Pengguna</h1>

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow-sm text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Username</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={u.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{u.username}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3">{u.role}</td>
                <td className="p-3 space-x-2">
                  <button onClick={() => handleActive(u.id)} className="text-blue-600 hover:underline">
                    Aktifkan
                  </button>
                  <button onClick={() => handleDelete(u.id)} className="text-red-600 hover:underline">
                    Nonaktifkan
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;