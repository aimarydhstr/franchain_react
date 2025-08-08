import React, { useState } from 'react';
import AppRoutes from '../routes/routes';
import { Link, useLocation } from 'react-router-dom';
import { LogOut, Home, FileText, Users, FilePlus, Menu } from 'lucide-react';

const SidebarLayout = () => {
  const location = useLocation();
  const role = localStorage.getItem('role');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('status');
    localStorage.removeItem('verified');
    window.location.href = '/';
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };
  
  const menus = {
    admin: [
      { path: '/admin/dashboard', label: 'Dashboard', icon: <Home size={18} /> },
      { path: '/admin/users', label: 'Users', icon: <Users size={18} /> },
      { path: '/admin/transactions', label: 'Transactions', icon: <FileText size={18} /> },
      { path: '/admin/complaints', label: 'Complaints', icon: <FilePlus size={18} /> },
      { path: '/admin/compensations', label: 'Compensations', icon: <FileText size={18} /> },
      { path: '/admin/mediations', label: 'Mediations', icon: <FileText size={18} /> },
      // { path: '/admin/users/list', label: 'Approve Users', icon: <Users size={18} /> }
    ],
    franchisor: [
      { path: '/franchisor/dashboard', label: 'Dashboard', icon: <Home size={18} /> },
      { path: '/franchisor/franchisees', label: 'Franchisees', icon: <FileText size={18} /> },
      { path: '/franchisor/contracts', label: 'Contracts', icon: <FileText size={18} /> },
      { path: '/franchisor/agreements', label: 'Agreements', icon: <FilePlus size={18} /> },
      { path: '/franchisor/profile', label: 'Business Profile', icon: <FilePlus size={18} /> },
      { path: '/franchisor/complaint-rule', label: 'Complaint Rules', icon: <FilePlus size={18} /> },
      { path: '/franchisor/audit-score', label: 'Audit Score', icon: <FilePlus size={18} /> },
      { path: '/franchisor/transactions', label: 'Transactions', icon: <FileText size={18} /> },
      { path: '/franchisor/complaints', label: 'Complaints', icon: <FilePlus size={18} /> },
      { path: '/franchisor/compensations', label: 'Compensations', icon: <FileText size={18} /> },
      { path: '/franchisor/mediations', label: 'Mediations', icon: <FileText size={18} /> },
    ],
    franchisee: [
      { path: '/franchisee/dashboard', label: 'Dashboard', icon: <Home size={18} /> },
      { path: '/franchisee/agreements', label: 'Agreements', icon: <FileText size={18} /> },
      { path: '/franchisee/contracts', label: 'Contracts', icon: <FileText size={18} /> },
      { path: '/franchisee/products', label: 'Products', icon: <FileText size={18} /> },
      { path: '/franchisee/transactions', label: 'Transactions', icon: <FileText size={18} /> },
      { path: '/franchisee/complaints', label: 'Complaints', icon: <FilePlus size={18} /> },
      { path: '/franchisee/compensations', label: 'Compensations', icon: <FileText size={18} /> },
      { path: '/franchisee/mediations', label: 'Mediations', icon: <FileText size={18} /> },
      { path: '/franchisee/audit-score', label: 'Audit Score', icon: <FilePlus size={18} /> },
    ],
    consumer: [
      { path: '/consumer/dashboard', label: 'Dashboard', icon: <Home size={18} /> },
      { path: '/consumer/transactions', label: 'Transactions', icon: <FileText size={18} /> },
      { path: '/consumer/complaints', label: 'Complaints', icon: <FilePlus size={18} /> },
      { path: '/consumer/compensations', label: 'Compensations', icon: <FileText size={18} /> },
      { path: '/consumer/franchisees', label: 'Franchisees', icon: <FileText size={18} /> }
    ],
    regulator: [
      { path: '/regulator/dashboard', label: 'Dashboard', icon: <Home size={18} /> },
      { path: '/regulator/agreements', label: 'Agreements', icon: <FileText size={18} /> },
      { path: '/regulator/contracts', label: 'Contracts', icon: <FileText size={18} /> },
      { path: '/regulator/franchisors', label: 'Franchisors', icon: <FileText size={18} /> },
      { path: '/regulator/complaints', label: 'Complaints', icon: <FileText size={18} /> },
      { path: '/regulator/compensations', label: 'Compensations', icon: <FileText size={18} /> },
    ],
    mediator: [
      { path: '/mediator/dashboard', label: 'Dashboard', icon: <Home size={18} /> },
      { path: '/mediator/mediations', label: 'Mediations', icon: <FilePlus size={18} /> },
      { path: '/mediator/complaints', label: 'Complaints', icon: <FilePlus size={18} /> },
      { path: '/mediator/compensations', label: 'Compensations', icon: <FilePlus size={18} /> },
    ]
  };

  const navItems = menus[role] || [];

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Overlay when sidebar is open on mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 z-50 h-screen w-64 bg-white shadow-md p-4 transform lg:translate-x-0 transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:static lg:fixed`}>
        {/* Logo + Close Button */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-xl font-bold text-blue-600">FranChain</div>
          <button
            className="lg:hidden text-gray-500 hover:text-red-600"
            onClick={() => setSidebarOpen(false)}
          >
            ✕
          </button>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-2 px-3 py-2 rounded-md hover:bg-blue-100 transition ${
                location.pathname === item.path ? 'bg-blue-500 text-white' : 'text-gray-700'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="mt-10 border-t pt-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-100 rounded-md transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Topbar for mobile */}
        <header className="lg:hidden bg-white shadow-md p-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-blue-600 text-left">FranChain</h2>
          <button onClick={toggleSidebar} className="text-gray-700">
            <Menu size={24} />
          </button>
        </header>

        <main className="flex-1 p-6 mt-0 lg:ml-64">
          <AppRoutes />
        </main>
      </div>
    </div>
  );
};

export default SidebarLayout;
