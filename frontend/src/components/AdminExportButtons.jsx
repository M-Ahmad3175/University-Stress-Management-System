import React, { useState } from 'react';
import { exportCSV, exportDOCX, exportPDF } from '../services/api';
import toast from 'react-hot-toast';

const ExportButtons = () => {
  const [loading, setLoading] = useState(null);

  const handleExport = async (format, exportFn) => {
    setLoading(format);
    try {
      const response = await exportFn();
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `usm_responses_${Date.now()}.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success(`Export successful: ${format.toUpperCase()}`);
    } catch (error) {
      toast.error(`Failed to export as ${format}`);
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <button
        onClick={() => handleExport('csv', exportCSV)}
        disabled={loading}
        className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition flex items-center gap-2"
      >
        {loading === 'csv' ? 'Exporting...' : '📊 Export CSV'}
      </button>
      <button
        onClick={() => handleExport('docx', exportDOCX)}
        disabled={loading}
        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition flex items-center gap-2"
      >
        {loading === 'docx' ? 'Exporting...' : '📄 Export Word'}
      </button>
      <button
        onClick={() => handleExport('pdf', exportPDF)}
        disabled={loading}
        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition flex items-center gap-2"
      >
        {loading === 'pdf' ? 'Exporting...' : '📑 Export PDF'}
      </button>
    </div>
  );
};

export default ExportButtons;