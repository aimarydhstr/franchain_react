import React, { useEffect, useState } from 'react';
import { getDashboard } from '../../services/dashboard';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, LineChart, Line, PieChart, Pie, Cell
} from 'recharts';

const COLORS = ['#60a5fa', '#34d399', '#f87171', '#fbbf24', '#a78bfa'];

const MediatorDashboard = () => {
  const [data, setData] = useState({
    totalHandledComplaints: 0,
    totalMediations: 0,
    completedMediations: 0,
    mediationsPerMonth: [],
    complaintsPerMonth: [],
    compensationsPerMonth: [],
    mediationPie: []
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const res = await getDashboard();
      setData(res.data);
    } catch (err) {
      console.error('Failed to fetch mediator dashboard data', err);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Mediator Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-sm text-gray-500">Handled Complaints</h2>
          <p className="text-3xl font-bold">{data.totalHandledComplaints}</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-sm text-gray-500">Total Mediations</h2>
          <p className="text-3xl font-bold">{data.totalMediations}</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-sm text-gray-500">Completed Mediations</h2>
          <p className="text-3xl font-bold">{data.completedMediations}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Mediations per Month */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold text-center mb-4">Mediations per Month</h2>
          {data.mediationsPerMonth.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.mediationsPerMonth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="total" fill="#60a5fa" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-center text-gray-500">No mediation data yet.</p>
          )}
        </div>

        {/* Complaints per Month */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold text-center mb-4">Handled Complaints per Month</h2>
          {data.complaintsPerMonth.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.complaintsPerMonth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="total" fill="#f87171" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-center text-gray-500">No complaint data yet.</p>
          )}
        </div>

        {/* Compensations per Month */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold text-center mb-4">Handled Compensations per Month</h2>
          {data.compensationsPerMonth.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data.compensationsPerMonth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="total" stroke="#34d399" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-center text-gray-500">No compensation data yet.</p>
          )}
        </div>

        {/* Mediation This Month Pie */}
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold text-center mb-4">All Mediations</h2>
          {data.mediationPie.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={data.mediationPie}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  label
                >
                  {data.mediationPie.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-center text-gray-500">No data this month.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MediatorDashboard;
