import React, { useEffect, useState } from 'react';
import { getDashboard } from '../../services/dashboard';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, PieChart, Pie, Cell
} from 'recharts';

const COLORS = ['#34d399', '#fbbf24', '#f87171'];

const AdminDashboard = () => {
  const [data, setData] = useState({
    users: {},
    userStatus: {},
    totalComplaints: 0,
    totalCompensations: 0,
    totalMediations: 0,
    totalTransactions: 0,
    complaintsPerMonth: [],
    compensationsPerMonth: [],
    transactionsPerMonth: []
  });

  useEffect(() => {
    getDashboard().then(res => setData(res.data)).catch(console.error);
  }, []);

  const userCount = (role) => data.users?.[role] || 0;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Admin Dashboard</h1>

      {/* Total Users */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {['franchisor', 'franchisee', 'consumer', 'regulator'].map(role => (
          <div key={role} className="bg-white p-4 rounded shadow">
            <h2 className="text-sm text-gray-500 capitalize">{role}</h2>
            <p className="text-3xl font-bold">{userCount(role)}</p>
          </div>
        ))}
      </div>

      {/* Total Counts */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-sm text-gray-500">Total Complaints</h2>
          <p className="text-3xl font-bold">{data.totalComplaints}</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-sm text-gray-500">Total Compensations</h2>
          <p className="text-3xl font-bold">{data.totalCompensations}</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-sm text-gray-500">Total Mediations</h2>
          <p className="text-3xl font-bold">{data.totalMediations}</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-sm text-gray-500">Total Transactions</h2>
          <p className="text-3xl font-bold">{data.totalTransactions}</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Complaints per month */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold text-center mb-2">Complaints Per Month</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data.complaintsPerMonth}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="total" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Transactions per month */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold text-center mb-2">Transactions Per Month</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data.transactionsPerMonth}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="total" stroke="#10b981" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Compensations per month */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold text-center mb-2">Compensations Per Month</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data.compensationsPerMonth}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="total" fill="#f97316" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* User Status Pie */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold text-center mb-2">User Status</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Active', value: data.userStatus.active || 0 },
                  { name: 'Pending', value: data.userStatus.pending || 0 },
                  { name: 'Inactive', value: data.userStatus.inactive || 0 }
                ]}
                dataKey="value"
                nameKey="name"
                cx="50%" cy="50%"
                outerRadius={80}
                label
              >
                {COLORS.map((color, index) => (
                  <Cell key={index} fill={color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
