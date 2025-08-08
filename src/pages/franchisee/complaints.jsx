import React, { useEffect, useState } from 'react';
import {
  getAllComplaint,
  createComplaint,
} from '../../services/complaint';

const ComplaintsPage = () => {
  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [form, setForm] = useState({
    text: '',
    file: null,
  });

  useEffect(() => {
    loadComplaints();
  }, []);

  const loadComplaints = async () => {
    const res = await getAllComplaint();
    setComplaints(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('complaintId', selectedComplaint.id);
    formData.append('text', form.text);
    if (form.file) {
      formData.append('file', form.file);
    }

    await createComplaint(formData);
    setSelectedComplaint(null);
    setForm({ text: '', file: null });
    loadComplaints();
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Complaint Management</h1>

      {selectedComplaint && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border p-4 rounded-lg shadow-sm space-y-4 max-w-xl"
          encType="multipart/form-data"
        >
          <h2 className="text-lg font-semibold border-b pb-2 mb-4">
            Clarification for Complaint: {selectedComplaint.description}
          </h2>

          <div>
            <label className="block text-sm font-medium mb-1">Write Clarification</label>
            <textarea
              className="w-full border rounded-md p-2"
              rows="4"
              value={form.text}
              onChange={(e) => setForm({ ...form, text: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Upload Supporting Evidence</label>
            <input
              type="file"
              className="border rounded-md p-2 w-full"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => setForm({ ...form, file: e.target.files[0] })}
            />
          </div>

          <div className="flex space-x-2">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Submit Clarification
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedComplaint(null);
                setForm({ text: '', file: null });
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
            {complaints.map((c, i) => (
              <tr key={c.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{c.consumer.name}</td>
                <td className="p-3">
                  {c.transaction?.orders?.map((item) => `${item.product.name} x${item.qty}`).join(', ') || '-'}
                </td>
                <td className="p-3">{c.chainTxId ? c.chainTxId.slice(0, 16) + '...' : '-'}</td>
                <td className="p-3">{c.violationType}</td>
                <td className="p-3">{c.description}</td>
                <td className="p-3">
                  {c.evidenceFile ? (
                    <a
                      href={'http://localhost:3000' + c.evidenceFile}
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
                <td className="p-3">{c.status}</td>
                <td className="p-3">{new Date(c.createdAt).toLocaleString('en-US', { day: '2-digit', month: '2-digit', year: 'numeric' })}</td>
                <td className="p-3">
                  {c.status === 'open' && (!c.clarification || c.clarification.length === 0) ? (
                    <button
                      onClick={() => setSelectedComplaint(c)}
                      className="text-blue-600 hover:underline"
                    >
                      Create Clarification
                    </button>
                  ) : (
                    <span className="text-gray-800">Clarified</span>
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

export default ComplaintsPage;
