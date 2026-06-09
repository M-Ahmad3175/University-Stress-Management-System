import React, { useState, useEffect } from 'react';
import { EyeIcon, TrashIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { getAllResponses, deleteResponse, filterResponses } from '../services/api';
import toast from 'react-hot-toast';
import ResponseDetailsModal from './AdminResponseDetailsModal';

const ResponseTable = () => {
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [ageGroupFilter, setAgeGroupFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedResponse, setSelectedResponse] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const fetchResponses = async () => {
    setLoading(true);
    try {
      let data;
      if (search || ageGroupFilter || statusFilter) {
        const params = {};
        if (search) params.search = search;
        if (ageGroupFilter) params.ageGroup = ageGroupFilter;
        if (statusFilter) params.status = statusFilter;
        const res = await filterResponses(params);
        data = res.data;
      } else {
        const res = await getAllResponses();
        data = res.data;
      }
      setResponses(data);
    } catch (error) {
      toast.error('Failed to fetch responses');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResponses();
  }, [search, ageGroupFilter, statusFilter]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this response?')) {
      try {
        await deleteResponse(id);
        toast.success('Response deleted successfully');
        fetchResponses();
      } catch (error) {
        toast.error('Failed to delete');
      }
    }
  };

  const handleView = (response) => {
    setSelectedResponse(response);
    setShowModal(true);
  };

  const ageGroups = ['18-22', '23-27', '28-35', '36-45', '46+'];
  const statuses = ['Student', 'Employee', 'Both Student & Employee', 'Other'];

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        <select
          value={ageGroupFilter}
          onChange={(e) => setAgeGroupFilter(e.target.value)}
          className="input-field"
        >
          <option value="">All Age Groups</option>
          {ageGroups.map(age => <option key={age} value={age}>{age}</option>)}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-field"
        >
          <option value="">All Statuses</option>
          {statuses.map(status => <option key={status} value={status}>{status}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white dark:bg-gray-800 rounded-lg overflow-hidden">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Age Group</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Stress Freq</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Submitted</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {loading ? (
              <tr>
                <td colSpan="7" className="text-center py-8">Loading responses...</td>
              </tr>
            ) : responses.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-8">No responses found</td>
              </tr>
            ) : (
              responses.map((response) => (
                <tr key={response._id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{response.fullName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{response.email || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{response.ageGroup}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{response.currentStatus}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      response.stressFrequency === 'Daily' ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' :
                      response.stressFrequency === 'Several times a week' ? 'bg-orange-100 text-orange-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {response.stressFrequency}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {new Date(response.submittedAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button
                      onClick={() => handleView(response)}
                      className="text-primary-600 hover:text-primary-900"
                    >
                      <EyeIcon className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(response._id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <ResponseDetailsModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        response={selectedResponse}
      />
    </div>
  );
};

export default ResponseTable;