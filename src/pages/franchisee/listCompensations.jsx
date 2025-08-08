import React, { useEffect, useState } from 'react';
import { getListCompensation, createCompensation } from '../../services/compensation';
import { useNavigate } from 'react-router-dom';

const FranchiseeCompensation = () => {
  const [compensations, setCompensations] = useState([]);
  const [selectedComplaintId, setSelectedComplaintId] = useState(null);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    type: '',
    amount: '',
    description: ''
  });

  useEffect(() => {
    loadCompensations();
  }, []);

  const loadCompensations = async () => {
    const res = await getListCompensation();
    setCompensations(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedComplaintId) return;

    await createCompensation(selectedComplaintId, form);
    setForm({ type: '', amount: '', description: '' });
    setSelectedComplaintId(null);
    navigate('/franchisee/compensations');
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Choose Transaction to Provide Compensation</h1>

      {selectedComplaintId && (
        <form onSubmit={handleSubmit} className="bg-white border p-4 rounded shadow-sm space-y-4 max-w-xl">
          <h2 className="text-lg font-semibold">Provide Compensation</h2>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">Compensation Type</label>
              <select
                className="border rounded-md p-2 w-full"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                required
              >
                <option value="">-- Select --</option>
                <option value="refund">Refund</option>
                <option value="voucher">Voucher</option>
                <option value="discount">Discount</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Amount (Rp)</label>
              <input
                type="number"
                className="border rounded-md p-2 w-full"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                className="border rounded-md p-2 w-full"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>
          </div>
          <div className="flex space-x-2">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Save Compensation
            </button>
            <button
              type="button"
              onClick={() => {
                setForm({ type: '', amount: '', description: '' });
                setSelectedComplaintId(null);
              }}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow-sm text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Consumer</th>
              <th className="p-3">Product</th>
              <th className="p-3">ChainTxId</th>
              <th className="p-3">Violation</th>
              <th className="p-3">Complaint</th>
              <th className="p-3">Evidence</th>
              <th className="p-3">Status</th>
              <th className="p-3">Date</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {compensations.map((r, i) => (
              <tr key={r.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{r.consumer?.name}</td>
                <td className="p-3">{r.transaction?.orders?.map((item) => `${item.product.name} x${item.qty}`).join(', ') || '-'}</td>
                <td className="p-3">{r.transaction?.chainTxId ? r.transaction.chainTxId.slice(0, 16) + '...' : '-'}</td>
                <td className="p-3">{r.violationType}</td>
                <td className="p-3">{r.description}</td>
                <td className="p-3">
                  {r.evidenceFile ? (
                    <a
                      href={'http://localhost:3000' + r.evidenceFile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      Download File
                    </a>
                  ) : (
                    'No file'
                  )}
                </td>
                <td className="p-3">{r.status}</td>
                <td className="p-3">{new Date(r.createdAt).toLocaleString('en-US', { day: '2-digit', month: '2-digit', year: 'numeric' })}</td>
                <td className="p-3">
                  {r.status === 'open' && (
                    <button
                      onClick={() => setSelectedComplaintId(r.id)}
                      className="text-blue-600 hover:underline"
                    >
                      Give Compensation
                    </button>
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

export default FranchiseeCompensation;
