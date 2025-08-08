import React, { useEffect, useState } from 'react';
import { getAllMediation, completeMediation, rejectMediation } from '../../services/mediation';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';

const MediationPage = () => {
  const [mediations, setMediations] = useState([]);
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState('');
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadMediations();
  }, []);

  const loadMediations = async () => {
    try {
      const res = await getAllMediation();
      setMediations(res.data);
    } catch (err) {
      console.error('Failed to load mediations:', err);
    }
  };

  const handleComplete = async (e) => {
    e.preventDefault();
    if (!selected || !result || !file) return;

    const formData = new FormData();
    formData.append('result', result);
    formData.append('file', file);

    await completeMediation(selected.id, formData);
    setSelected(null);
    setResult('');
    setFile(null);
    loadMediations();
  };

  const handleReject = async (id) => {
    await rejectMediation(id);
    loadMediations();
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Complaint Mediation</h1>
      <a href={'/mediator/mediations/list'} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 inline-block">
        Create Mediation Schedule
      </a>

      {selected && (
        <form onSubmit={handleComplete} className="bg-white border rounded p-4 shadow max-w-xl space-y-4">
          <h2 className="font-semibold text-lg">Submit Mediation Result</h2>
          <p><strong>Consumer:</strong> {selected.complaint?.consumer?.name}</p>
          <p><strong>Complaint:</strong> {selected.complaint?.description}</p>
          <p><strong>Franchise:</strong> {selected.complaint?.franchisee?.outletName}</p>
          <p><strong>Schedule:</strong> {dayjs(selected.schedule).format('DD/MM/YYYY HH:mm')}</p>
          <p><strong>Location:</strong> {selected.location}</p>

          <div>
            <label className="block text-sm font-medium mb-1">Mediation Result</label>
            <textarea
              className="border rounded w-full p-2"
              value={result}
              onChange={(e) => setResult(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Upload Verdict (.pdf)</label>
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => setFile(e.target.files[0])}
              required
              className="border w-full p-2 rounded"
            />
          </div>

          <div className="flex space-x-2">
            <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
              Submit
            </button>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto">
        <table className="w-full bg-white text-sm rounded shadow-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Consumer</th>
              <th className="p-3">Complaint</th>
              <th className="p-3">Franchise</th>
              <th className="p-3">ChainTxId</th>
              <th className="p-3">Schedule</th>
              <th className="p-3">Location</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {mediations.map((m, i) => (
              <tr key={m.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{i + 1}</td>
                <td className="p-3">{m.complaint?.consumer?.name}</td>
                <td className="p-3">{m.complaint?.description}</td>
                <td className="p-3">{m.complaint?.franchisee?.outletName}</td>
                <td className="p-3">{m.chainTxId ? m.chainTxId.slice(0, 16) + '...' : '-'}</td>
                <td className="p-3">{dayjs(m.schedule).format('MM/DD/YYYY HH:mm')}</td>
                <td className="p-3">{m.location}</td>
                <td className="p-3 capitalize">{m.status}</td>
                <td className="p-3 space-x-2">
                  {m.status === 'scheduled' ? (
                    <>
                      <button
                        onClick={() => setSelected(m)}
                        className="text-blue-600 hover:underline"
                      >
                        Submit
                      </button>
                      <button
                        onClick={() => handleReject(m.id)}
                        className="text-red-600 hover:underline"
                      >
                        Reject
                      </button>
                    </>
                  ) : (
                    m.status === 'completed' && (
                      <a
                        href={`http://localhost:3000${m.verdictFile}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 underline"
                      >
                        View Verdict
                      </a>
                    )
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

export default MediationPage;
