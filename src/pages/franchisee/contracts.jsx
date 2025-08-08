import React, { useEffect, useState } from 'react';
import { getAllContract } from '../../services/contract';
import dayjs from 'dayjs';

const ContractsPage = () => {
  const [contracts, setContracts] = useState([]);

  useEffect(() => {
    loadContracts();
  }, []);

  const loadContracts = async () => {
    const res = await getAllContract();
    setContracts(res.data);
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">My Contract</h1>

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow-sm text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Title</th>
              <th className="p-3">ChainTxId</th>
              <th className="p-3">End Date</th>
              <th className="p-3">Status</th>
              <th className="p-3">File</th>
            </tr>
          </thead>
          <tbody>
            {contracts.map((c, i) => (
              <tr key={c.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{c.title}</td>
                <td className="p-3">{c.chainTxId ? c.chainTxId.slice(0, 16) + '...' : '-'}</td>
                <td className="p-3">{dayjs(c.endDate).format('DD MMMM YYYY')}</td>
                <td className="p-3">{c.status}</td>
                <td className="p-3">
                  {c.fileUrl ? (
                    <a
                      href={'http://localhost:3000' + c.fileUrl}
                      className="text-blue-600 hover:underline"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Download File
                    </a>
                  ) : (
                    'None'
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

export default ContractsPage;
