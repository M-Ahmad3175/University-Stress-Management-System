import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from '../components/Layout/Navbar';
import { getAnalyticsData } from '../services/api';
import {
  BarChart, Bar, PieChart, Pie, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Cell
} from 'recharts';

const AnalyticsDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }
    fetchAnalytics();
  }, [navigate]);

  const fetchAnalytics = async () => {
    try {
      const res = await getAnalyticsData();
      setData(res.data);
    } catch (error) {
      console.error('Failed to fetch analytics', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center">Loading analytics...</div>
    </>
  );

  if (!data) return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center">No data available</div>
    </>
  );

  const stressFrequencyData = Object.entries(data.stressFrequencyCounts || {}).map(([name, value]) => ({ name, value }));
  const stressSourcesData = Object.entries(data.stressSourcesCounts || {}).map(([name, value]) => ({ name, value }));
  const sleepData = Object.entries(data.sleepHoursCounts || {}).map(([name, value]) => ({ name, value }));
  const supportImportanceData = Object.entries(data.supportImportanceCounts || {}).map(([name, value]) => ({ name, value }));
  const awarenessData = Object.entries(data.awarenessParticipationCounts || {}).map(([name, value]) => ({ name, value }));
  
  const comparisonData = [
    { name: 'Student', count: data.studentVsEmployee?.Student?.count || 0, stressScore: data.studentVsEmployee?.Student?.avgStressScore || 0 },
    { name: 'Employee', count: data.studentVsEmployee?.Employee?.count || 0, stressScore: data.studentVsEmployee?.Employee?.avgStressScore || 0 },
    { name: 'Both', count: data.studentVsEmployee?.Both?.count || 0, stressScore: data.studentVsEmployee?.Both?.avgStressScore || 0 },
  ];

  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316', '#eab308', '#22c55e', '#06b6d4'];

  return (
    <>
      <Navbar />
      <Toaster position="top-right" />
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Analytics Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">Research insights from survey responses</p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Stress Frequency */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">Stress Frequency Analysis</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={stressFrequencyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#6366f1" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Major Stress Sources */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">Major Stress Sources</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={stressSourcesData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                    {stressSourcesData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Sleep Statistics */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">Sleep Pattern Statistics</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={sleepData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#a855f7" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Support Importance */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">Mental Health Support Importance</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={supportImportanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#22c55e" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Awareness Participation */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">Awareness Program Participation</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={awarenessData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                    {awarenessData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Student vs Employee */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">Student vs Employee Comparison</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={comparisonData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Line yAxisId="left" type="monotone" dataKey="count" stroke="#6366f1" name="Response Count" />
                  <Line yAxisId="right" type="monotone" dataKey="stressScore" stroke="#f97316" name="Avg Stress Score" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Top Stress Factors */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">Top Reported Stress Factors</h3>
              <div className="space-y-2">
                {data.topStressFactors?.map((factor, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <span>{factor.name}</span>
                    <div className="w-48 bg-gray-200 rounded-full h-2">
                      <div className="bg-primary-600 h-2 rounded-full" style={{ width: `${(factor.value / (data.topStressFactors?.[0]?.value || 1)) * 100}%` }}></div>
                    </div>
                    <span className="text-sm font-semibold">{factor.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Improvements */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">Top Suggested Improvements</h3>
              <div className="space-y-2">
                {data.topImprovements?.map((imp, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <span>{imp.name}</span>
                    <div className="w-48 bg-gray-200 rounded-full h-2">
                      <div className="bg-secondary-600 h-2 rounded-full" style={{ width: `${(imp.value / (data.topImprovements?.[0]?.value || 1)) * 100}%` }}></div>
                    </div>
                    <span className="text-sm font-semibold">{imp.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 card p-6 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              Total Responses Collected: <span className="font-bold text-2xl text-primary-600">{data.totalResponses}</span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default AnalyticsDashboard;