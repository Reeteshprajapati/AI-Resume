import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Search, 
  Bell, 
  Settings, 
  Menu, 
  Sparkles,
  CreditCard,
  LogOut,
  User as UserIcon,
  CheckCircle2
} from 'lucide-react';

interface NavbarProps {
  setMobileOpen: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ setMobileOpen }) => {
  const { user, logout, activeTab, setActiveTab } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const notifications = [
    { id: 1, text: "Your ATS Score has increased by 8 points!", time: "10m ago", read: false },
    { id: 2, text: "AI Mock Interview score report is available.", time: "1h ago", read: false },
    { id: 3, text: "Skill gap analysis completed: 3 missing skills.", time: "4h ago", read: true },
  ];

  const handleProfileNav = (tabId: string) => {
    setActiveTab(tabId);
    setShowProfileMenu(false);
  };

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Dashboard Overview';
      case 'resume-intel': return 'Resume AI Intelligence';
      case 'roadmap': return 'Career Roadmap Plan';
      case 'job-matching': return 'AI Job Fit Analyzer';
      case 'resume-builder': return 'Smart Resume & Cover Letter';
      case 'mock-interview': return 'AI Mock Interview Coach';
      case 'career-assistant': return 'NextHire AI Assistant';
      case 'admin': return 'Admin Analytics Center';
      case 'pricing': return 'Premium Ecosystem Pricing';
      default: return 'NextHire AI';
    }
  };

  return (
    <header className="sticky top-0 z-20 w-full bg-white/70 backdrop-blur-md border-b border-slate-100/80 px-6 py-4 flex items-center justify-between">
      {/* Mobile Drawer Trigger & Page Name */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setMobileOpen(true)}
          className="md:hidden p-2 rounded-xl hover:bg-slate-50 border border-slate-100 text-slate-500 transition-colors"
        >
          <Menu size={18} />
        </button>
        <div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight font-display">
            {getPageTitle()}
          </h1>
          <p className="hidden md:block text-xs text-slate-400 font-medium">Welcome back, {user?.name || 'Guest'}</p>
        </div>
      </div>

      {/* Global Utilities */}
      <div className="flex items-center gap-3">
        {/* Mock Search Bar */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-100 focus-within:border-blue-300 focus-within:bg-white transition-all w-64">
          <Search size={16} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="Search tools, templates..." 
            className="bg-transparent border-none text-xs text-slate-600 focus:outline-none w-full"
          />
        </div>

        {/* Notifications Button */}
        <div className="relative">
          <button 
            onClick={() => { setShowNotifications(!showNotifications); setShowProfileMenu(false); }}
            className={`p-2 rounded-xl border border-slate-100 hover:bg-slate-50 text-slate-500 hover:text-slate-800 transition-all ${showNotifications ? 'bg-slate-50 text-slate-800' : ''}`}
          >
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white"></span>
            <Bell size={18} />
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <>
              <div className="fixed inset-0 z-20" onClick={() => setShowNotifications(false)} />
              <div className="absolute right-0 mt-2.5 w-80 bg-white border border-slate-100 rounded-2xl shadow-luxury p-4 z-30 animate-in fade-in slide-in-from-top-3 duration-200">
                <div className="flex items-center justify-between pb-3 border-b border-slate-50 mb-2">
                  <h3 className="font-bold text-sm text-slate-800">Notifications</h3>
                  <button className="text-xs text-blue-600 hover:underline">Mark all as read</button>
                </div>
                <div className="space-y-1.5">
                  {notifications.map((n) => (
                    <div key={n.id} className={`p-2.5 rounded-xl text-xs transition-colors hover:bg-slate-50 ${!n.read ? 'bg-blue-50/20' : ''}`}>
                      <div className="flex items-start justify-between gap-2">
                        <p className={`font-medium text-slate-700 ${!n.read ? 'font-semibold text-slate-800' : ''}`}>{n.text}</p>
                        {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0 mt-1"></span>}
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1">{n.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Profile Settings Toggle */}
        {user && (
          <div className="relative">
            <button 
              onClick={() => { setShowProfileMenu(!showProfileMenu); setShowNotifications(false); }}
              className="w-9 h-9 rounded-xl overflow-hidden bg-slate-100 border border-slate-100 hover:border-slate-300 transition-colors flex items-center justify-center font-bold text-xs text-slate-700"
            >
              {user.name.split(' ').map(n => n[0]).join('')}
            </button>

            {/* Profile Dropdown */}
            {showProfileMenu && (
              <>
                <div className="fixed inset-0 z-20" onClick={() => setShowProfileMenu(false)} />
                <div className="absolute right-0 mt-2.5 w-56 bg-white border border-slate-100 rounded-2xl shadow-luxury p-2.5 z-30 animate-in fade-in slide-in-from-top-3 duration-200">
                  <div className="px-3 py-2 border-b border-slate-50 mb-1.5">
                    <p className="font-semibold text-sm text-slate-800 truncate">{user.name}</p>
                    <p className="text-xs text-slate-400 truncate mt-0.5">{user.email}</p>
                  </div>
                  <div className="space-y-0.5">
                    <button 
                      onClick={() => handleProfileNav('dashboard')}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-colors"
                    >
                      <UserIcon size={14} className="text-slate-400" />
                      View Profile
                    </button>
                    <button 
                      onClick={() => handleProfileNav('pricing')}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-colors"
                    >
                      <CreditCard size={14} className="text-slate-400" />
                      Upgrade Plan
                    </button>
                    {user.isPremium && (
                      <div className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-amber-600 bg-amber-50/40 border border-amber-100/50 rounded-xl my-1">
                        <Sparkles size={13} />
                        Premium Unlocked
                      </div>
                    )}
                    <button 
                      onClick={logout}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors mt-1.5 border-t border-slate-50 pt-2"
                    >
                      <LogOut size={14} />
                      Log Out
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
