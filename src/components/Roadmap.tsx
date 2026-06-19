import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  CheckSquare, 
  Square, 
  Award, 
  BookOpen, 
  MapPin, 
  TrendingUp, 
  ChevronRight, 
  Clock 
} from 'lucide-react';

export const Roadmap: React.FC = () => {
  const { targetRole, setTargetRole, roadmap, toggleTask } = useApp();

  const completedCount = roadmap.reduce((acc, month) => acc + month.tasks.filter(t => t.completed).length, 0);
  const totalCount = roadmap.reduce((acc, month) => acc + month.tasks.length, 0);
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const handleRoleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTargetRole(e.target.value);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Selector & Overview Panel */}
      <div className="premium-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Configure Target Role</label>
          <select 
            value={targetRole} 
            onChange={handleRoleChange}
            className="px-3.5 py-2.5 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-600 focus:outline-none text-sm font-bold text-slate-700 transition-all cursor-pointer w-64"
          >
            <option value="React.js Developer">React.js Developer</option>
            <option value="Spring Boot Backend Engineer">Spring Boot Backend Engineer</option>
            <option value="Human Resources Specialist">Human Resources Specialist</option>
          </select>
          <p className="text-xs text-slate-400 mt-1.5">Changing your target role generates a customized learning path.</p>
        </div>

        {/* Dynamic Progress indicator */}
        <div className="flex items-center gap-5 shrink-0 bg-slate-50/50 border border-slate-100/60 p-4 rounded-2xl w-full md:w-auto">
          <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
            <svg className="w-16 h-16 transform -rotate-90">
              <circle cx="32" cy="32" r="28" stroke="#E2E8F0" strokeWidth="5" fill="transparent" />
              <circle 
                cx="32" cy="32" r="28" 
                stroke="#7C3AED" strokeWidth="5" fill="transparent" 
                strokeDasharray={176}
                strokeDashoffset={176 - (176 * progressPercent) / 100}
                strokeLinecap="round"
                className="transition-all duration-700 ease-out"
              />
            </svg>
            <span className="absolute text-sm font-extrabold text-slate-800">{progressPercent}%</span>
          </div>
          <div>
            <p className="font-bold text-sm text-slate-800">Learning Progress</p>
            <p className="text-xs text-slate-400 mt-0.5">{completedCount} of {totalCount} goals achieved</p>
          </div>
        </div>
      </div>

      {/* Learning Timeline Tree */}
      <div className="space-y-6 relative before:absolute before:left-6.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
        {roadmap.map((month, monthIdx) => {
          const isMonthCompleted = month.tasks.every(t => t.completed);
          
          return (
            <div key={monthIdx} className="relative pl-12 animate-in fade-in slide-in-from-bottom-2 duration-300">
              {/* Timeline dot */}
              <div className={`absolute left-4.5 top-1.5 w-4 h-4 rounded-full border-4 ring-4 ring-white ${
                isMonthCompleted 
                  ? 'bg-emerald-500 border-emerald-200' 
                  : month.tasks.some(t => t.completed)
                  ? 'bg-purple-500 border-purple-200'
                  : 'bg-slate-300 border-slate-100'
              }`} />

              <div className="premium-card p-5 space-y-4">
                {/* Month Title */}
                <div className="flex items-center justify-between border-b border-slate-50 pb-3">
                  <div className="flex items-center gap-2">
                    <BookOpen size={16} className="text-purple-600" />
                    <h3 className="font-bold text-sm text-slate-800">{month.month}</h3>
                  </div>
                  {isMonthCompleted && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 px-2 py-0.5 rounded bg-emerald-50 border border-emerald-100">
                      <Award size={11} />
                      ACHIEVED
                    </span>
                  )}
                </div>

                {/* Sub-tasks lists */}
                <div className="space-y-3.5">
                  {month.tasks.map((task, taskIdx) => (
                    <div 
                      key={task.id} 
                      onClick={() => toggleTask(monthIdx, taskIdx)}
                      className={`flex items-start gap-3 p-3 rounded-xl border border-slate-50 bg-slate-50/10 cursor-pointer transition-all hover:bg-slate-50/50 hover:border-slate-200 select-none ${
                        task.completed ? 'opacity-80' : ''
                      }`}
                    >
                      <button className="shrink-0 mt-0.5 transition-colors">
                        {task.completed ? (
                          <CheckSquare size={16} className="text-emerald-500" />
                        ) : (
                          <Square size={16} className="text-slate-300 hover:text-slate-500" />
                        )}
                      </button>
                      <div>
                        <p className={`text-xs font-semibold text-slate-700 leading-relaxed ${task.completed ? 'line-through text-slate-400 font-normal' : ''}`}>
                          {task.name}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Career Goal Card */}
      <div className="premium-card p-6 bg-gradient-to-r from-purple-50/20 to-blue-50/20 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 border border-purple-100">
            <Award size={22} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-800">Recruiter Evaluation Ready</h4>
            <p className="text-xs text-slate-400 mt-0.5">Complete this roadmap to automatically submit your profile for curated high-tier job matches.</p>
          </div>
        </div>
        <div className="text-xs font-bold text-purple-600 flex items-center gap-1">
          Reach 100% Progress
          <ChevronRight size={14} />
        </div>
      </div>
    </div>
  );
};
