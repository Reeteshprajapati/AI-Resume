import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  LayoutDashboard, 
  FileSearch, 
  Map, 
  Briefcase, 
  FileText, 
  MessageSquareCode, 
  Sparkles, 
  ShieldAlert, 
  CreditCard, 
  ChevronLeft, 
  ChevronRight,
  LogOut,
  User as UserIcon,
  Menu,
  X
} from 'lucide-react';

interface SidebarProps {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, setMobileOpen }) => {
  const { activeTab, setActiveTab, user, logout } = useApp();
  const [collapsed, setCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'resume-intel', name: 'Resume Intelligence', icon: FileSearch },
    { id: 'roadmap', name: 'Career Roadmap', icon: Map },
    { id: 'job-matching', name: 'Job Matching', icon: Briefcase },
    { id: 'resume-builder', name: 'Resume Builder', icon: FileText },
    { id: 'mock-interview', name: 'Mock Interview', icon: MessageSquareCode },
    { id: 'career-assistant', name: 'AI Career Assistant', icon: Sparkles },
    { id: 'admin', name: 'Admin Center', icon: ShieldAlert },
    { id: 'pricing', name: 'Pricing Plans', icon: CreditCard },
  ];

  const handleNav = (tabId: string) => {
    setActiveTab(tabId);
    setMobileOpen(false);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-100 transition-all duration-300">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-slate-50">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white font-extrabold text-lg shadow-sm shadow-blue-300">
            N
          </div>
          {(!collapsed || mobileOpen) && (
            <span className="font-bold text-slate-800 text-lg tracking-tight font-display">
              Next<span className="text-blue-600">Hire</span> AI
            </span>
          )}
        </div>
        {!mobileOpen && (
          <button 
            onClick={() => setCollapsed(!collapsed)} 
            className="hidden md:flex p-1.5 rounded-lg border border-slate-100 hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-colors"
          >
            {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
          </button>
        )}
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 group ${
                isActive 
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-100' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <Icon size={18} className={`shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'}`} />
              {(!collapsed || mobileOpen) && <span>{item.name}</span>}
            </button>
          );
        })}
      </nav>

      {/* Profile Footer */}
      {user && (
        <div className="p-4 border-t border-slate-50">
          <div className={`flex items-center ${collapsed && !mobileOpen ? 'justify-center' : 'justify-between'} gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors`}>
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 font-semibold text-sm shrink-0">
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
              {(!collapsed || mobileOpen) && (
                <div className="overflow-hidden">
                  <p className="font-semibold text-sm text-slate-800 truncate">{user.name}</p>
                  <p className="text-xs text-slate-400 truncate flex items-center gap-1">
                    {user.isPremium ? (
                      <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-600 font-bold uppercase tracking-wider text-[9px] border border-amber-200">PRO</span>
                    ) : (
                      <span className="text-[10px]">Free Tier</span>
                    )}
                  </p>
                </div>
              )}
            </div>
            {(!collapsed || mobileOpen) && (
              <button 
                onClick={logout} 
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all shrink-0"
                title="Log Out"
              >
                <LogOut size={16} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-sm md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Desktop Sidebar */}
      <aside className={`hidden md:block h-screen sticky top-0 shrink-0 select-none z-30 ${collapsed ? 'w-[76px]' : 'w-72'} transition-all duration-300`}>
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 md:hidden transform ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-out`}>
        {sidebarContent}
      </aside>
    </>
  );
};
