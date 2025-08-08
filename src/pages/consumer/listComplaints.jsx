import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  getListComplaint,
  createComplaint
} from '../../services/complaint';
import { useAlert } from '../../contexts/AlertContext';

const ConsumerComplaintPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [formVisible, setFormVisible] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    transactionId: '',
    description: '',
    violationType: '',
    evidenceFile: null
  });

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    const res = await getListComplaint();
    setTransactions(res.data);
  };

  const handleComplaintClick = (t) => {
    setFormVisible(true);
    setSelectedTransaction(t);
    setForm({
      transactionId: t.id,
      description: '',
      violationType: '',
      evidenceFile: null
    });
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({
      ...form,
      [name]: files ? files[0] : value
    });
  };

  const { showAlert } = useAlert();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('transactionId', form.transactionId);
    formData.append('description', form.description);
    formData.append('violationType', form.violationType);
    if (form.evidenceFile) {
      formData.append('evidenceFile', form.evidenceFile);
    }

    try {
      const res = await createComplaint(formData);
      setForm({ transactionId: '', description: '', violationType: '', evidenceFile: null });
      setFormVisible(false);
      setSelectedTransaction(null);
      showAlert(res.message || 'Complaint submitted successfully', 'success');
      navigate('/consumer/complaints');
    } catch (err) {
      showAlert(err.response?.data?.error || err.response?.data?.message || 'An error occurred while submitting', 'error');
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">My Transactions</h1>

      {formVisible && selectedTransaction && (
        <div className="bg-white border p-4 rounded-lg shadow-sm max-w-xl">
          <h2 className="text-lg font-medium mb-4 border-b pb-2">
            Submit Complaint for: {selectedTransaction.productName}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">
            <div>
              <label className="block text-sm font-medium mb-1">Violation Type</label>
              <select
                className="border p-2 rounded w-full"
                name="violationType"
                value={form.violationType}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option value="expired">Expired</option>
                <option value="bad_quality">Bad Quality</option>
                <option value="late">Late Delivery</option>
                <option value="halal">Halal Certified</option>
                <option value="incomplete">Incomplete</option>
                <option value="others">Others</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                className="border p-2 rounded w-full"
                rows={3}
                name="description"
                value={form.description}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Upload Evidence</label>
              <input
                type="file"
                name="evidenceFile"
                accept="image/*,.pdf"
                onChange={handleChange}
                className="border p-2 rounded w-full"
                required
              />
            </div>

            <div className="flex gap-2">
              <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
                Submit Complaint
              </button>
              <button
                type="button"
                className="bg-gray-400 text-white px-4 py-2 rounded"
                onClick={() => {
                  setFormVisible(false);
                  setSelectedTransaction(null);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow-sm text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Franchisee</th>
              <th className="p-3">Product</th>
              <th className="p-3">ChainTxId</th>
              <th className="p-3">Total</th>
              <th className="p-3">Status</th>
              <th className="p-3">Datetime</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t, i) => (
              <tr key={t.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{t.franchisee?.outletName || '-'}</td>
                <td className="p-3">{t.orders?.map((item) => `${item.product.name} x${item.qty}`).join(', ')  || '-'}</td>
                <td className="p-3">{t.chainTxId ? t.chainTxId.slice(0, 16) + '...' : '-'}</td>
                <td className="p-3">Rp. {t.total}</td>
                <td className="p-3">{t.status}</td>
                <td className="p-3">
                  {new Date(t.createdAt).toLocaleString('en-GB', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false,
                    timeZone: 'Asia/Jakarta'
                  }).replace(',', '')}
                </td>
                <td className="p-3">
                  
                  { (t.status != 'cancelled' && t.complaints.length == 0) &&
                  <button
                    onClick={() => handleComplaintClick(t)}
                    className="text-blue-600 hover:underline"
                  >
                    Submit Complaint
                  </button>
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

export default ConsumerComplaintPage;
