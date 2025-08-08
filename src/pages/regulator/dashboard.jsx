import React, { useEffect, useState } from 'react';
import { getDashboard } from '../../services/dashboard';
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';

const COLORS = ['#10b981', '#facc15', '#f87171'];

const RegulatorDashboard = () => {
  const [data, setData] = useState({
    totalComplaints: 0,
    totalCompensations: 0,
    totalMediations: 0,
    complaintStatusStats: [],
    compensationStats: [],
    mediationStats: []
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const res = await getDashboard();
      setData(res.data);
    } catch (err) {
      console.error('Failed to fetch dashboard data', err);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Regulator Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        {/* Pie Chart Complaint Status */}
        <div className="bg-white mt-6 rounded shadow p-4 flex-1">
          <h2 className="text-lg font-semibold text-center mb-4">Complaint Status Distribution</h2>
          {data.complaintStatusStats.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  dataKey="value"
                  data={data.complaintStatusStats}
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  fill="#8884d8"
                  label
                >
                  {data.complaintStatusStats.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-center text-gray-500">No complaint status data available.</p>
          )}
        </div>

        {/* Compensation Bar Chart */}
        <div className="bg-white mt-6 rounded shadow p-4 flex-1">
          <h2 className="text-lg font-semibold text-center mb-4">Monthly Compensation Reports</h2>
          {data.compensationStats.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.compensationStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="total" fill="#4ade80" name="Compensations" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-center text-gray-500">No compensation data available.</p>
          )}
        </div>

      </div>

      {/* Mediation Bar Chart */}
      <div className="bg-white mt-6 rounded shadow p-4">
        <h2 className="text-lg font-semibold text-center mb-4">Monthly Mediation Reports</h2>
        {data.mediationStats.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.mediationStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="total" fill="#60a5fa" name="Mediations" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-center text-gray-500">No mediation data available.</p>
        )}
      </div>
    </div>
  );
};

export default RegulatorDashboard;
