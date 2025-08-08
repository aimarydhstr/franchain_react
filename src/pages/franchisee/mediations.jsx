import React, { useEffect, useState } from 'react';
import { getAllMediation } from '../../services/mediation';
import dayjs from 'dayjs';

const MediationPage = () => {
  const [mediations, setMediations] = useState([]);

  useEffect(() => {
    loadMediations();
  }, []);

  const loadMediations = async () => {
    try {
      const res = await getAllMediation();
      setMediations(res.data);
    } catch (err) {
      console.error('Failed to load mediations:', err);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Complaint Mediation</h1>

      <div className="overflow-x-auto">
        <table className="w-full bg-white text-sm rounded shadow-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Consumer</th>
              <th className="p-3">ChainTxId</th>
              <th className="p-3">Complaint</th>
              <th className="p-3">Franchise</th>
              <th className="p-3">Schedule</th>
              <th className="p-3">Location</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {mediations.map((m, i) => (
              <tr key={m.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{m.complaint?. consumer?.name}</td>
                <td className="p-3">{m.chainTxId ? m.chainTxId.slice(0, 16) + '...' : '-'}</td>
                <td className="p-3">{m.complaint?.description}</td>
                <td className="p-3">{m.complaint?.franchisee?.outletName}</td>
                <td className="p-3">{dayjs(m.schedule).format('MM/DD/YYYY HH:mm')}</td>
                <td className="p-3">{m.location}</td>
                <td className="p-3 capitalize">{m.status}</td>
                <td className="p-3 space-x-2">
                  { m.verdictFile && (
                      <a
                        href={`http://localhost:3000${m.verdictFile}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 underline"
                      >
                        View Verdict
                      </a>
                    )
                  }
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MediationPage;
