import React from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { Outlet } from 'react-router-dom';

const AdminLayout = () => {
  return (
    <div className="d-flex vh-100">
      <Sidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <Topbar />
        <div className="flex-grow-1 overflow-auto p-4" style={{ background: '#f8f9fa' }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;