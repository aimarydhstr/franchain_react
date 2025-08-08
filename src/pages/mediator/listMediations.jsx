import React, { useEffect, useState } from 'react';
import { getListMediation, createMediation } from '../../services/mediation';
import { useNavigate } from 'react-router-dom';

const MediatorComplaintList = () => {
  const [complaints, setComplaints] = useState([]);
  const [selectedComplaintId, setSelectedComplaintId] = useState(null);
  const [form, setForm] = useState({
    schedule: '',
    location: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    loadComplaints();
  }, []);

  const loadComplaints = async () => {
    const res = await getListMediation();
    setComplaints(res.data);
  };

  const handleScheduleClick = (id) => {
    setSelectedComplaintId(id);
    setForm({ schedule: '', location: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.schedule || !form.location) return;

    await createMediation({
      complaintId: selectedComplaintId,
      schedule: form.schedule,
      location: form.location
    });

    setSelectedComplaintId(null);
    setForm({ schedule: '', location: '' });
    navigate('/mediator/mediations');
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Complaint List for Mediation</h1>

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded shadow-sm text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Consumer</th>
              <th className="p-3">Product</th>
              <th className="p-3">Violation Type</th>
              <th className="p-3">Description</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {complaints.filter((c) => !c.mediations).map((c, i) => (
              <React.Fragment key={c.id}>
                <tr className="border-t hover:bg-gray-50">
                  <td className="p-3">{i + 1}</td>
                  <td className="p-3">{c.consumer?.name}</td>
                  <td className="p-3">{c.transaction?.productName}</td>
                  <td className="p-3">{c.violationType}</td>
                  <td className="p-3">{c.description}</td>
                  <td className="p-3">
                    <button
                      onClick={() => handleScheduleClick(c.id)}
                      className="text-blue-600 hover:underline"
                    >
                      Schedule Mediation
                    </button>
                  </td>
                </tr>

                {selectedComplaintId === c.id && (
                  <tr className="bg-gray-50 border-b">
                    <td colSpan={6} className="p-4">
                      <form onSubmit={handleSubmit} className="space-y-3">
                        <div>
                          <label className="block text-sm font-medium">Mediation Time</label>
                          <input
                            type="datetime-local"
                            className="border rounded p-2 w-full"
                            value={form.schedule}
                            onChange={(e) => setForm({ ...form, schedule: e.target.value })}
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium">Location</label>
                          <input
                            type="text"
                            className="border rounded p-2 w-full"
                            value={form.location}
                            onChange={(e) => setForm({ ...form, location: e.target.value })}
                            required
                          />
                        </div>
                        <div className="flex space-x-2">
                          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                            Save Schedule
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedComplaintId(null)}
                            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
            {complaints.filter((c) => !c.mediations).length === 0 && (
              <tr>
                <td colSpan={6} className="p-3 text-center text-gray-500">
                  No complaints pending mediation.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <a href="/mediator/mediations" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 mt-4 inline-block">
          Back
        </a>
      </div>
    </div>
  );
};

export default MediatorComplaintList;
