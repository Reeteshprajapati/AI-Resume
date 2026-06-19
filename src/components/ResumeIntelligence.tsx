import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { 
  UploadCloud, 
  FileText, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle,
  RefreshCw,
  PlusCircle,
  HelpCircle,
  ArrowRight
} from 'lucide-react';

export const ResumeIntelligence: React.FC = () => {
  const { resumeData, analyzeResume, resetResume, targetRole } = useApp();
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = () => {
    setDragging(false);
  };

  const startAnalysis = async (fileName: string) => {
    setLoading(true);
    await analyzeResume(fileName);
    setLoading(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      startAnalysis(file.name);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      startAnalysis(file.name);
    }
  };

  const triggerInput = () => {
    fileInputRef.current?.click();
  };

  const handleSelectDemoResume = () => {
    const demoName = `Resume_${targetRole.replace(/\s+/g, '')}_2026.pdf`;
    startAnalysis(demoName);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {!resumeData && !loading ? (
        /* Uploader Area */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={triggerInput}
              className={`premium-card p-10 border-2 border-dashed flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${
                dragging 
                  ? 'border-blue-500 bg-blue-50/10' 
                  : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/20'
              }`}
            >
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx,.txt"
                className="hidden"
              />
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 shadow-sm shadow-blue-100/50">
                <UploadCloud size={28} />
              </div>
              <h3 className="text-base font-bold text-slate-800">Upload your Resume</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-sm leading-relaxed">
                Drag and drop your PDF, DOCX or TXT resume here, or click to browse. Files up to 5MB are supported.
              </p>
              <div className="mt-6 px-4.5 py-2 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100 text-xs font-bold text-slate-600 transition-all">
                Select File
              </div>
            </div>

            {/* Quick Demo Resume Trigger */}
            <div className="premium-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-blue-50/20 to-purple-50/20">
              <div>
                <h4 className="font-bold text-sm text-slate-800 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-blue-600" />
                  Testing NextHire AI?
                </h4>
                <p className="text-xs text-slate-400 mt-1 max-w-lg">
                  Don't have a resume file at hand? Use our pre-filled simulation developer resume tailored to your target career role: <span className="font-bold text-slate-700">{targetRole}</span>.
                </p>
              </div>
              <button 
                onClick={handleSelectDemoResume}
                className="px-4 py-2 bg-white border border-slate-100 text-slate-700 hover:bg-slate-50 font-bold text-xs rounded-xl shadow-sm transition-all text-center"
              >
                Use Simulated Template
              </button>
            </div>
          </div>

          {/* Quick Guide Card */}
          <div className="premium-card p-5 space-y-4">
            <h3 className="font-bold text-sm text-slate-800">ATS Optimization Guide</h3>
            <div className="space-y-3.5 text-xs text-slate-500 leading-relaxed">
              <div className="flex gap-3">
                <div className="w-5 h-5 rounded bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-[10px] shrink-0">1</div>
                <p>Upload your current resume in standard formats. Word docs or clean PDFs work best.</p>
              </div>
              <div className="flex gap-3">
                <div className="w-5 h-5 rounded bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-[10px] shrink-0">2</div>
                <p>NextHire AI parses your text layout to extract core skills and structure indices.</p>
              </div>
              <div className="flex gap-3">
                <div className="w-5 h-5 rounded bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-[10px] shrink-0">3</div>
                <p>Compare against keywords from job market trends to generate optimization scores.</p>
              </div>
            </div>
          </div>
        </div>
      ) : loading ? (
        /* Loader Animation */
        <div className="premium-card p-12 text-center flex flex-col items-center justify-center min-h-[350px]">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 relative animate-pulse shadow-sm shadow-blue-100">
            <FileText size={24} />
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center text-white text-[8px] font-extrabold animate-bounce">AI</span>
          </div>
          <h3 className="text-lg font-bold text-slate-800 animate-pulse">Parsing & Scanning Resume</h3>
          <p className="text-xs text-slate-400 mt-2 max-w-sm leading-relaxed">
            Running layouts parsing models, checking dictionary spellings, analyzing semantic skill weights for <span className="font-semibold text-slate-600">{targetRole}</span>...
          </p>

          <div className="w-64 h-1.5 bg-slate-100 rounded-full overflow-hidden mt-6">
            <div className="h-full bg-gradient-to-r from-blue-600 to-purple-600 animate-[loading_2s_infinite_linear] w-[60%]" />
          </div>
          <style>{`
            @keyframes loading {
              0% { transform: translateX(-100%); }
              100% { transform: translateX(200%); }
            }
          `}</style>
        </div>
      ) : (
        /* Dashboard analysis report */
        <div className="space-y-6">
          {/* Top Panel Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-white border border-slate-100 rounded-2xl shadow-luxury">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <FileText size={20} />
              </div>
              <div className="overflow-hidden">
                <p className="font-bold text-sm text-slate-800 truncate">{resumeData?.fileName}</p>
                <p className="text-[10px] text-slate-400 font-medium">Successfully parsed & analyzed for {targetRole}</p>
              </div>
            </div>
            <button 
              onClick={resetResume}
              className="flex items-center justify-center gap-1.5 px-4 py-2 border border-slate-100 rounded-xl hover:bg-slate-50 text-xs font-bold text-slate-500 hover:text-slate-700 transition-colors shrink-0"
            >
              <RefreshCw size={12} />
              Re-upload Resume
            </button>
          </div>

          {/* Core Diagnostic Scoring */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* ATS Metric */}
            <div className="premium-card p-5 flex flex-col justify-between items-center text-center">
              <div className="w-full text-left">
                <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider">ATS MATCH RATE</h4>
                <p className="text-[10px] font-semibold text-slate-400 mt-0.5">Estimated index match score</p>
              </div>
              <div className="my-5 relative flex items-center justify-center">
                <svg className="w-28 h-28 transform -rotate-90">
                  <circle cx="56" cy="56" r="46" stroke="#F1F5F9" strokeWidth="8" fill="transparent" />
                  <circle 
                    cx="56" cy="56" r="46" 
                    stroke="#2563EB" strokeWidth="8" fill="transparent" 
                    strokeDasharray={289}
                    strokeDashoffset={289 - (289 * (resumeData?.atsScore || 0)) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <span className="absolute text-2xl font-extrabold text-slate-800">{resumeData?.atsScore}%</span>
              </div>
              <span className="text-[10px] font-extrabold text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded">MODERATE MATCH</span>
            </div>

            {/* Grammar Diagnostic */}
            <div className="premium-card p-5 flex flex-col justify-between items-center text-center">
              <div className="w-full text-left">
                <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider">GRAMMAR & SPELLCHECK</h4>
                <p className="text-[10px] font-semibold text-slate-400 mt-0.5">Clarity and syntax checks</p>
              </div>
              <div className="my-5 relative flex items-center justify-center">
                <svg className="w-28 h-28 transform -rotate-90">
                  <circle cx="56" cy="56" r="46" stroke="#F1F5F9" strokeWidth="8" fill="transparent" />
                  <circle 
                    cx="56" cy="56" r="46" 
                    stroke="#16A34A" strokeWidth="8" fill="transparent" 
                    strokeDasharray={289}
                    strokeDashoffset={289 - (289 * (resumeData?.grammarScore || 0)) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <span className="absolute text-2xl font-extrabold text-slate-800">{resumeData?.grammarScore}%</span>
              </div>
              <span className="text-[10px] font-extrabold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded">EXCELLENT WRITING</span>
            </div>

            {/* Layout Diagnostic */}
            <div className="premium-card p-5 flex flex-col justify-between items-center text-center">
              <div className="w-full text-left">
                <h4 className="font-bold text-xs text-slate-400 uppercase tracking-wider">LAYOUT & FORMATTING</h4>
                <p className="text-[10px] font-semibold text-slate-400 mt-0.5">Structure and section indicators</p>
              </div>
              <div className="my-5 relative flex items-center justify-center">
                <svg className="w-28 h-28 transform -rotate-90">
                  <circle cx="56" cy="56" r="46" stroke="#F1F5F9" strokeWidth="8" fill="transparent" />
                  <circle 
                    cx="56" cy="56" r="46" 
                    stroke="#7C3AED" strokeWidth="8" fill="transparent" 
                    strokeDasharray={289}
                    strokeDashoffset={289 - (289 * (resumeData?.formatScore || 0)) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <span className="absolute text-2xl font-extrabold text-slate-800">{resumeData?.formatScore}%</span>
              </div>
              <span className="text-[10px] font-extrabold text-purple-600 bg-purple-50 border border-purple-100 px-2 py-0.5 rounded">STRONG LAYOUT</span>
            </div>
          </div>

          {/* Keywords and Diagnostics panel */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Keywords Analysis */}
            <div className="premium-card p-5 space-y-4">
              <h4 className="font-bold text-sm text-slate-800 flex items-center gap-1.5">
                <AlertTriangle size={15} className="text-amber-500" />
                ATS Keyword Diagnostics
              </h4>
              <div className="space-y-4">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-wide">Skills Identified ({resumeData?.skills.length})</p>
                  <div className="flex flex-wrap gap-1.5">
                    {resumeData?.skills.map((s, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-lg bg-emerald-50/50 border border-emerald-100/50 text-emerald-700 text-xs font-semibold flex items-center gap-1">
                        <CheckCircle2 size={11} />
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-wide">Missing Core Keywords ({resumeData?.missingKeywords.length})</p>
                  <div className="flex flex-wrap gap-1.5">
                    {resumeData?.missingKeywords.map((k, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-lg bg-rose-50/50 border border-rose-100/50 text-rose-700 text-xs font-semibold flex items-center gap-1">
                        <XCircle size={11} />
                        {k}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Strengths & Weaknesses */}
            <div className="premium-card p-5 space-y-4">
              <h4 className="font-bold text-sm text-slate-800">Format & Structure Analysis</h4>
              <div className="space-y-4 text-xs">
                <div>
                  <p className="text-[10px] font-bold text-emerald-600 mb-2 uppercase tracking-wide">Detected Strengths</p>
                  <ul className="space-y-2">
                    {resumeData?.strengths.map((str, idx) => (
                      <li key={idx} className="flex gap-2 text-slate-600 leading-relaxed">
                        <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                        {str}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-rose-600 mb-2 uppercase tracking-wide">Key Weaknesses</p>
                  <ul className="space-y-2">
                    {resumeData?.weaknesses.map((w, idx) => (
                      <li key={idx} className="flex gap-2 text-slate-600 leading-relaxed">
                        <XCircle size={14} className="text-rose-500 shrink-0 mt-0.5" />
                        {w}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* AI Recommendations */}
          <div className="premium-card p-5 space-y-4 bg-gradient-to-r from-blue-50/10 to-transparent">
            <h4 className="font-bold text-sm text-slate-800 flex items-center gap-1.5">
              <Sparkles size={15} className="text-blue-600" />
              Actionable AI Recommendations
            </h4>
            <div className="space-y-3">
              {resumeData?.suggestions.map((s, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-xl border border-slate-50 bg-white">
                  <div className="w-5 h-5 rounded-lg bg-blue-50 text-blue-600 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{s}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
