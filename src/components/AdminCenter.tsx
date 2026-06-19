import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Users, 
  Activity, 
  CreditCard, 
  FileSearch, 
  Search, 
  ShieldCheck, 
  TrendingUp,
  Download,
  Filter
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  Legend 
} from 'recharts';

export const AdminCenter: React.FC = () => {
  const { adminStats } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  // Simulated User Accounts list
  const usersList = [
    { id: '1', name: 'John Doe', email: 'john@example.com', role: 'React.js Developer', plan: 'Premium', status: 'Active', scans: 14 },
    { id: '2', name: 'Alice Smith', email: 'alice@example.com', role: 'Spring Boot Backend Engineer', plan: 'Free', status: 'Active', scans: 2 },
    { id: '3', name: 'Bob Johnson', email: 'bob@example.com', role: 'React.js Developer', plan: 'Premium', status: 'Offline', scans: 8 },
    { id: '4', name: 'Emma Watson', email: 'emma@example.com', role: 'Human Resources Specialist', plan: 'Free', status: 'Active', scans: 4 },
    { id: '5', name: 'Chris Evans', email: 'chris@example.com', role: 'Spring Boot Backend Engineer', plan: 'Premium', status: 'Active', scans: 19 }
  ];

  const filteredUsers = usersList.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const kpis = [
    { name: 'Total Registrations', value: adminStats.totalUsers, change: '+14% MoM', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50/50' },
    { name: 'Daily Active Users', value: adminStats.activeUsers, change: '+8% Weekly', icon: Activity, color: 'text-purple-600', bg: 'bg-purple-50/50' },
    { name: 'Premium Subscriptions', value: adminStats.premiumUsers, change: '27.8% Conversion', icon: CreditCard, color: 'text-amber-600', bg: 'bg-amber-50/50' },
    { name: 'AI Resume Scans', value: adminStats.scansCount, change: '+44% Growth', icon: FileSearch, color: 'text-emerald-600', bg: 'bg-emerald-50/50' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* KPI stats bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div key={idx} className="premium-card p-5 flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{kpi.name}</span>
                <div className="text-xl font-extrabold text-slate-800">{kpi.value.toLocaleString()}</div>
                <div className="text-[10px] font-semibold text-slate-400">{kpi.change}</div>
              </div>
              <div className={`w-11 h-11 rounded-xl ${kpi.bg} ${kpi.color} flex items-center justify-center shrink-0`}>
                <Icon size={20} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Analytics Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subscription timelines */}
        <div className="premium-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-bold text-sm text-slate-800">Ecosystem Monetization</h4>
              <p className="text-[10px] text-slate-400">Monthly conversion rate timelines</p>
            </div>
            <span className="text-[10px] font-bold text-slate-400">Monthly Stats</span>
          </div>

          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={adminStats.monthlySubscribers} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" stroke="#94A3B8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '11px' }}
                />
                <Legend verticalAlign="top" height={36} iconType="circle" fontSize={10} />
                <Bar dataKey="free" name="Free Signups" fill="#94A3B8" radius={[4, 4, 0, 0]} opacity={0.3} />
                <Bar dataKey="premium" name="Premium Conversions" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Popular Skills Bar */}
        <div className="premium-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-bold text-sm text-slate-800">Popular Career Keywords</h4>
              <p className="text-[10px] text-slate-400">Trending skill targets chosen by members</p>
            </div>
            <span className="text-[10px] font-bold text-slate-400">Active Trends</span>
          </div>

          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={adminStats.skillsTrend} 
                layout="vertical"
                margin={{ top: 5, right: 10, left: 15, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
                <XAxis type="number" stroke="#94A3B8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis dataKey="name" type="category" stroke="#94A3B8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '11px' }}
                />
                <Bar dataKey="count" name="Target Skill Frequency" fill="#7C3AED" radius={[0, 4, 4, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Database User Management table */}
      <div className="premium-card overflow-hidden">
        {/* Table actions bar */}
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h4 className="font-bold text-sm text-slate-800">User Account Controls</h4>
            <p className="text-[10px] text-slate-400">Manage registered system accounts and scan histories</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-100 focus-within:border-blue-300 focus-within:bg-white transition-all w-52">
              <Search size={14} className="text-slate-400" />
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search accounts..." 
                className="bg-transparent border-none text-xs text-slate-600 focus:outline-none w-full"
              />
            </div>
            <button className="p-2 border border-slate-100 rounded-xl hover:bg-slate-50 text-slate-500 hover:text-slate-700 transition-colors">
              <Filter size={14} />
            </button>
            <button className="p-2 border border-slate-100 rounded-xl hover:bg-slate-50 text-slate-500 hover:text-slate-700 transition-colors">
              <Download size={14} />
            </button>
          </div>
        </div>

        {/* Database Table layout */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-3 px-5">Account Name</th>
                <th className="py-3 px-5">Target Sector</th>
                <th className="py-3 px-5">Subscription Plan</th>
                <th className="py-3 px-5 text-center">ATS Scans</th>
                <th className="py-3 px-5">Status</th>
                <th className="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/20 text-slate-700">
                  <td className="py-3 px-5">
                    <div className="font-semibold text-slate-800">{u.name}</div>
                    <div className="text-[10px] text-slate-400 font-normal mt-0.5">{u.email}</div>
                  </td>
                  <td className="py-3 px-5">{u.role}</td>
                  <td className="py-3 px-5">
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${
                      u.plan === 'Premium' 
                        ? 'bg-amber-50 text-amber-600 border-amber-200' 
                        : 'bg-slate-50 text-slate-400 border-slate-200'
                    }`}>
                      {u.plan}
                    </span>
                  </td>
                  <td className="py-3 px-5 text-center font-bold">{u.scans}</td>
                  <td className="py-3 px-5">
                    <span className="flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${u.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-300'}`}></span>
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3 px-5 text-right">
                    <button className="text-xs font-bold text-blue-600 hover:underline">Manage</button>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400 font-bold">
                    No matching accounts found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
