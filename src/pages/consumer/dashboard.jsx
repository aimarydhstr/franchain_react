import React, { useEffect, useState } from 'react';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { getDashboard } from '../../services/dashboard';

const ConsumerDashboard = () => {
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
      console.error('Failed to fetch statistics', err);
    }
  };

  const renderChart = (title, chartData, type = 'bar') => (
    <div className="bg-white shadow p-4 rounded">
      <h2 className="text-lg text-center font-semibold mb-4">{title}</h2>
      {chartData.length > 0 ? (
        <ResponsiveContainer width="100%" height={250}>
          {type === 'bar' ? (
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="total" fill="#8884d8" />
            </BarChart>
          ) : (
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Line dataKey="total" stroke="#82ca9d" />
            </LineChart>
          )}
        </ResponsiveContainer>
      ) : (
        <p className="text-gray-500 text-center">No data available</p>
      )}
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Consumer Dashboard</h1>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <h2 className="text-sm text-gray-500">My Transactions</h2>
          <p className="text-3xl font-bold">{data?.totalTransactions ?? '-'}</p>
        </div>
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <h2 className="text-sm text-gray-500">Total Complaints</h2>
          <p className="text-3xl font-bold">{data?.totalComplaints ?? '-'}</p>
        </div>
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <h2 className="text-sm text-gray-500">Total Compensations</h2>
          <p className="text-3xl font-bold">{data?.totalCompensations ?? '-'}</p>
        </div>
      </div>

      {/* Charts grid */}
      {renderChart('Monthly Transactions', data.transactionsPerMonth, 'line')}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {renderChart('Monthly Complaints', data.complaintsPerMonth, 'bar')}
        {renderChart('Monthly Compensations', data.compensationsPerMonth, 'bar')}
      </div>
    </div>
  );
};

export default ConsumerDashboard;
