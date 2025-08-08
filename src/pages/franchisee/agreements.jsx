import React, { useEffect, useState } from 'react';
import { getAllAgreement } from '../../services/agreement';

const AgreementsPage = () => {
  const [agreements, setAgreements] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [agreementsRes, franchiseesRes] = await Promise.all([
      getAllAgreement(),
    ]);
    setAgreements(agreementsRes.data);
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">My Agreement</h1>

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow-sm text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Title</th>
              <th className="p-3">ChainTxId</th>
              <th className="p-3">Status</th>
              <th className="p-3">Document</th>
            </tr>
          </thead>
          <tbody>
            {agreements.map((a, i) => (
              <tr key={a.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{a.title}</td>
                <td className="p-3">{a.chainTxId ? a.chainTxId.slice(0, 16) + '...' : '-'}</td>
                <td className="p-3 capitalize">{a.status}</td>
                <td className="p-3">
                  {a.fileUrl ? (
                    <a
                      href={'http://localhost:3000' + a.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      Download File
                    </a>
                  ) : (
                    'No file available'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AgreementsPage;
