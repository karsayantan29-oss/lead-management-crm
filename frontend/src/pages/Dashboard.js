import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { TrendingUp, Users, CheckCircle, DollarSign, Activity, Target } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const COLORS = ['#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6'];

const StatCard = ({ title, value, icon: Icon, color, trend }) => (
  <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      {trend && (
        <span className="text-sm font-semibold text-green-600">+{trend}%</span>
      )}
    </div>
    <h3 className="text-gray-600 text-sm font-medium mb-1">{title}</h3>
    <p className="text-3xl font-bold text-gray-900">{value}</p>
  </div>
);

const Dashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await api.get('/analytics');
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Failed to load analytics data</p>
      </div>
    );
  }

const {
  summary = {},
  leadsByStage = [],
  leadsBySource = []
} = analytics || {};


  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Overview of your lead management metrics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Total Leads"
          value={summary.totalLeads?.toLocaleString() || 0}
          icon={Users}
          color="bg-primary-600"
        />
        <StatCard
          title="Converted Leads"
          value={summary.convertedLeads?.toLocaleString() || 0}
          icon={CheckCircle}
          color="bg-green-600"
        />
        <StatCard
          title="Conversion Rate"
          value={`${summary.conversionRate || 0}%`}
          icon={TrendingUp}
          color="bg-purple-600"
        />
        <StatCard
          title="Active Leads"
          value={summary.activeLeads?.toLocaleString() || 0}
          icon={Activity}
          color="bg-blue-600"
        />
        <StatCard
          title="Avg Deal Value"
          value={`$${Number(summary.avgDealValue || 0).toLocaleString()}`}
          icon={DollarSign}
          color="bg-yellow-600"
        />
        <StatCard
          title="Won Deals Value"
          value={`$${Number(summary.wonDealsValue || 0).toLocaleString()}`}
          icon={Target}
          color="bg-emerald-600"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Leads by Stage */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Leads by Stage</h2>
         {leadsByStage.length > 0 ? (
  <ResponsiveContainer width="100%" height={300}>
    <PieChart>
      <Pie
        data={leadsByStage}
        cx="50%"
        cy="50%"
        dataKey="count"
        nameKey="stage"
        outerRadius={100}
      >
        {leadsByStage.map((_, index) => (
          <Cell key={index} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip />
    </PieChart>
  </ResponsiveContainer>
) : (
  <p className="text-gray-500 text-center">No stage data available</p>
)}

        </div>

        {/* Leads by Source */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Leads by Source</h2>
         {leadsBySource.length > 0 ? (
  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={leadsBySource}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="source" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar dataKey="count" />
    </BarChart>
  </ResponsiveContainer>
) : (
  <p className="text-gray-500 text-center">No source data available</p>
)}

        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Stats</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Recent Leads (30 days)</p>
            <p className="text-2xl font-bold text-blue-600">{summary.recentLeads || 0}</p>
          </div>
          <div className="p-4 bg-red-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Lost Leads</p>
            <p className="text-2xl font-bold text-red-600">{summary.lostLeads || 0}</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Total Deal Value</p>
            <p className="text-2xl font-bold text-green-600">
              ${Number(summary.totalDealValue || 0).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
