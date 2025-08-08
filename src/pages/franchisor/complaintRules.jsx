import React, { useEffect, useState } from 'react';
import { getComplaintRule, createComplaintRule, updateComplaintRule } from '../../services/complaintRule';
import { useAlert } from '../../contexts/AlertContext';

const ComplaintRuleForm = () => {
  const [rule, setRule] = useState(null);

  const [form, setForm] = useState({
    violationType: '',
    maxDeliveryTime: '',
    autoCompensationAmount: '',
    autoCompensationType: '',
    status: '',
  });

  useEffect(() => {
    loadRules();
  }, []);

  const loadRules = async () => {
    const res = await getComplaintRule();
    if (res.data) {
      setRule(res.data);
      setForm({
        violationType: res.data.violationType || '',
        maxDeliveryTime: res.data.maxDeliveryTime || '',
        autoCompensationAmount: res.data.autoCompensationAmount || '',
        autoCompensationType: res.data.autoCompensationType || '',
        status: res.data.status || '',
      });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value
    });
  };

  const { showAlert } = useAlert();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (rule?.id) {
        await updateComplaintRule(rule.id, form);
        loadRules();
        showAlert('Rule updated successfully', 'success');
      } else {
        await createComplaintRule(form);
        loadRules();
        showAlert('Rule created successfully', 'success');
      }
    } catch (err) {
      loadRules();
      showAlert(err.response?.data?.error || err.response?.data?.message || 'An error occurred while saving', 'error');
    }
  };

  return (
    <div className="p-6 max-w mx-auto">
      <h1 className="text-2xl font-semibold mb-4 text-gray-800">Automated Complaint Rule</h1>
      <form onSubmit={handleSubmit} className="bg-white border rounded-lg p-6 space-y-4">
        
        <div>
          <label className="block text-sm font-medium mb-1">Violation Type</label>
          <input
            type="text"
            value='late'
            disabled
            className="border p-2 rounded w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Maximum Delivery Time (minutes)</label>
          <input
            type="number"
            name="maxDeliveryTime"
            value={form.maxDeliveryTime}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Automatic Compensation Amount (Rp)</label>
          <input
            type="number"
            name="autoCompensationAmount"
            value={form.autoCompensationAmount}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Automatic Compensation Type</label>
          <select
            name="autoCompensationType"
            value={form.autoCompensationType}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          >
            <option value="">-- Select Type --</option>
            <option value="refund">Refund</option>
            <option value="voucher">Voucher</option>
            <option value="discount">Discount</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          >
            <option value="">-- Select Status --</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Save Rule
        </button>
      </form>
    </div>
  );
};

export default ComplaintRuleForm;
