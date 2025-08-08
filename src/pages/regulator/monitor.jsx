import React, { useEffect, useState } from 'react';
import { getMonitor } from '../../services/monitor';

const MonitorPage = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getMonitor().then((res) => setStats(res.data));
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Real-time Monitoring</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <h2 className="text-sm text-gray-500">Total Transaksi</h2>
          <p className="text-3xl font-bold">{stats?.totalTransactions ?? '-'}</p>
        </div>
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <h2 className="text-sm text-gray-500">Pengaduan Aktif</h2>
          <p className="text-3xl font-bold">{stats?.activeComplaints ?? '-'}</p>
        </div>
        <div className="bg-white border rounded-lg p-4 shadow-sm">
          <h2 className="text-sm text-gray-500">Franchisee Terverifikasi</h2>
          <p className="text-3xl font-bold">{stats?.verifiedFranchisee ?? '-'}</p>
        </div>
      </div>
    </div>
  );
};

export default MonitorPage;