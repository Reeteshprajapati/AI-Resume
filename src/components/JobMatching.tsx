import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Briefcase, 
  Sparkles, 
  TrendingUp, 
  CheckCircle2, 
  XCircle,
  HelpCircle,
  ArrowRight,
  DollarSign
} from 'lucide-react';

export const JobMatching: React.FC = () => {
  const { targetRole, jobMatch, matchJob } = useApp();
  const [jobDescription, setJobDescription] = useState('');
  const [checking, setChecking] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobDescription.trim()) return;
    setChecking(true);
    await matchJob(jobDescription);
    setChecking(false);
  };

  const loadExampleJob = () => {
    const examples: Record<string, string> = {
      "React.js Developer": `Target Role: Front-End Developer (React)
Location: San Francisco, CA (Hybrid)

We are seeking a skilled Front-End Developer with strong expertise in React.js and TypeScript.
Requirements:
- 3+ years experience with React.js, JavaScript, and HTML/CSS.
- Proficient with TypeScript and advanced state management (Context API/Redux).
- Experience setting up CSS frameworks like Tailwind CSS.
- Understanding of Unit Testing using Jest or React Testing Library.
- Familiarity with Next.js App Router is a huge plus.
- Git, CI/CD pipelines, and writing semantic modular layouts.`,

      "Spring Boot Backend Engineer": `Target Role: Backend Engineer (Java / Spring Boot)
Location: Austin, TX (Remote)

We are looking for a backend developer to build robust scale RESTful APIs.
Requirements:
- 2+ years experience writing Java backend services.
- Expert-level understanding of Spring Boot, Spring Data JPA, and Hibernate.
- Proficient in SQL databases (PostgreSQL or MySQL).
- Containerization experience with Docker.
- Familiarity with microservices architectures, Eureka, and API Gateways.
- Git, JUnit testing, and Spring Security/JWT config.`,

      "Human Resources Specialist": `Target Role: Senior Talent Acquisition Partner
Location: New York, NY (Onsite)

We are hiring an HR recruiter to scale our engineering departments.
Requirements:
- 2+ years of experience sourcing tech candidates on LinkedIn Recruiter.
- Masterful utilization of ATS software pipeline tracking systems.
- Experience conducting behavioral screens using standard STAR techniques.
- Knowledge of federal employment compliance laws.
- Onboarding program organization experience.`
    };

    setJobDescription(examples[targetRole] || examples["React.js Developer"]);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="premium-card p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-50 pb-3">
              <h3 className="font-bold text-base text-slate-800 flex items-center gap-2">
                <Briefcase size={18} className="text-blue-600" />
                Job Requirements Pasteboard
              </h3>
              <button 
                type="button" 
                onClick={loadExampleJob}
                className="text-xs font-bold text-blue-600 hover:underline"
              >
                Insert Simulated Job Description
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wide">Paste Job Description here</label>
                <textarea 
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  rows={8}
                  placeholder="Paste details, requirements, bullet points from job listing..." 
                  className="w-full px-3.5 py-3 rounded-xl border border-slate-100 bg-slate-50/50 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-600 focus:outline-none text-xs font-medium text-slate-600 leading-relaxed transition-all resize-none"
                />
              </div>

              <button 
                type="submit" 
                disabled={checking || !jobDescription.trim()}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 rounded-xl shadow-md disabled:opacity-50 btn-premium text-xs"
              >
                {checking ? 'Analyzing Fit Score...' : 'Run AI Fit Checker'}
                <Sparkles size={14} className="shrink-0" />
              </button>
            </form>
          </div>
        </div>

        {/* Informative tips Card */}
        <div className="premium-card p-5 space-y-4">
          <h3 className="font-bold text-sm text-slate-800">Job Fit Simulation Guide</h3>
          <div className="space-y-3.5 text-xs text-slate-500 leading-relaxed">
            <p>
              Our simulator extracts core parameters from your resume and matches them against the technical keyword frequency inside the description.
            </p>
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1.5">
              <p className="font-bold text-slate-700">Calculated Indices:</p>
              <ul className="list-disc pl-4 space-y-1 text-[11px]">
                <li>Keyword frequency correlation</li>
                <li>Target role compliance weight</li>
                <li>Missing skillset multipliers</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* MATCH REPORT OUTPUT */}
      {checking && (
        <div className="premium-card p-12 text-center flex flex-col items-center justify-center min-h-[300px] animate-pulse">
          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
            <Sparkles size={24} className="animate-spin" />
          </div>
          <h3 className="text-base font-bold text-slate-800">Calculating Core Match Scores</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm">Comparing skills matrix with recruiter specifications...</p>
        </div>
      )}

      {!checking && jobMatch && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
          {/* Radial score card */}
          <div className="premium-card p-5 flex flex-col justify-between items-center text-center">
            <div className="w-full text-left">
              <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider">FIT SCORE</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Matching compatibility score</p>
            </div>

            <div className="my-5 relative flex items-center justify-center">
              <svg className="w-28 h-28 transform -rotate-90">
                <circle cx="56" cy="56" r="46" stroke="#F1F5F9" strokeWidth="8" fill="transparent" />
                <circle 
                  cx="56" cy="56" r="46" 
                  stroke={jobMatch.score >= 80 ? '#16A34A' : '#EA580C'} 
                  strokeWidth="8" fill="transparent" 
                  strokeDasharray={289}
                  strokeDashoffset={289 - (289 * jobMatch.score) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-700 ease-out"
                />
              </svg>
              <span className="absolute text-2xl font-extrabold text-slate-800">{jobMatch.score}%</span>
            </div>

            <div className="w-full border-t border-slate-50 pt-3 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-semibold flex items-center gap-1">
                <DollarSign size={14} className="text-emerald-600" />
                Est. Salary:
              </span>
              <span className="font-bold text-slate-800">{jobMatch.salaryEstimation}</span>
            </div>
          </div>

          {/* Skill Breakdown */}
          <div className="premium-card p-5 lg:col-span-2 space-y-4">
            <h4 className="font-bold text-sm text-slate-800">Skillset Correlation Matrix</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {/* Matched skills */}
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-wide flex items-center gap-1">
                  <CheckCircle2 size={12} />
                  Matched Skills ({jobMatch.matchedSkills.length})
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {jobMatch.matchedSkills.map((s, idx) => (
                    <span key={idx} className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-semibold">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing skills */}
              <div className="space-y-2">
                <p className="text-[10px] font-bold text-rose-600 uppercase tracking-wide flex items-center gap-1">
                  <XCircle size={12} />
                  Missing Requirements ({jobMatch.missingSkills.length})
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {jobMatch.missingSkills.map((s, idx) => (
                    <span key={idx} className="px-2 py-1 bg-rose-50 text-rose-700 rounded-lg text-xs font-semibold">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Suggestions to bridge gaps */}
            <div className="border-t border-slate-50 pt-4 space-y-3">
              <h5 className="font-bold text-xs text-slate-700">How to align with this position:</h5>
              <div className="space-y-2">
                {jobMatch.suggestions.map((s, idx) => (
                  <p key={idx} className="text-xs text-slate-500 flex items-start gap-2 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                    {s}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
