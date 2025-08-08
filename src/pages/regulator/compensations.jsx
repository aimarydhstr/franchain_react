import React, { useEffect, useState } from 'react';
import { getAllCompensation, updateCompensationStatus } from '../../services/compensation';

const VerifyCompensationsPage = () => {
  const [compensations, setCompensations] = useState([]);
  const [selectedCompensation, setSelectedCompensation] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await getAllCompensation();
    setCompensations(res.data);
  };

  const handleUpdateStatus = async (id, status) => {
    await updateCompensationStatus(id, status);
    setSelectedCompensation(null);
    loadData();
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Compensation Verification</h1>

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow-sm text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Consumer</th>
              <th className="p-3">Franchisee</th>
              <th className="p-3">Product</th>
              <th className="p-3">ChainTxId</th>
              <th className="p-3">Type</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Date</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {compensations.map((c, i) => (
              <tr key={c.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{c.complaint?.consumer?.name}</td>
                <td className="p-3">{c.complaint?.franchisee?.outletName}</td>
                <td className="p-3">{c.complaint?.transaction?.orders?.map((item) => `${item.product.name} x${item.qty}`).join(', ') || '-'}</td>
                <td className="p-3">{c.chainTxId ? c.chainTxId.slice(0, 16) + '...' : '-'}</td>
                <td className="p-3 capitalize">{c.type}</td>
                <td className="p-3">Rp {c.amount}</td>
                <td className="p-3">{new Date(c.createdAt).toLocaleDateString('en-US', { day: '2-digit', month: '2-digit', year: 'numeric' })}</td>
                <td className="p-3">{c.status}</td>
                <td className="p-3">
                  {c.status === 'pending' && (
                    <button
                      className="text-blue-600 hover:underline"
                      onClick={() => setSelectedCompensation(c)}
                    >
                      Verify
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {selectedCompensation && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 top-0">
          <div className="bg-white p-6 rounded-md max-w-xl w-full space-y-4 shadow-lg">
            <h2 className="text-lg font-bold">Compensation Details</h2>
            <div className="space-y-2 text-sm">
              <p><strong>Consumer:</strong> {selectedCompensation.complaint.consumer?.name}</p>
              <p><strong>Product:</strong> {selectedCompensation.complaint.transaction?.orders?.map((item) => `${item.product.name} x${item.qty}`).join(', ') || '-'}</p>
              <p><strong>Compensation Type:</strong> {selectedCompensation.type}</p>
              <p><strong>Amount:</strong> Rp {selectedCompensation.amount}</p>
              <p><strong>Compensation Description:</strong> {selectedCompensation.description || '-'}</p>
              <p><strong>Complaint:</strong> {selectedCompensation.complaint?.description || '-'}</p>
              <p><strong>Violation Type:</strong> {selectedCompensation.complaint?.violationType || '-'}</p>
              <p>
                <strong>Evidence:</strong>{' '}
                {selectedCompensation.complaint?.evidenceFile ? (
                  <a
                    href={'http://localhost:3000' + selectedCompensation.complaint.evidenceFile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                  >
                    Download Evidence
                  </a>
                ) : 'No file available'}
              </p>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <button
                onClick={() => handleUpdateStatus(selectedCompensation.id, 'rejected')}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Reject
              </button>
              <button
                onClick={() => handleUpdateStatus(selectedCompensation.id, 'approved')}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Approve
              </button>
              <button
                onClick={() => setSelectedCompensation(null)}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VerifyCompensationsPage;
