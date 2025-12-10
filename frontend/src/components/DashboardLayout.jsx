import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { LayoutDashboard, FileText, Activity, Settings } from 'lucide-react';

const DashboardLayout = () => {
  return (
    <div className="flex h-screen bg-slate-900 text-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-slate-800 border-r border-slate-700">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-accent">AstraTestX</h1>
        </div>
        <nav className="mt-6">
          <NavItem to="/" icon={<LayoutDashboard size={20} />} label="Overview" />
          <NavItem to="/projects" icon={<FileText size={20} />} label="Projects" />
          <NavItem to="/executions" icon={<Activity size={20} />} label="Executions" />
          <NavItem to="/settings" icon={<Settings size={20} />} label="Settings" />
        </nav>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <header className="h-16 bg-slate-800 border-b border-slate-700 flex items-center px-8 justify-between">
          <h2 className="text-lg font-semibold">Dashboard</h2>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-slate-900 font-bold">
              AK
            </div>
          </div>
        </header>
        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const NavItem = ({ to, icon, label }) => (
  <Link to={to} className="flex items-center gap-3 px-6 py-3 hover:bg-slate-700 transition-colors">
    {icon}
    <span>{label}</span>
  </Link>
);

export default DashboardLayout;
