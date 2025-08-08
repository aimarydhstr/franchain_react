import React, { useEffect, useState } from 'react';
import { getAllContract, approveContract, rejectContract } from '../../services/contract';
import { useAlert } from '../../contexts/AlertContext';
import dayjs from 'dayjs';

const ContractsApprovalPage = () => {
  const [contracts, setContracts] = useState([]);

  useEffect(() => {
    loadContracts();
  }, []);

  const loadContracts = async () => {
    try {
      const res = await getAllContract();
      setContracts(res.data);
    } catch (err) {
      console.error('Failed to load contracts:', err);
    }
  };

  const { showAlert } = useAlert();

  const handleApprove = async (id) => {
    if (!window.confirm('Approve this contract?')) return;
    await approveContract(id);
    showAlert('Contract approved successfully', 'success');
    loadContracts();
  };

  const handleReject = async (id) => {
    if (!window.confirm('Reject this contract?')) return;
    await rejectContract(id);
    showAlert('Contract rejected successfully', 'success');
    loadContracts();
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Contract Verification</h1>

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
              <th className="p-3">End Contract</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {contracts.map((c, i) => (
              <tr key={c.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{c.franchisor?.companyName || '-'}</td>
                <td className="p-3">{c.franchisee?.outletName || '-'}</td>
                <td className="p-3">{c.title}</td>
                <td className="p-3">{c.chainTxId ? c.chainTxId.slice(0, 16) + '...' : '-'}</td>
                <td className="p-3 capitalize">{c.status}</td>
                <td className="p-3">
                  {c.fileUrl ? (
                    <a
                      href={'http://localhost:3000' + c.fileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 underline"
                    >
                      Download File
                    </a>
                  ) : 'None'}
                </td>
                <td className="p-3">{dayjs(c.endDate).format('DD MMMM YYYY')}</td>
                <td className="p-3 space-x-2">
                  {c.status === 'draft' ? (
                    <>
                      <button onClick={() => handleApprove(c.id)} className="text-green-600 hover:underline">Approve</button>
                      <button onClick={() => handleReject(c.id)} className="text-red-600 hover:underline">Reject</button>
                    </>
                  ) : (
                    <span className="text-gray-500 italic">Already {c.status}</span>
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

export default ContractsApprovalPage;
