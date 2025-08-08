import React, { useEffect, useState } from 'react';
import { getAllBpsk } from '../../services/bpsk';

const BpskPage = () => {
  const [bpsks, setBpsks] = useState([]);

  useEffect(() => {
    getAllBpsk().then((res) => setBpsks(res.data));
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Panel BPSK</h1>
      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow-sm text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Nama</th>
              <th className="p-3">Keahlian</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {bpsks.map((b, i) => (
              <tr key={b.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{b.name}</td>
                <td className="p-3">{b.expertise}</td>
                <td className="p-3">{b.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BpskPage;