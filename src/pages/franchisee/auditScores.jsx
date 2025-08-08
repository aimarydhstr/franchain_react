import React, { useEffect, useState } from 'react';
import { getAllAuditScore } from '../../services/audit_score';

const AuditScores = () => {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await getAllAuditScore();
    setReports(res.data);
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Weekly Franchisee Reputation Report</h1>

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded shadow-sm text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Franchisee</th>
              <th className="p-3">ChainTxId</th>
              <th className="p-3">Score</th>
              <th className="p-3">Reputation</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r, i) => (
              <tr key={r.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{r.franchisee?.outletName}</td>
                <td className="p-3">{r.chainTxId ? r.chainTxId.slice(0, 16) + '...' : '-'}</td>
                <td className="p-3">{r.score.toFixed(2)}</td>
                <td className="p-3">{r.reputation}</td>
                <td className="p-3">{new Date(r.calculatedAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AuditScores;
