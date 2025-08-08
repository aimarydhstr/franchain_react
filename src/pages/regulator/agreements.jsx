import React, { useEffect, useState } from 'react';
import { getAllAgreement, approveAgreement, rejectAgreement } from '../../services/agreement';

const AgreementsApprovalPage = () => {
  const [agreements, setAgreements] = useState([]);

  useEffect(() => {
    loadAgreements();
  }, []);

  const loadAgreements = async () => {
    try {
      const res = await getAllAgreement();
      setAgreements(res.data);
    } catch (err) {
      console.error('Failed to load agreements:', err);
    }
  };

  const handleApprove = async (id) => {
    if (!window.confirm('Approve this agreement?')) return;
    await approveAgreement(id);
    loadAgreements();
  };

  const handleReject = async (id) => {
    if (!window.confirm('Reject this agreement?')) return;
    await rejectAgreement(id);
    loadAgreements();
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Agreement Verification</h1>

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow-sm text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Franchisor</th>
              <th className="p-3">Franchisee</th>
              <th className="p-3">Title</th>
              <th className="p-3">ChainTxId</th>
              <th className="p-3">Status</th>
              <th className="p-3">File</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {agreements.map((a, i) => (
              <tr key={a.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{a.franchisor?.companyName || '-'}</td>
                <td className="p-3">{a.franchisee?.outletName || '-'}</td>
                <td className="p-3">{a.title || '-'}</td>
                <td className="p-3">{a.chainTxId ? a.chainTxId.slice(0, 16) + '...' : '-'}</td>
                <td className="p-3 capitalize">{a.status}</td>
                <td className="p-3">
                  {a.fileUrl ? (
                    <a href={'http://localhost:3000' + a.fileUrl} target="_blank" rel="noreferrer" className="text-blue-600 underline">Download File</a>
                  ) : 'No file'}
                </td>
                <td className="p-3 space-x-2">
                  {a.status === 'pending' ? (
                    <>
                      <button onClick={() => handleApprove(a.id)} className="text-green-600 hover:underline">Approve</button>
                      <button onClick={() => handleReject(a.id)} className="text-red-600 hover:underline">Reject</button>
                    </>
                  ) : (
                    <span className="text-gray-500 italic">Already {a.status}</span>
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

export default AgreementsApprovalPage;
