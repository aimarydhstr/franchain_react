import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AppRoutes from './routes/routes';
import SidebarLayout from './components/SidebarLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import { isAuthenticated, getRoleFromToken, getStatus, getVerified } from './utils/auth';
import FranchisorProfile from './pages/franchisor/profile';
import GlobalAlert from './components/GlobalAlert';

function App() {
  const token = isAuthenticated();
  const role = getRoleFromToken();
  const status = getStatus();
  const verified = getVerified();

  // Franchisor pending hanya boleh masuk ke halaman profil
  if (token && role === 'franchisor' && (status === 'pending' || verified == 'pending') ) {
    return (
      <Router>
        <GlobalAlert />
        <Routes>
          <Route path="/franchisor/profile/*" element={<FranchisorProfile />} />
          <Route path="*" element={<Navigate to="/franchisor/profile" />} />
        </Routes>
      </Router>
    );
  }

  // Non-authenticated
  if (!token) {
    return (
      <Router>
        <GlobalAlert />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    );
  }

  // Role selain franchisor atau franchisor dengan status active
  if (token && status !== 'aktif') {
    return <div className="p-6 text-red-600">Akun Anda belum aktif.</div>;
  }

  return (
    <Router>
      <GlobalAlert />
      <Routes>
        <Route path="/" element={<Navigate to={`/${role}/dashboard`} />} />
        <Route path="/*" element={<SidebarLayout />} />
      </Routes>
    </Router>
  );
}

export default App;