import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line } from 'recharts';
import { Users, AlertTriangle, FileText, Activity } from 'lucide-react';

// Mock Data
const trendData = [
  { name: 'Mon', fake: 12, real: 34 },
  { name: 'Tue', fake: 19, real: 45 },
  { name: 'Wed', fake: 8, real: 28 },
  { name: 'Thu', fake: 25, real: 50 },
  { name: 'Fri', fake: 15, real: 42 },
  { name: 'Sat', fake: 30, real: 60 },
  { name: 'Sun', fake: 22, real: 55 },
];

const sourceData = [
  { name: 'Social Media', value: 65 },
  { name: 'Blogs', value: 45 },
  { name: 'News Sites', value: 30 },
  { name: 'Forums', value: 80 },
];

export const AdminView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 pb-12 space-y-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Admin Overview</h2>
        <p className="text-slate-500">System statistics and misinformation trends.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Total Analyzed</p>
              <p className="text-2xl font-bold text-slate-900">1,284</p>
            </div>
            <div className="p-3 bg-indigo-50 rounded-lg text-indigo-600">
              <FileText className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-green-600 font-medium">
            <span>+12% from last week</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Flagged Content</p>
              <p className="text-2xl font-bold text-red-600">342</p>
            </div>
            <div className="p-3 bg-red-50 rounded-lg text-red-600">
              <AlertTriangle className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-red-600 font-medium">
            <span>26% of total traffic</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Avg. Credibility</p>
              <p className="text-2xl font-bold text-slate-900">68.5</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg text-green-600">
              <Activity className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-slate-400 font-medium">
            <span>Stable trend</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Active Users</p>
              <p className="text-2xl font-bold text-slate-900">892</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
              <Users className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-xs text-green-600 font-medium">
            <span>+5% new signups</span>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-700 mb-6">Misinformation Detection Trend</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip contentStyle={{borderRadius: '8px'}} />
                <Line type="monotone" dataKey="real" stroke="#16a34a" strokeWidth={3} dot={{r: 4}} name="Credible" />
                <Line type="monotone" dataKey="fake" stroke="#dc2626" strokeWidth={3} dot={{r: 4}} name="Flagged" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-700 mb-6">Flagged Sources by Type</h3>
          <div className="h-72 w-full">
             <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sourceData} layout="vertical" margin={{left: 20}}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e2e8f0" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={100} axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{borderRadius: '8px'}} />
                <Bar dataKey="value" fill="#6366f1" radius={[0, 4, 4, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Alerts Table Mockup */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-lg font-semibold text-slate-700">Recent High-Risk Flags</h3>
        </div>
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 text-slate-500 uppercase font-medium">
            <tr>
              <th className="px-6 py-4">Title Snippet</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Risk Factor</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="px-6 py-4 font-medium text-slate-900">"Secret cure found by..."</td>
              <td className="px-6 py-4">Oct 24, 2023</td>
              <td className="px-6 py-4"><span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">Sensationalism</span></td>
              <td className="px-6 py-4"><button className="text-indigo-600 hover:text-indigo-900">Review</button></td>
            </tr>
            <tr>
              <td className="px-6 py-4 font-medium text-slate-900">"Elections rigged in..."</td>
              <td className="px-6 py-4">Oct 23, 2023</td>
              <td className="px-6 py-4"><span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">Misinformation</span></td>
              <td className="px-6 py-4"><button className="text-indigo-600 hover:text-indigo-900">Review</button></td>
            </tr>
            <tr>
              <td className="px-6 py-4 font-medium text-slate-900">"Stock market crash immin..."</td>
              <td className="px-6 py-4">Oct 23, 2023</td>
              <td className="px-6 py-4"><span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">Emotional</span></td>
              <td className="px-6 py-4"><button className="text-indigo-600 hover:text-indigo-900">Review</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};