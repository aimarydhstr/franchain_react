import React, { useState } from 'react';
import axios from '../api/axios';
import { jwtDecode } from 'jwt-decode';

const Register = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    repeatPassword: '',
    role: ''
  });

  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.repeatPassword) {
      return setError('Password and Repeat Password do not match');
    }

    try {
      const payload = {
        name: form.name,
        email: form.email,
        username: form.username,
        password: form.password,
        role: form.role
      };

      const res = await axios.post('/api/register', payload);

      if (res.data.token) {
        const user = jwtDecode(res.data.token);
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('role', user.role);
        localStorage.setItem('status', user.status);
  
        if (user.role === 'franchisor' && user.status === 'pending') {
          return (window.location.href = `/franchisor/profile`);
        }
      }

      window.location.href = `/`;
      
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Create Your Account</h2>
        {error && <p className="text-red-600 mb-4 text-sm">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold">Name</label>
            <input
              type="text"
              className="w-full border p-2 rounded mt-1"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold">Email</label>
            <input
              type="email"
              className="w-full border p-2 rounded mt-1"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold">Username</label>
            <input
              type="text"
              className="w-full border p-2 rounded mt-1"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold">Password</label>
            <input
              type="password"
              className="w-full border p-2 rounded mt-1"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold">Repeat Password</label>
            <input
              type="password"
              className="w-full border p-2 rounded mt-1"
              value={form.repeatPassword}
              onChange={(e) => setForm({ ...form, repeatPassword: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-semibold">Role</label>
            <select
              className="w-full border p-2 rounded mt-1"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              required
            >
              <option value="">Select Role</option>
              <option value="franchisor">Franchisor</option>
              <option value="consumer">Consumer</option>
              <option value="regulator">Regulator</option>
              <option value="mediator">Mediator</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
          >
            Register
          </button>
        </form>
        <p className="mt-4 text-center text-sm">
          Already have an account?{' '}
          <a href="/" className="text-blue-600 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;
