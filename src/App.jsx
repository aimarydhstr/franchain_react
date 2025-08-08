import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppRoutes from './routes/routes';
import './index.css';
import SidebarLayout from './components/SidebarLayout';


const App = () => {{
  return (
    <BrowserRouter>
      <SidebarLayout />
      <AppRoutes />
    </BrowserRouter>
  );
}};

export default App;
