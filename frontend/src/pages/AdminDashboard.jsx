import React from 'react';
import { Toaster } from 'react-hot-toast';
import Navbar from '../components/Layout/Navbar';
import ResponseTable from '../components/Admin/ResponseTable';
import ExportButtons from '../components/Admin/ExportButtons';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const AdminDashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
    }
  }, [navigate]);

  return (
    <>
      <Navbar />
      <Toaster position="top-right" />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage survey responses and export data for research</p>
          </div>
          <ExportButtons />
          <div className="card p-6">
            <ResponseTable />
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;