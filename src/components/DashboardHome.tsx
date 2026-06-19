import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  TrendingUp, 
  Award, 
  FileText, 
  Briefcase, 
  ArrowUpRight, 
  CheckCircle,
  Lightbulb,
  Clock,
  ChevronRight
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip,
  CartesianGrid 
} from 'recharts';

export const DashboardHome: React.FC = () => {
  const { user, resumeData, targetRole, roadmap, setActiveTab } = useApp();

  // Simulated chart data
  const data = [
    { name: 'W1', score: 45 },
    { name: 'W2', score: 52 },
    { name: 'W3', score: 60 },
    { name: 'W4', score: 68 },
    { name: 'W5', score: 72 },
    { name: 'W6', score: 78 },
  ];

  // Calculate stats
  const completedTasks = roadmap.reduce((acc, month) => acc + month.tasks.filter(t => t.completed).length, 0);
  const totalTasks = roadmap.reduce((acc, month) => acc + month.tasks.length, 0);
  const roadmapProgress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  const atsScore = resumeData?.atsScore || 65;
  const readinessScore = Math.round((atsScore + roadmapProgress) / 2);

  const stats = [
    { 
      name: 'ATS Resume Score', 
      value: `${atsScore}%`, 
      change: resumeData ? '+12% from upload' : 'Baseline', 
      type: 'ats', 
      icon: FileText,
      color: 'text-blue-600',
      bg: 'bg-blue-50/50'
    },
    { 
      name: 'Roadmap Tasks', 
      value: `${completedTasks}/${totalTasks}`, 
      change: `${roadmapProgress}% Complete`, 
      type: 'roadmap', 
      icon: Award,
      color: 'text-purple-600',
      bg: 'bg-purple-50/50'
    },
    { 
      name: 'Skill Readiness', 
      value: `${readinessScore}%`, 
      change: 'Job Market Average: 68%', 
      type: 'skills', 
      icon: TrendingUp,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50/50'
    },
  ];

  const recommendations = [
    { 
      id: 1, 
      title: "Improve Resume Keywords", 
      desc: "ATS analysis shows you are missing hot skills like TypeScript. Enhance your resume now.",
      tab: 'resume-intel'
    },
    { 
      id: 2, 
      title: "Complete Month 1 Roadmaps", 
      desc: `Finish your pending learning tasks to raise your overall Readiness score.`,
      tab: 'roadmap'
    },
    { 
      id: 3, 
      title: "Try a Practice Mock Interview", 
      desc: "Test your confidence levels with a simulated interview coach.",
      tab: 'mock-interview'
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Welcome Hero Card */}
      <div className="premium-card p-6 relative overflow-hidden bg-gradient-to-r from-white via-white to-blue-50/10">
        <div className="absolute top-0 right-0 w-[300px] h-full bg-gradient-to-l from-blue-600/5 to-transparent pointer-events-none rounded-r-2xl" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              Welcome back, {user?.name || 'Developer'}! 👋
            </h2>
            <p className="text-sm text-slate-500 mt-1 max-w-xl">
              Here is your career dashboard for <span className="font-semibold text-blue-600">{targetRole}</span>. You have completed <span className="font-semibold">{completedTasks} tasks</span> this week. Keep going to reach your career goal.
            </p>
          </div>
          <button 
            onClick={() => setActiveTab('roadmap')}
            className="inline-flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 hover:shadow-md transition-all self-start md:self-auto shrink-0"
          >
            Continue Learning
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>

      {/* Grid Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="premium-card p-5 flex items-center justify-between">
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.name}</span>
                <div className="text-2xl font-extrabold text-slate-800">{stat.value}</div>
                <div className="text-xs font-semibold text-slate-400">{stat.change}</div>
              </div>
              <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
                <Icon size={22} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Analytics & Performance Block */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Growth Chart */}
        <div className="premium-card p-5 lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-slate-800">Career Growth Trend</h3>
              <p className="text-xs text-slate-400">Weekly progress score indicator</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 px-2 py-1 rounded-lg bg-emerald-50 border border-emerald-100">
              <TrendingUp size={12} />
              +18.4%
            </span>
          </div>

          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #E2E8F0', fontSize: '12px', boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.05)' }} 
                  labelClassName="font-bold text-slate-800"
                />
                <Area type="monotone" dataKey="score" stroke="#2563EB" strokeWidth={2.5} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Readiness Circular Progress Gauge */}
        <div className="premium-card p-5 flex flex-col justify-between items-center text-center">
          <div className="w-full text-left">
            <h3 className="font-bold text-base text-slate-800">NextHire Core Readiness</h3>
            <p className="text-xs text-slate-400">Aggregated simulation readiness score</p>
          </div>

          {/* Premium Circular Ring */}
          <div className="relative flex items-center justify-center my-6">
            <svg className="w-36 h-36 transform -rotate-90">
              <circle
                cx="72"
                cy="72"
                r="62"
                stroke="#F1F5F9"
                strokeWidth="10"
                fill="transparent"
              />
              <circle
                cx="72"
                cy="72"
                r="62"
                stroke="url(#purpleBlueGrad)"
                strokeWidth="10"
                fill="transparent"
                strokeDasharray={389.5}
                strokeDashoffset={389.5 - (389.5 * readinessScore) / 100}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
              <defs>
                <linearGradient id="purpleBlueGrad" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-extrabold text-slate-800">{readinessScore}%</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">READY</span>
            </div>
          </div>

          <div className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 text-xs text-slate-500 font-medium leading-relaxed">
            🎓 Keep completing modules to reach the <span className="font-bold text-slate-700">85% threshold</span> requested by top recruiters.
          </div>
        </div>
      </div>

      {/* AI Suggestions & Recent Activities Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recommendations list */}
        <div className="premium-card p-5 lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-amber-50 text-amber-600 border border-amber-100">
              <Lightbulb size={16} />
            </div>
            <h3 className="font-bold text-base text-slate-800">AI Growth Suggestions</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {recommendations.map((rec) => (
              <div 
                key={rec.id} 
                onClick={() => setActiveTab(rec.tab)}
                className="p-4 rounded-xl border border-slate-50 hover:border-blue-100 bg-slate-50/20 hover:bg-blue-50/5 hover:shadow-sm cursor-pointer transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-bold text-xs text-slate-800 flex items-center justify-between">
                    {rec.title}
                    <ChevronRight size={12} className="text-slate-400" />
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">{rec.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="premium-card p-5 space-y-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-slate-50 text-slate-600 border border-slate-100">
              <Clock size={16} />
            </div>
            <h3 className="font-bold text-base text-slate-800">Recent Activities</h3>
          </div>
          <div className="space-y-3.5">
            <div className="flex gap-3 text-xs">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
              <div>
                <p className="font-semibold text-slate-700">Target Role Configured</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Today at 12:45 PM</p>
              </div>
            </div>
            <div className="flex gap-3 text-xs">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
              <div>
                <p className="font-semibold text-slate-700">Vite React Project setup completed</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Today at 12:30 PM</p>
              </div>
            </div>
            <div className="flex gap-3 text-xs">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 shrink-0" />
              <div>
                <p className="font-semibold text-slate-700">Account session initialized</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Today at 12:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
