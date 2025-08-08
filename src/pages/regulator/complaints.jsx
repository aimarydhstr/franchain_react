import React, { useEffect, useState } from 'react';
import { getAllComplaint, verifyComplaint } from '../../services/complaint';

const RegulatorComplaintVerify = () => {
  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [penalty, setPenalty] = useState('');
  const [showCompensationForm, setShowCompensationForm] = useState(false);
  const [compensationForm, setCompensationForm] = useState({
    type: '',
    amount: '',
    description: ''
  });

  useEffect(() => {
    loadComplaints();
  }, []);

  const loadComplaints = async () => {
    const res = await getAllComplaint();
    setComplaints(res.data);
  };

  const handleVerify = async (status) => {
    if (!selectedComplaint) return;

    const isResolved = status === 'resolved';

    await verifyComplaint(selectedComplaint.id, {
      status,
      penalty: isResolved ? penalty || 0 : 0,
      compensationType: isResolved ? compensationForm.type : undefined,
      compensationAmount: isResolved ? compensationForm.amount : undefined,
      compensationDescription: isResolved ? compensationForm.description : undefined
    });

    setSelectedComplaint(null);
    setPenalty('');
    setShowCompensationForm(false);
    setCompensationForm({ type: '', amount: '', description: '' });
    loadComplaints();
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Complaint Verification</h1>

      {selectedComplaint && (
        <div className="bg-white border rounded p-4 shadow space-y-3 max-w-xl">
          <h2 className="text-lg font-semibold">Complaint Details</h2>
          <p><strong>Consumer:</strong> {selectedComplaint.consumer?.name}</p>
          <p><strong>Franchisee:</strong> {selectedComplaint.franchisee?.outletName}</p>
          <p><strong>Product:</strong> {selectedComplaint.transaction?.orders?.map((item) => `${item.product.name} x${item.qty}`).join(', ') || '-'}</p>
          <p><strong>ChainTxId:</strong> {selectedComplaint.chainTxId ? selectedComplaint.chainTxId.slice(0, 16) + '...' : '-'}</p>
          <p><strong>Complaint:</strong> {selectedComplaint.description}</p>
          <p><strong>Violation Type:</strong> {selectedComplaint.violationType}</p>
          <p><strong>Status:</strong> {selectedComplaint.status}</p>
          <p><strong>Evidence:</strong> {selectedComplaint.evidenceFile ? (
            <a href={`http://localhost:3000${selectedComplaint.evidenceFile}`} target="_blank" rel="noreferrer" className="text-blue-600 underline">
              View Evidence
            </a>
          ) : 'No file'}</p>

          {selectedComplaint.clarification && (
            <div className='space-y-3 bg-blue-100 p-3 my-3'>
              <h3 className="font-bold">Franchisee Clarification</h3>
              <p>{selectedComplaint.clarification.text}</p>
              {selectedComplaint.clarification.fileUrl && (
                <>Evidence: <a href={`http://localhost:3000${selectedComplaint.clarification.fileUrl}`} target="_blank" rel="noreferrer" className="text-blue-600 underline">
                  View Clarification
                </a></>
              )}
            </div>
          )}

          {selectedComplaint.status === 'open' && (
            <div className="space-y-3 mt-4">
              <div>
                <label className="block text-sm font-medium mb-1">Penalty (if approved)</label>
                <input
                  type="number"
                  value={penalty}
                  onChange={(e) => setPenalty(e.target.value)}
                  className="border rounded-md p-2 w-full"
                  placeholder="Rp"
                />
              </div>

              {!showCompensationForm ? (
                <div className="flex space-x-2">
                  <button
                    onClick={() => setShowCompensationForm(true)}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    Approve Complaint
                  </button>
                  <button
                    onClick={() => handleVerify('escalated')}
                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                  >
                    Reject / Escalate
                  </button>
                  <button
                    onClick={() => setSelectedComplaint(null)}
                    className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <div className="bg-blue-50 p-4 rounded border mt-4 space-y-3">
                  <h3 className="font-semibold">Compensation Form</h3>

                  {selectedComplaint.compensation ? (
                    <>
                      <div>
                        <label className="block text-sm font-medium mb-1">Compensation Type</label>
                        <input
                          type="text"
                          value={selectedComplaint.compensation.type}
                          disabled
                          className="border rounded-md p-2 w-full bg-gray-100"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Amount</label>
                        <input
                          type="number"
                          value={selectedComplaint.compensation.amount}
                          disabled
                          className="border rounded-md p-2 w-full bg-gray-100"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">Description</label>
                        <textarea
                          value={selectedComplaint.compensation.description}
                          disabled
                          className="border rounded-md p-2 w-full bg-gray-100"
                        />
                      </div>
                      <p className="text-sm text-gray-500">Compensation has already been provided.</p>
                    </>
                  ) : (
                    <>
                      <div>
                        <label className="block text-sm font-medium mb-1">Compensation Type</label>
                        <select
                          className="border rounded-md p-2 w-full"
                          value={compensationForm.type}
                          onChange={(e) => setCompensationForm({ ...compensationForm, type: e.target.value })}
                          required
                        >
                          <option value="">-- Select --</option>
                          <option value="refund">Refund</option>
                          <option value="discount">Discount</option>
                          <option value="voucher">Voucher</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-1">Amount</label>
                        <input
                          type="number"
                          className="border rounded-md p-2 w-full"
                          value={compensationForm.amount}
                          onChange={(e) => setCompensationForm({ ...compensationForm, amount: e.target.value })}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-1">Description</label>
                        <textarea
                          className="border rounded-md p-2 w-full"
                          value={compensationForm.description}
                          onChange={(e) => setCompensationForm({ ...compensationForm, description: e.target.value })}
                        />
                      </div>
                    </>
                  )}

                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleVerify('resolved')}
                      className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                    >
                      Submit & Approve
                    </button>
                    <button
                      onClick={() => setShowCompensationForm(false)}
                      className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded shadow-sm text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Consumer</th>
              <th className="p-3">Franchisee</th>
              <th className="p-3">Product</th>
              <th className="p-3">ChainTxId</th>
              <th className="p-3">Violation</th>
              <th className="p-3">Date</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((c, i) => (
              <tr key={c.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{c.consumer?.name}</td>
                <td className="p-3">{c.franchisee?.outletName}</td>
                <td className="p-3">{c.transaction?.orders?.map((item) => `${item.product.name} x${item.qty}`).join(', ') || '-'}</td>
                <td className="p-3">{c.chainTxId ? c.chainTxId.slice(0, 16) + '...' : '-'}</td>
                <td className="p-3">{c.violationType}</td>
                <td className="p-3">{new Date(c.createdAt).toLocaleString('en-US', { day: '2-digit', month: '2-digit', year: 'numeric' })}</td>
                <td className="p-3 capitalize">{c.status}</td>
                <td className="p-3">
                  <button onClick={() => setSelectedComplaint(c)} className="text-blue-600 hover:underline">
                    Detail
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RegulatorComplaintVerify;
