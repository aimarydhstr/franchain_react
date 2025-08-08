import React, { useEffect, useState } from 'react';
import {
  getAllFranchisee,
  createFranchisee,
  updateFranchisee,
  disableFranchisee
} from '../../services/franchisee';

const FranchiseeList = () => {
  const [data, setData] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    repeatPassword: '',
    outletCode: '',
    location: ''
  });
  const [editing, setEditing] = useState(null);

  const loadData = async () => {
    const res = await getAllFranchisee();
    setData(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const resetForm = () => {
    setForm({
      name: '',
      username: '',
      email: '',
      password: '',
      repeatPassword: '',
      outletCode: '',
      location: ''
    });
    setEditing(null);
    setShowForm(false);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!editing && form.password !== form.repeatPassword) {
      alert('Password and Repeat Password do not match');
      return;
    }

    if (editing) {
      await updateFranchisee(editing.id, form);
    } else {
      await createFranchisee(form);
    }

    resetForm();
    loadData();
  };

  const handleEdit = (item) => {
    setForm({
      ...item.user,
      outletCode: item.outletCode,
      location: item.location,
      password: '',
      repeatPassword: ''
    });
    setEditing(item);
    setShowForm(true);
  };

  const handleDisable = async (id) => {
    await disableFranchisee(id);
    loadData();
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Franchisee Management</h1>

      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Add Franchisee
        </button>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded p-4 space-y-4 shadow-sm max-w-xl">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" name="name" id="name" value={form.name} onChange={handleChange} required className="w-full border p-2 rounded" />
          </div>

          {!editing && (
            <>
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
                <input type="text" name="username" id="username" value={form.username} onChange={handleChange} required className="w-full border p-2 rounded" />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                <input type="password" name="password" id="password" value={form.password} onChange={handleChange} required className="w-full border p-2 rounded" />
              </div>

              <div>
                <label htmlFor="repeatPassword" className="block text-sm font-medium text-gray-700">Repeat Password</label>
                <input type="password" name="repeatPassword" id="repeatPassword" value={form.repeatPassword} onChange={handleChange} required className="w-full border p-2 rounded" />
              </div>
            </>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" name="email" id="email" value={form.email} onChange={handleChange} required className="w-full border p-2 rounded" />
          </div>

          <div>
            <label htmlFor="outletCode" className="block text-sm font-medium text-gray-700">Outlet Code</label>
            <input type="text" name="outletCode" id="outletCode" value={form.outletCode} onChange={handleChange} required className="w-full border p-2 rounded" />
          </div>

          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
            <input type="text" name="location" id="location" value={form.location} onChange={handleChange} required className="w-full border p-2 rounded" />
          </div>

          <div className="flex space-x-2">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
              {editing ? 'Update Franchisee' : 'Add Franchisee'}
            </button>
            <button type="button" onClick={resetForm} className="bg-gray-500 text-white px-4 py-2 rounded">
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full bg-white shadow-sm rounded mt-6 text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Outlet</th>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={item.id} className="border-t">
                <td className="p-3">{index + 1}</td>
                <td className="p-3">{item.outletCode}</td>
                <td className="p-3">{item.user.name}</td>
                <td className="p-3">{item.user.email}</td>
                <td className="p-3">{item.active ? 'Active' : 'Inactive'}</td>
                <td className="p-3 space-x-2">
                  <button onClick={() => handleEdit(item)} className="text-blue-600 hover:underline">Edit</button>
                  {item.active && (
                    <button onClick={() => handleDisable(item.id)} className="text-red-600 hover:underline">Disable</button>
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

export default FranchiseeList;
