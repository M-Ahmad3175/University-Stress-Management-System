import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { useTheme } from '../contexts/ThemeContext';

const Navbar = () => {
  const navigate = useNavigate();
  const { darkMode } = useTheme();
  const isAdmin = localStorage.getItem('adminToken');

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              USM
            </span>
            <span className="text-gray-700 dark:text-gray-300 font-medium">Stress Measure</span>
          </Link>

          <div className="flex items-center space-x-4">
            <ThemeToggle />
            {isAdmin && (
              <>
                <Link to="/admin/dashboard" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 transition">
                  Dashboard
                </Link>
                <Link to="/admin/analytics" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 transition">
                  Analytics
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-red-600 hover:text-red-700 transition"
                >
                  Logout
                </button>
              </>
            )}
            {!isAdmin && (
              <Link to="/admin/login" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 transition">
                Admin Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;