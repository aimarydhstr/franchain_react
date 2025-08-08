import React, { useEffect, useState } from 'react';
import { getProfile, createProfile, updateProfile } from '../../services/profile';
import { useAlert } from '../../contexts/AlertContext';

const FranchisorProfile = () => {
  const [profile, setProfile] = useState(null);

  const [form, setForm] = useState({
    companyName: '',
    npwp: '',
    address: '',
    nib: '',
    financialReportFile: null
  });

  useEffect(() => {
    loadContracts();
  }, []);

  const loadContracts = async () => {
    const res = await getProfile();
    if (res.data) {
      setProfile(res.data);
      setForm({
        companyName: res.data.companyName || '',
        npwp: res.data.npwp || '',
        address: res.data.address || '',
        nib: res.data.nib || ''
      });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('status');
    localStorage.removeItem('verified');
    window.location.href = '/';
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({
      ...form,
      [name]: name === 'financialReportFile' ? files[0] : value,
    });
  };

  const { showAlert } = useAlert();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('companyName', form.companyName);
    formData.append('npwp', form.npwp);
    formData.append('address', form.address);
    formData.append('nib', form.nib);
    formData.append('financialReportFile', form.financialReportFile);

    try {
      if (profile?.id) {
        await updateProfile(formData);
        loadContracts();
        showAlert('Profile updated successfully', 'success');
      } else {
        await createProfile(formData);
        loadContracts();
        showAlert('Profile created successfully', 'success');
      }
    } catch (err) {
      loadContracts();
      showAlert(
        err.response?.data?.error || err.response?.data?.message || 'An error occurred while saving the profile',
        'error'
      );
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-semibold text-gray-800">Complete Your Business Profile</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white border p-6 rounded-lg shadow-sm" encType="multipart/form-data">

        <div>
          <label htmlFor="companyName" className="block text-sm font-medium text-gray-700">Business Name</label>
          <input type="text" id="companyName" name="companyName" value={form.companyName} onChange={handleChange}
            required className="w-full p-2 border rounded" />
        </div>

        <div>
          <label htmlFor="npwp" className="block text-sm font-medium text-gray-700">NPWP</label>
          <input type="text" id="npwp" name="npwp" value={form.npwp} onChange={handleChange}
            required className="w-full p-2 border rounded" />
        </div>

        <div>
          <label htmlFor="address" className="block text-sm font-medium text-gray-700">Business Address</label>
          <input type="text" id="address" name="address" value={form.address} onChange={handleChange}
            required className="w-full p-2 border rounded" />
        </div>

        <div>
          <label htmlFor="nib" className="block text-sm font-medium text-gray-700">NIB</label>
          <input type="text" id="nib" name="nib" value={form.nib} onChange={handleChange}
            required className="w-full p-2 border rounded" />
        </div>

        {profile && (
          <a
            href={'http://localhost:3000' + profile.financialFile}
            target="_blank"
            rel="noopener noreferrer"
            className="block underline text-blue-700"
          >
            View Financial Report
          </a>
        )}

        {!profile && (
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Upload Financial Report (.pdf)
            </label>
            <input
              type="file"
              name="financialReportFile"
              accept=".pdf,.doc,.docx"
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>
        )}

        {localStorage.getItem('status') === 'pending' || localStorage.getItem('verified') === 'pending' ? (
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 mr-4 rounded hover:bg-red-700"
          >
            Logout
          </button>
        ) : null}

        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Save Profile
        </button>
      </form>
    </div>
  );
};

export default FranchisorProfile;
