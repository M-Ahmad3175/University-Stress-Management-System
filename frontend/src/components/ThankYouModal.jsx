import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircleIcon } from '@heroicons/react/24/solid';

const ThankYouModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full mx-4 p-6 text-center transform transition-all">
        <div className="flex justify-center mb-4">
          <CheckCircleIcon className="h-20 w-20 text-green-500" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">
          Thank You!
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Thank you for participating in the University Stress Measure survey. 
          Your response has been recorded successfully and will contribute to 
          improving awareness and support for mental well-being.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-semibold transition"
          >
            Close
          </button>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-semibold transition"
          >
            Return to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ThankYouModal;