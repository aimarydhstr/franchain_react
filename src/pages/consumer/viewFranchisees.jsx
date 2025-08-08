import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getDataFranchisee } from '../../services/dataFranchisee';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
  LineChart, Line
} from 'recharts';
import { useNavigate } from 'react-router-dom';

const FranchiseePage = () => {
  const { id } = useParams();
  const [franchisees, setFranchisees] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (id) loadData();
  }, [id]);

  const loadData = async () => {
    try {
      const response = await getDataFranchisee(id);
      setFranchisees(response.data); 
    } catch (error) {
      console.error('Gagal memuat data franchisee:', error);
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

  if (!franchisees) {
    return (
      <div className="p-6">
        <p className="text-center text-gray-600">Loading franchisee data...</p>
      </div>
    );
  }

  return (
    <>
      <div className="p-6 space-y-8">
        <h1 className="text-2xl font-bold text-gray-800">Franchisee Detail</h1>

        <div key={franchisees.id} className="p-4 border rounded shadow-sm bg-white">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">{franchisees.outletName}</h2>
          <p className="text-sm text-gray-600 mb-1">
            <strong>Email:</strong> {franchisees.user?.email}
          </p>
          <p className="text-sm text-gray-600 mb-1">
            <strong>Franchisor:</strong> {franchisees.franchisor?.companyName} ({franchisees.franchisor?.verified === 'terverifikasi' ? 'Verified' : 'Not Verified'})
          </p>
          <p className="text-sm text-gray-600 mb-1">
            <strong>Audit Score:</strong> {franchisees.auditScore?.reputation || 'N/A'}
          </p>
          <p className="text-sm text-gray-600 mb-1">
            <strong>Agreement File ({franchisees.agreement?.title ?? 'N/A'}) :</strong>{' '}
            {franchisees.agreement?.fileUrl ? (
              <a
                href={'http://localhost:3000' + franchisees.agreement?.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                View File
              </a>
            ) : (
              'No File'
            )}
          </p>
        </div>
      </div>

      <div className="p-6 pt-0 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border rounded-lg p-4 shadow-sm">
            <h2 className="text-sm text-gray-500">Total Transactions</h2>
            <p className="text-3xl font-bold">{franchisees.dashboard.totalTransactions}</p>
          </div>
          <div className="bg-white border rounded-lg p-4 shadow-sm">
            <h2 className="text-sm text-gray-500">Total Complaints</h2>
            <p className="text-3xl font-bold">{franchisees.dashboard.totalComplaints}</p>
          </div>
          <div className="bg-white border rounded-lg p-4 shadow-sm">
            <h2 className="text-sm text-gray-500">Total Compensations</h2>
            <p className="text-3xl font-bold">{franchisees.dashboard.totalCompensations}</p>
          </div>
        </div>

        <ChartBox
          title="Transactions per Month"
          dataKey="total"
          dataSet={franchisees.dashboard.transactionsPerMonth}
          type="line"
          color="#3b82f6"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ChartBox
            title="Complaints per Month"
            dataKey="total"
            dataSet={franchisees.dashboard.complaintsPerMonth}
            type="bar"
            color="#f59e0b"
          />

          <ChartBox
            title="Compensations per Month"
            dataKey="total"
            dataSet={franchisees.dashboard.compensationsPerMonth}
            type="bar"
            color="#8b5cf6"
          />
        </div>

        <button
          className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
          onClick={() => navigate('/consumer/franchisees')}
        >
          Back
        </button>
      </div>
    </>
  );
};

export default FranchiseePage;
