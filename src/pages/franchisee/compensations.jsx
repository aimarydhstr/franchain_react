import React, { useEffect, useState } from 'react';
import { getAllCompensation } from '../../services/compensation';
import { useNavigate } from 'react-router-dom';

const FranchiseeCompensation = () => {
  const [compensations, setCompensations] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getAllCompensation().then((res) => setCompensations(res.data));
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Compensation Management</h1>
      <button
        onClick={() => navigate('/franchisee/compensations/list')}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        Add Compensation
      </button>
      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow-sm text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Consumer</th>
              <th className="p-3">ChainTxId</th>
              <th className="p-3">Type</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Status</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {compensations.map((r, i) => (
              <tr key={r.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{r.complaint?.consumer?.name}</td>
                <td className="p-3">{r.chainTxId ? r.chainTxId.slice(0, 16) + '...' : '-'}</td>
                <td className="p-3">{r.type}</td>
                <td className="p-3">Rp. {r.amount}</td>
                <td className="p-3">{r.status}</td>
                <td className="p-3">{new Date(r.createdAt).toLocaleString('en-US', { day: '2-digit', month: '2-digit', year: 'numeric' })}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FranchiseeCompensation;
