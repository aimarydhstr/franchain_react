import React, { useEffect, useState } from 'react';
import { getUnverifiedFranchisor, approveFranchisor, rejectFranchisor } from '../../services/franchisor';

const FranchisorPage = () => {
  const [franchisors, setFranchisors] = useState([]);

  useEffect(() => {
    loadFranchisors();
  }, []);

  const loadFranchisors = async () => {
    const res = await getUnverifiedFranchisor();
    setFranchisors(res.data);
  };

  const handleApprove = async (id) => {
    await approveFranchisor(id);
    loadFranchisors();
  };

  const handleReject = async (id) => {
    await rejectFranchisor(id);
    loadFranchisors();
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Franchisor Verification</h1>
      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow-sm text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Franchisor</th>
              <th className="p-3">NPWP</th>
              <th className="p-3">NIB</th>
              <th className="p-3">Financial Report</th>
              <th className="p-3">FileHash</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {franchisors.map((a, i) => (
              <tr key={a.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{a.user.name}</td>
                <td className="p-3">{a.npwp}</td>
                <td className="p-3">{a.nib}</td>
                <td className="p-3">
                  <a
                    href={'http://localhost:3000' + a.financialFile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block underline text-blue-700"
                  >
                    View Financial Report
                  </a>
                </td>
                <td className="p-3">{a.ipfsHash ? a.ipfsHash.slice(0, 16) + '...' : '-'}</td>
                <td className="p-3">{a.verified === 'pending' ? 'Pending' : 'Verified'}</td>
                <td className="p-3 space-x-2">
                  {a.verified === 'pending' && (
                    <>
                      <button onClick={() => handleApprove(a.id)} className="text-green-600 hover:underline">
                        Approve
                      </button>

                      <button onClick={() => handleReject(a.id)} className="text-red-600 hover:underline ml-4">
                        Reject
                      </button>
                    </>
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

export default FranchisorPage;
