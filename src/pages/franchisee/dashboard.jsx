// src/pages/dashboard/FranchiseeDashboard.jsx
import React, { useEffect, useState } from 'react';
import { getDashboard } from '../../services/dashboard';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
  LineChart, Line
} from 'recharts';

const FranchiseeDashboard = () => {
  const [data, setData] = useState({
    totalTransactions: 0,
    totalComplaints: 0,
    totalCompensations: 0,
    complaintsPerMonth: [],
    transactionsPerMonth: [],
    compensationsPerMonth: []
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const res = await getDashboard();
      setData(res.data);
    } catch (err) {
      console.error('Failed to load franchisee dashboard data', err);
    }
  };

  const ChartBox = ({ title, dataKey, dataSet, type = 'bar', color = '#6366f1' }) => (
    <div className="bg-white border shadow p-4 rounded">
      <h2 className="text-lg text-center font-semibold mb-4">{title}</h2>
      {dataSet.length > 0 ? (
        <ResponsiveContainer width="100%" height={250}>
          {type === 'bar' ? (
            <BarChart data={dataSet}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey={dataKey} fill={color} />
            </BarChart>
          ) : (
            <LineChart data={dataSet}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={3} />
            </LineChart>
          )}
        </ResponsiveContainer>
      ) : (
        <p className="text-center text-gray-500">No data available.</p>
      )}
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Franchisee Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <h2 className="text-sm text-gray-500">Total Transactions</h2>
          <p className="text-3xl font-bold">{data.totalTransactions}</p>
        </div>
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <h2 className="text-sm text-gray-500">Total Complaints</h2>
          <p className="text-3xl font-bold">{data.totalComplaints}</p>
        </div>
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <h2 className="text-sm text-gray-500">Total Compensations</h2>
          <p className="text-3xl font-bold">{data.totalCompensations}</p>
        </div>
      </div>

      {/* Charts in grid 2 */}
      <ChartBox
          title="Transactions per Month"
          dataKey="total"
          dataSet={data.transactionsPerMonth}
          type="line"
          color="#3b82f6" // Blue
        />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ChartBox
          title="Complaints per Month"
          dataKey="total"
          dataSet={data.complaintsPerMonth}
          type="bar"
          color="#3b82f6" // Orange
        />
        
        <ChartBox
          title="Compensations per Month"
          dataKey="total"
          dataSet={data.compensationsPerMonth}
          type="bar"
          color="#8b5cf6" // Purple
        />
      </div>
    </div>
  );
};

export default FranchiseeDashboard;
