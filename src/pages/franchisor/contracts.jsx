import React, { useEffect, useState } from 'react';
import { getAllContract, createContract } from '../../services/contract';
import { getAllFranchisee } from '../../services/franchisee';
import { useAlert } from '../../contexts/AlertContext';
import dayjs from 'dayjs';

const ContractsPage = () => {
  const [contracts, setContracts] = useState([]);
  const [franchisees, setFranchisees] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    franchiseeId: '',
    title: '',
    description: '',
    fileUrl: null,
    endDate: ''
  });

  useEffect(() => {
    loadContracts();
    loadFranchisees();
  }, []);

  const loadContracts = async () => {
    const res = await getAllContract();
    setContracts(res.data);
  };

  const loadFranchisees = async () => {
    const res = await getAllFranchisee();
    setFranchisees(res.data);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({
      ...form,
      [name]: name === 'fileUrl' ? files[0] : value,
    });
  };

  const { showAlert } = useAlert();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('franchiseeId', form.franchiseeId);
    formData.append('title', form.title);
    formData.append('description', form.description);
    formData.append('fileUrl', form.fileUrl);
    formData.append('endDate', form.endDate);

    try {
      await createContract(formData);
      showAlert('Contract created successfully', 'success');
      setForm({ franchiseeId: '', title: '', description: '', fileUrl: null, endDate: '' });
      setShowForm(false);
      loadContracts();
    } catch (err) {
      showAlert(
        err.response?.data?.error ||
          err.response?.data?.message ||
          'An error occurred while saving',
        'error'
      );
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Contract Management</h1>

      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Add Contract
        </button>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border p-4 rounded-lg shadow-sm space-y-4 max-w-xl"
          encType="multipart/form-data"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Select Franchisee</label>
              <select
                name="franchiseeId"
                value={form.franchiseeId}
                onChange={handleChange}
                required
                className="border rounded-md p-2 w-full"
              >
                <option value="">Select Franchisee</option>
                {franchisees.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.outletCode} - {f.outletName || `Franchisee #${f.id}`}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Upload Contract File</label>
              <input
                type="file"
                name="fileUrl"
                accept=".pdf,.doc,.docx"
                onChange={handleChange}
                required
                className="border rounded-md p-2 w-full"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Contract Title</label>
            <input
              type="text"
              name="title"
              placeholder="Contract Title"
              value={form.title}
              onChange={handleChange}
              required
              className="border rounded-md p-2 w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Contract Description</label>
            <textarea
              name="description"
              placeholder="Contract Description"
              value={form.description}
              onChange={handleChange}
              required
              className="border rounded-md p-2 w-full"
              rows={4}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Contract End Date</label>
            <input
              type="date"
              name="endDate"
              value={form.endDate}
              onChange={handleChange}
              required
              className="border rounded-md p-2 w-full"
            />
          </div>

          <div className="flex space-x-2 mt-4">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Save Contract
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
              <th className="p-3">Franchisee</th>
              <th className="p-3">Title</th>
              <th className="p-3">ChainTxId</th>
              <th className="p-3">End Date</th>
              <th className="p-3">Status</th>
              <th className="p-3">File</th>
            </tr>
          </thead>
          <tbody>
            {contracts.map((c, i) => (
              <tr key={c.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{c.franchisee?.outletName || '-'}</td>
                <td className="p-3">{c.title}</td>
                <td className="p-3">{c.chainTxId ? c.chainTxId.slice(0, 16) + '...' : '-'}</td>
                <td className="p-3">{dayjs(c.endDate).format('DD MMMM YYYY')}</td>
                <td className="p-3">{c.status}</td>
                <td className="p-3">
                  {c.fileUrl ? (
                    <a
                      href={'http://localhost:3000' + c.fileUrl}
                      className="text-blue-600 hover:underline"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Download File
                    </a>
                  ) : (
                    'None'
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

export default ContractsPage;
