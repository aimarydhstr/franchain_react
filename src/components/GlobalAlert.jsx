import React from 'react';
import { useAlert } from '../contexts/AlertContext';

const GlobalAlert = () => {
  const { alert } = useAlert();

  if (!alert) return null;

  const color = alert.type === 'success' ? 'green' : 'red';

  return (
    <div className={`fixed top-4 right-4 px-4 py-2 rounded shadow bg-${color}-600 text-white z-50`}>
      {alert.message}
    </div>
  );
};

export default GlobalAlert;
