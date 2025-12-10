import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', passed: 40, failed: 2 },
  { name: 'Tue', passed: 30, failed: 1 },
  { name: 'Wed', passed: 20, failed: 5 },
  { name: 'Thu', passed: 27, failed: 3 },
  { name: 'Fri', passed: 18, failed: 0 },
  { name: 'Sat', passed: 23, failed: 1 },
  { name: 'Sun', passed: 34, failed: 2 },
];

const DashboardHome = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Test Cases" value="1,240" trend="+12%" />
        <StatCard title="Pass Rate" value="98.2%" trend="+0.5%" trendUp />
        <StatCard title="Self-Healed Scripts" value="45" trend="Last 7 days" />
      </div>

      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
        <h3 className="text-lg font-semibold mb-6">Execution Trend</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: 'none' }}
                itemStyle={{ color: '#e2e8f0' }}
              />
              <Line type="monotone" dataKey="passed" stroke="#38bdf8" strokeWidth={2} />
              <Line type="monotone" dataKey="failed" stroke="#ef4444" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, trend, trendUp }) => (
  <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
    <p className="text-slate-400 text-sm font-medium">{title}</p>
    <div className="mt-2 flex items-baseline gap-3">
      <span className="text-3xl font-bold text-white">{value}</span>
      <span className={`text-sm ${trendUp ? 'text-green-400' : 'text-slate-500'}`}>{trend}</span>
    </div>
  </div>
);

export default DashboardHome;
