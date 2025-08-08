import React, { useEffect, useState } from 'react';
import {
  getAllUser,
  createUser,
  updateUser,
  softDeleteUser,
  activateUser,
} from '../../services/user';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '', repeatPassword: '', role: '' });
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');

  const loadUsers = () => {
    getAllUser().then((res) => setUsers(res.data));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.repeatPassword) {
      setError('Passwords do not match');
      return;
    }

    if (editId) {
      await updateUser(editId, form);
    } else {
      await createUser(form);
    }

    setForm({ name: '', username: '', email: '', password: '', repeatPassword: '', role: '' });
    setEditId(null);
    setShowForm(false);
    setError('');
    loadUsers();
  };

  const handleEdit = (user) => {
    setEditId(user.id);
    setForm({ name: user.name, username: user.username, email: user.email, password: '', repeatPassword: '', role: user.role });
    setShowForm(true);
    setError('');
  };

  const handleDelete = async (id) => {
    await softDeleteUser(id);
    loadUsers();
  };

  const handleActive = async (id) => {
    await activateUser(id);
    loadUsers();
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-800">User Management</h1>
        <button
          onClick={() => {
            setShowForm(!showForm);
            setEditId(null);
            setForm({ name: '', username: '', email: '', password: '', repeatPassword: '', role: '' });
            setError('');
          }}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          {showForm ? 'Close Form' : 'Add User'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border p-4 rounded-lg shadow-sm space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Name"
              className="border rounded-md p-2 w-full"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Username"
              className="border rounded-md p-2 w-full"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              required
            />
            <input
              type="email"
              placeholder="Email"
              className="border rounded-md p-2 w-full"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="border rounded-md p-2 w-full"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required={!editId}
            />
            <input
              type="password"
              placeholder="Repeat Password"
              className="border rounded-md p-2 w-full"
              value={form.repeatPassword}
              onChange={(e) => setForm({ ...form, repeatPassword: e.target.value })}
              required={!editId}
            />
            <select
              className="border rounded-md p-2 w-full"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              required
            >
              <option value="">Select Role</option>
              <option value="admin">Admin</option>
              <option value="franchisor">Franchisor</option>
              <option value="consumer">Consumer</option>
              <option value="regulator">Regulator</option>
              <option value="mediator">Mediator</option>
            </select>
          </div>
          {error && <p className="text-red-600">{error}</p>}
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            {editId ? 'Update' : 'Add'}
          </button>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow-sm text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Username</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={u.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{u.username}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3">{u.role}</td>
                <td className="p-3">
                  {u.status === 'aktif'
                    ? 'Active'
                    : u.status === 'tidak aktif'
                    ? 'Inactive'
                    : u.status === 'pending'
                    ? 'Pending'
                    : u.status}
                </td>
                <td className="p-3 space-x-2">
                  <button onClick={() => handleEdit(u)} className="text-blue-600 hover:underline">
                    Edit
                  </button>
                  {u.status === 'aktif' ? (
                    <button onClick={() => handleDelete(u.id)} className="text-red-600 hover:underline">
                      Deactivate
                    </button>
                  ) : (
                    <button onClick={() => handleActive(u.id)} className="text-green-600 hover:underline">
                      Activate
                    </button>
                  )}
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
