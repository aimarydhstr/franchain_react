import React, { useEffect, useState } from 'react';
import { getAllComplaint } from '../../services/complaint';

const ComplaintsPage = () => {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    loadComplaints();
  }, []);

  const loadComplaints = async () => {
    const res = await getAllComplaint();
    setComplaints(res.data);
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Complaints</h1>

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow-sm text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Franchisee</th>
              <th className="p-3">Consumer</th>
              <th className="p-3">Product</th>
              <th className="p-3">ChainTxId</th>
              <th className="p-3">Violation</th>
              <th className="p-3">Complaint</th>
              <th className="p-3">Evidence</th>
              <th className="p-3">Status</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((c, i) => (
              <tr key={c.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{c.franchisee.outletName}</td>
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ComplaintsPage;
