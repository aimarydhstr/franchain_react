import React, { useEffect, useState } from 'react';
import { getAllAudit } from '../../services/audit';

const AuditsPage = () => {
  const [audits, setAudits] = useState([]);

  useEffect(() => {
    getAllAudit().then((res) => setAudits(res.data));
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Audit Franchisee</h1>
      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow-sm text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Franchisee</th>
              <th className="p-3">Tanggal</th>
              <th className="p-3">Catatan</th>
            </tr>
          </thead>
          <tbody>
            {audits.map((a, i) => (
              <tr key={a.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{a.franchisee?.name ?? '-'}</td>
                <td className="p-3">{a.date}</td>
                <td className="p-3">{a.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AuditsPage;