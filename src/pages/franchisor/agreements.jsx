import React, { useEffect, useState } from 'react';
import { getAllAgreement, createAgreement } from '../../services/agreement';
import { getAllFranchisee } from '../../services/franchisee';
import { useAlert } from '../../contexts/AlertContext';

const AgreementsPage = () => {
  const [agreements, setAgreements] = useState([]);
  const [franchisees, setFranchisees] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: '',
    franchiseeId: '',
    file: null
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [agreementsRes, franchiseesRes] = await Promise.all([
      getAllAgreement(),
      getAllFranchisee()
    ]);
    setAgreements(agreementsRes.data);
    setFranchisees(franchiseesRes.data);
  };

  const {showAlert} = useAlert();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', form.title);
    formData.append('franchiseeId', form.franchiseeId);
    if (form.file) {
      formData.append('file', form.file);
    }

    await createAgreement(formData);
    setForm({ title: '', franchiseeId: '', file: null });
    setShowForm(false);
    loadData();
    showAlert('Agreement created successfully', 'success');
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Agreement Management</h1>

      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Add Agreement
        </button>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border p-4 rounded-lg shadow-sm space-y-4 max-w-xl"
          encType="multipart/form-data"
        >
          <div className="space-y-4">
           <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input
                type="text"
                className="border rounded-md p-2 w-full"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </div> 
            <div>
              <label className="block text-sm font-medium mb-1">Select Franchisee</label>
              <select
                className="border rounded-md p-2 w-full"
                value={form.franchiseeId}
                onChange={(e) => setForm({ ...form, franchiseeId: e.target.value })}
                required
              >
                <option value="">-- Choose Franchisee --</option>
                {franchisees.map((f) => (
                  <option key={f.id} value={f.id}>{f.outletName}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Upload Document</label>
              <input
                type="file"
                className="border rounded-md p-2 w-full"
                onChange={(e) => setForm({ ...form, file: e.target.files[0] })}
                required
              />
            </div>
          </div>

          <div className="flex space-x-2 mt-4">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Save Agreement
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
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
              <th className="p-3">Title</th>
              <th className="p-3">Franchisee</th>
              <th className="p-3">ChainTxId</th>
              <th className="p-3">Status</th>
              <th className="p-3">Document</th>
            </tr>
          </thead>
          <tbody>
            {agreements.map((a, i) => (
              <tr key={a.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{a.title}</td>
                <td className="p-3">{a.franchisee?.outletName || '-'}</td>
                <td className="p-3">{a.chainTxId ? a.chainTxId.slice(0, 16) + '...' : '-'}</td>
                <td className="p-3 capitalize">{a.status}</td>
                <td className="p-3">
                  {a.fileUrl ? (
                    <a
                      href={'http://localhost:3000' + a.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      Download File
                    </a>
                  ) : (
                    'No file available'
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

export default AgreementsPage;
