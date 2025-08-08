import React, { useEffect, useState } from 'react';
import {getFranchisee} from '../../services/dataFranchisee';
import { useNavigate } from 'react-router-dom';

const Franchisee = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const loadData = async () => {
    const res = await getFranchisee();
    setData(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Franchisee List</h1>

      <div className="overflow-x-auto">
        <table className="w-full bg-white shadow-sm rounded mt-6 text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Outlet</th>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Franchisor</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={item.id} className="border-t">
                <td className="p-3">{index + 1}</td>
                <td className="p-3">{item.outletCode}</td>
                <td className="p-3">{item.user.name}</td>
                <td className="p-3">{item.user.email}</td>
                <td className="p-3">{item.franchisor.companyName}</td>
                <td className="p-3">{item.active ? 'Active' : 'Inactive'}</td>
                <td className="p-3">
                  <button
                    onClick={() => navigate(`/consumer/franchisees/view/${item.id}`)}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                  >
                    Detail
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Franchisee;
