import React, { useEffect, useState } from 'react';
import { getDashboard } from '../../services/dashboard';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
  PieChart, Pie, Cell
} from 'recharts';

const COLORS = ['#10b981', '#3b82f6', '#f97316', '#6366f1', '#f43f5e', '#8b5cf6', '#14b8a6'];

const FranchisorDashboard = () => {
  const [data, setData] = useState({
    totalFranchisees: 0,
    totalTransactions: 0,
    totalComplaints: 0,
    complaintsPerMonth: [],
    transactionsPerMonth: [],
    contractsByStatus: [],
    agreementsByStatus: [],
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const res = await getDashboard();
      setData(res.data);
    } catch (err) {
      console.error('Failed to fetch franchisor dashboard data', err);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Franchisor Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <h2 className="text-sm text-gray-500">Total Franchisees</h2>
          <p className="text-3xl font-bold">{data?.totalFranchisees ?? '-'}</p>
        </div>
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <h2 className="text-sm text-gray-500">Total Transactions</h2>
          <p className="text-3xl font-bold">{data?.totalTransactions ?? '-'}</p>
        </div>
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <h2 className="text-sm text-gray-500">Total Complaints</h2>
          <p className="text-3xl font-bold">{data?.totalComplaints ?? '-'}</p>
        </div>
      </div>

      {/* Chart Grid */}
      <div className="flex flex-col md:flex-row gap-6">

        {/* Transactions per Month */}
        <div className="bg-white shadow p-4 rounded flex-1">
          <h2 className="text-lg text-center font-semibold mb-4">Transactions per Month</h2>
          {data.transactionsPerMonth.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={data.transactionsPerMonth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="total" fill="#3b82f6" name="Transactions" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center">No data available</p>
          )}
        </div>

        {/* Pie Chart: Contracts by Status */}
        <div className="bg-white shadow p-4 rounded w-1/3">
          <h2 className="text-lg text-center font-semibold mb-4">All Contracts</h2>
          {data.contractsByStatus.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={data.contractsByStatus}
                  dataKey="value"
                  nameKey="status"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
                >
                  {data.contractsByStatus.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-center text-gray-500">No data available</p>
          )}
        </div>

      </div>
      <div className="flex flex-col md:flex-row gap-6">


        {/* Pie Chart: Contracts by Status */}
        <div className="bg-white shadow p-4 rounded w-1/3">
          <h2 className="text-lg text-center font-semibold mb-4">All Agreements</h2>
          {data.agreementsByStatus.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={data.agreementsByStatus}
                  dataKey="value"
                  nameKey="status"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
                >
                  {data.agreementsByStatus.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-center text-gray-500">No data available</p>
          )}
        </div>
        
        {/* Complaints per Month */}
        <div className="bg-white shadow p-4 rounded flex-1">
          <h2 className="text-lg text-center font-semibold mb-4">Complaints per Month</h2>
          {data.complaintsPerMonth.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={data.complaintsPerMonth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="total" fill="#f97316" name="Complaints" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center">No data available</p>
          )}
        </div>
        

      </div>
    </div>
  );
};

export default FranchisorDashboard;
