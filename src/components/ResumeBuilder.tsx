import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  FileText, 
  Sparkles, 
  Copy, 
  Check, 
  Maximize2, 
  Printer, 
  FileCheck, 
  FileSignature 
} from 'lucide-react';

export const ResumeBuilder: React.FC = () => {
  const { enhanceResumePoint, generateCoverLetter, targetRole } = useApp();
  
  // Section 1: Bullet Enhancer State
  const [basicPoint, setBasicPoint] = useState('');
  const [enhancedPoint, setEnhancedPoint] = useState('');
  const [enhancing, setEnhancing] = useState(false);
  const [copiedPoint, setCopiedPoint] = useState(false);

  // Section 2: Cover Letter State
  const [tone, setTone] = useState<'professional' | 'creative' | 'executive'>('professional');
  const [projectDetails, setProjectDetails] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [generatingLetter, setGeneratingLetter] = useState(false);
  const [copiedLetter, setCopiedLetter] = useState(false);

  // Simulated Templates List
  const templates = [
    { id: 1, name: 'Minimalist Linear', description: 'Clean layout inspired by tech startups.', rating: '4.9/5' },
    { id: 2, name: 'Executive Harvard', description: 'Classic serif layout for senior management.', rating: '4.8/5' },
    { id: 3, name: 'Creative Slate', description: 'Modern design with a left sidebar profile.', rating: '4.7/5' }
  ];

  const handleEnhance = () => {
    if (!basicPoint.trim()) return;
    setEnhancing(true);
    setTimeout(() => {
      const enhanced = enhanceResumePoint(basicPoint);
      setEnhancedPoint(enhanced);
      setEnhancing(false);
    }, 1000);
  };

  const handleGenerateLetter = () => {
    setGeneratingLetter(true);
    setTimeout(() => {
      const generated = generateCoverLetter(tone, projectDetails);
      setCoverLetter(generated);
      setGeneratingLetter(false);
    }, 1200);
  };

  const handleCopy = (text: string, setCopied: (v: boolean) => void) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bullet Enhancer Module */}
        <div className="premium-card p-5 space-y-4">
          <h3 className="font-bold text-base text-slate-800 flex items-center gap-2">
            <Sparkles size={18} className="text-purple-600 animate-pulse" />
            AI Resume Bullet Point Enhancer
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Convert weak, descriptive points into high-impact, metrics-driven professional statements.
          </p>

          <div className="space-y-3">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-wide">Enter standard sentence</label>
              <textarea 
                value={basicPoint}
                onChange={(e) => setBasicPoint(e.target.value)}
                placeholder="Example: 'I wrote frontend react features' or 'I managed databases'" 
                className="w-full px-3 py-2 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white text-xs text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-600 transition-all resize-none h-20"
              />
            </div>

            <button 
              onClick={handleEnhance}
              disabled={enhancing || !basicPoint.trim()}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm transition-all btn-premium disabled:opacity-50"
            >
              {enhancing ? 'Enhancing point...' : 'Transform Bullet Statement'}
            </button>

            {enhancedPoint && (
              <div className="p-4 rounded-xl bg-blue-50/20 border border-blue-100/50 space-y-2.5 animate-in fade-in duration-300">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-bold text-blue-600 tracking-wider">AI RECOMMENDATION:</span>
                  <button 
                    onClick={() => handleCopy(enhancedPoint, setCopiedPoint)}
                    className="p-1.5 rounded-lg bg-white border border-slate-100 hover:bg-slate-50 text-slate-500 transition-colors"
                  >
                    {copiedPoint ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                  </button>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-semibold italic">
                  "{enhancedPoint}"
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Cover Letter Generator */}
        <div className="premium-card p-5 space-y-4">
          <h3 className="font-bold text-base text-slate-800 flex items-center gap-2">
            <FileSignature size={18} className="text-blue-600" />
            AI Cover Letter Writer
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Generate customized cover letters written in tailored professional tones.
          </p>

          <div className="space-y-3.5">
            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-wide">Select Letter Tone</label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-100 bg-slate-50 text-xs font-bold text-slate-700 focus:outline-none transition-all cursor-pointer"
                >
                  <option value="professional">Professional / Technical</option>
                  <option value="creative">Creative / Startup</option>
                  <option value="executive">Executive / Corporate</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-wide">Key Details (Optional)</label>
                <input 
                  type="text" 
                  value={projectDetails}
                  onChange={(e) => setProjectDetails(e.target.value)}
                  placeholder="e.g. NextHire app, Java migrations" 
                  className="w-full px-3 py-2 rounded-xl border border-slate-100 bg-slate-50 text-xs text-slate-600 focus:outline-none transition-all"
                />
              </div>
            </div>

            <button 
              onClick={handleGenerateLetter}
              disabled={generatingLetter}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold text-xs shadow-md shadow-blue-100 btn-premium transition-all"
            >
              {generatingLetter ? 'Composing letter templates...' : 'Generate Cover Letter'}
            </button>
          </div>
        </div>
      </div>

      {/* Cover Letter Output Panel */}
      {coverLetter && (
        <div className="premium-card p-6 space-y-4 animate-in fade-in slide-in-from-bottom-3 duration-300">
          <div className="flex items-center justify-between border-b border-slate-50 pb-3">
            <div className="flex items-center gap-2">
              <FileCheck size={16} className="text-emerald-600" />
              <h4 className="font-bold text-sm text-slate-800">Generated Cover Letter Preview</h4>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => handleCopy(coverLetter, setCopiedLetter)}
                className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-100 rounded-xl hover:bg-slate-50 text-xs font-bold text-slate-500 hover:text-slate-700 transition-colors"
              >
                {copiedLetter ? (
                  <>
                    <Check size={12} className="text-emerald-600" />
                    Copied Letter
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    Copy Letter
                  </>
                )}
              </button>
              <button 
                onClick={() => window.print()}
                className="p-1.5 border border-slate-100 rounded-xl hover:bg-slate-50 text-slate-500 transition-colors"
                title="Print Letter"
              >
                <Printer size={14} />
              </button>
            </div>
          </div>

          <div className="p-6 bg-slate-50/50 border border-slate-100 rounded-xl font-mono text-xs text-slate-600 whitespace-pre-line leading-relaxed max-w-3xl mx-auto shadow-inner">
            {coverLetter}
          </div>
        </div>
      )}

      {/* Resume Templates List */}
      <div className="premium-card p-5 space-y-4">
        <h3 className="font-bold text-sm text-slate-800">Premium Resume Layouts</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {templates.map((temp) => (
            <div key={temp.id} className="p-4 rounded-xl border border-slate-100 hover:border-blue-100 hover:bg-blue-50/5 transition-all flex flex-col justify-between group relative overflow-hidden">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-xs text-slate-800">{temp.name}</span>
                  <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">{temp.rating}</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">{temp.description}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-bold">Simulated PDF Preview</span>
                <span className="p-1 rounded bg-slate-50 text-slate-500 hover:text-slate-800 hover:bg-slate-100 cursor-pointer">
                  <Maximize2 size={12} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
