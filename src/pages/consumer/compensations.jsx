import React, { useEffect, useState } from 'react';
import { getAllCompensation } from '../../services/compensation';

const ConsumerCompensation = () => {
  const [refunds, setRefunds] = useState([]);

  useEffect(() => {
    getAllCompensation().then((res) => setRefunds(res.data));
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Compensations</h1>
      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow-sm text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Franchisee</th>
              <th className="p-3">ChainTxId</th>
              <th className="p-3">Type</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Status</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {refunds.map((r, i) => (
              <tr key={r.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{r.complaint?.franchisee?.outletName}</td>
                <td className="p-3">{r.chainTxId ? r.chainTxId.slice(0, 16) + '...' : '-'}</td>
                <td className="p-3">{r.type}</td>
                <td className="p-3">Rp. {r.amount}</td>
                <td className="p-3 capitalize">{r.status}</td>
                <td className="p-3">{r.createdAt?.split('T')[0]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ConsumerCompensation;
