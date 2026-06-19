import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  MessageSquare, 
  Play, 
  Mic, 
  MicOff,
  Video, 
  Volume2, 
  Clock, 
  Award, 
  AlertTriangle,
  CheckCircle2, 
  TrendingUp,
  RefreshCw,
  CornerDownLeft,
  Info
} from 'lucide-react';

export const MockInterview: React.FC = () => {
  const { interview, startInterview, sendInterviewAnswer, endInterview, resetInterview } = useApp();
  const [candidateText, setCandidateText] = useState('');
  const [voiceMode, setVoiceMode] = useState(false);

  const domains = [
    { id: 'React.js', name: 'React.js Frontend', description: 'Hooks, virtual DOM, performance, and context API queries.', questionsCount: 4 },
    { id: 'Spring Boot', name: 'Spring Boot Framework', description: 'Dependency injection, Hibernate JPA, and backend architecture topics.', questionsCount: 4 },
    { id: 'Java', name: 'Java Standard Edition', description: 'Collections framework, memory models, and core OOP fundamentals.', questionsCount: 4 },
    { id: 'Human Resources (HR)', name: 'HR Behavioral Screen', description: 'STAR method questions, conflict resolution, and soft skill reviews.', questionsCount: 4 }
  ];

  const handleStart = (domainId: string) => {
    startInterview(domainId);
  };

  const handleSubmitAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateText.trim()) return;
    sendInterviewAnswer(candidateText);
    setCandidateText('');
  };

  const handleMicToggle = () => {
    setVoiceMode(!voiceMode);
    if (!voiceMode) {
      // Simulate speaking text
      const speechSamples = [
        "In my experience, React virtual DOM calculates the diffing algorithm first to make minimal patches to the real DOM.",
        "Spring Boot configures spring frameworks automatically using sensible defaults, which reduces developer bootstrapping overhead.",
        "Java interfaces define absolute contracts that classes implement, helping decouple callers from concrete architectures."
      ];
      const selectedSpeech = speechSamples[Math.floor(Math.random() * speechSamples.length)];
      
      setTimeout(() => {
        setCandidateText(selectedSpeech);
        setVoiceMode(false);
      }, 3000);
    }
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins}:${remainingSecs < 10 ? '0' : ''}${remainingSecs}`;
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {!interview.active && !interview.completed ? (
        /* Domain Selector Deck */
        <div className="space-y-6">
          <div className="premium-card p-6 bg-gradient-to-r from-blue-50/15 to-transparent">
            <h3 className="font-bold text-base text-slate-800 flex items-center gap-2">
              <Video size={18} className="text-blue-600" />
              Recruiter Simulation: Mock Technical & HR Screenings
            </h3>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Accelerate your preparation by simulating mock screens. Practice structured responses to critical questions, manage active timers, and review confidence metrics graded by simulated scoring metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {domains.map((dom) => (
              <div 
                key={dom.id} 
                onClick={() => handleStart(dom.id)}
                className="premium-card p-5 cursor-pointer hover:border-blue-200 flex flex-col justify-between h-48 group relative overflow-hidden"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">MOCK PLATFORM</span>
                  <h4 className="font-bold text-sm text-slate-800 group-hover:text-blue-600 transition-colors">{dom.name}</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{dom.description}</p>
                </div>
                <div className="border-t border-slate-50 pt-3 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-semibold">{dom.questionsCount} Standard Topics</span>
                  <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <Play size={12} className="fill-current shrink-0" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : interview.active ? (
        /* Active Interview Messenger */
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Chat main space */}
          <div className="lg:col-span-3 premium-card flex flex-col h-[520px]">
            {/* Header info */}
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping"></div>
                <div>
                  <h4 className="font-bold text-sm text-slate-800">{interview.domain} Tech Screen</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Session Active • 4 Questions Total</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                {/* Timer */}
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl font-mono text-xs text-slate-600">
                  <Clock size={13} className="text-slate-400" />
                  {formatTime(interview.timeLeft)}
                </div>
                
                <button 
                  onClick={endInterview}
                  className="px-3.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold rounded-xl border border-rose-100 transition-colors"
                >
                  End Session
                </button>
              </div>
            </div>

            {/* Chat message display */}
            <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-slate-50/20">
              {interview.messages.map((m) => (
                <div 
                  key={m.id} 
                  className={`flex ${m.sender === 'interviewer' ? 'justify-start' : 'justify-end'} animate-in fade-in duration-200`}
                >
                  <div className={`max-w-xl p-4 rounded-2xl text-xs leading-relaxed ${
                    m.sender === 'interviewer' 
                      ? 'bg-white border border-slate-100 text-slate-700 rounded-tl-none shadow-sm' 
                      : 'bg-blue-600 text-white rounded-tr-none shadow-sm'
                  }`}>
                    {m.sender === 'interviewer' && (
                      <p className="text-[9px] font-bold text-blue-600 uppercase tracking-wider mb-1.5">AI Interviewer</p>
                    )}
                    <p className="whitespace-pre-line font-medium">{m.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Response input deck */}
            <div className="p-4 border-t border-slate-100 bg-white">
              <form onSubmit={handleSubmitAnswer} className="flex gap-2">
                <div className="flex-1 relative">
                  <textarea 
                    value={candidateText}
                    onChange={(e) => setCandidateText(e.target.value)}
                    placeholder={voiceMode ? "Listening to simulated speech input... Speak now." : "Type your technical answer here..."}
                    disabled={voiceMode}
                    rows={2}
                    className="w-full pl-3.5 pr-20 py-2.5 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-600 focus:outline-none text-xs font-medium text-slate-600 leading-relaxed transition-all resize-none"
                  />
                  <div className="absolute right-2.5 bottom-3.5 flex items-center gap-1.5">
                    {/* Microphone Graphic with Wave Animation */}
                    <button
                      type="button"
                      onClick={handleMicToggle}
                      className={`p-2 rounded-xl transition-all ${
                        voiceMode 
                          ? 'bg-rose-500 text-white animate-pulse' 
                          : 'bg-slate-50 text-slate-400 hover:text-slate-600 border border-slate-100'
                      }`}
                      title={voiceMode ? 'Voice Mode Active' : 'Enable Speech-to-Text'}
                    >
                      {voiceMode ? <Mic size={14} /> : <MicOff size={14} />}
                    </button>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={!candidateText.trim() || voiceMode}
                  className="px-4.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md disabled:opacity-50 transition-all flex items-center justify-center shrink-0 self-end py-3 text-xs"
                >
                  Submit
                </button>
              </form>
              {voiceMode && (
                <div className="mt-2.5 flex items-center gap-2 text-[10px] text-rose-500 font-semibold justify-center">
                  <div className="flex gap-0.5 items-center">
                    <span className="w-1 h-3 bg-rose-500 animate-bounce"></span>
                    <span className="w-1 h-4.5 bg-rose-500 animate-bounce delay-75"></span>
                    <span className="w-1 h-2 bg-rose-500 animate-bounce delay-150"></span>
                  </div>
                  Voice simulation active: Listening... (Auto-completes speech in 3s)
                </div>
              )}
            </div>
          </div>

          {/* Progress checks sidebar */}
          <div className="space-y-5">
            <div className="premium-card p-5 space-y-4">
              <h4 className="font-bold text-sm text-slate-800">Interview Progress</h4>
              <div className="space-y-3">
                {[0, 1, 2, 3].map((idx) => {
                  const isDone = interview.currentQuestionIndex > idx;
                  const isCurrent = interview.currentQuestionIndex === idx;
                  return (
                    <div 
                      key={idx} 
                      className={`flex items-center gap-3 p-2.5 rounded-xl border text-xs font-semibold ${
                        isCurrent 
                          ? 'bg-blue-50 border-blue-200 text-blue-700' 
                          : isDone 
                          ? 'bg-slate-50/50 border-slate-100 text-slate-400' 
                          : 'bg-white border-slate-50 text-slate-400'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${
                        isCurrent 
                          ? 'bg-blue-600 text-white' 
                          : isDone 
                          ? 'bg-slate-200 text-slate-500' 
                          : 'bg-slate-50 text-slate-300'
                      }`}>
                        {idx + 1}
                      </div>
                      <span>Question {idx + 1}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Guide Info */}
            <div className="premium-card p-4.5 text-xs text-slate-500 leading-relaxed flex gap-2 bg-slate-50/40 border-slate-100">
              <Info size={14} className="text-blue-600 shrink-0 mt-0.5" />
              <span>Use precise technical terms and metrics. The scoring simulator analyzes keyword density in your explanations.</span>
            </div>
          </div>
        </div>
      ) : (
        /* Report Scorecard screen */
        <div className="space-y-6 max-w-3xl mx-auto">
          <div className="premium-card p-6 text-center space-y-6">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-100 shadow-sm">
              <Award size={28} />
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-800">Assessment Scorecard Completed</h3>
              <p className="text-xs text-slate-400 mt-1">Grade details for your mock screen in {interview.domain}</p>
            </div>

            {/* Score Ring */}
            <div className="relative flex items-center justify-center my-6">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle cx="64" cy="64" r="54" stroke="#F1F5F9" strokeWidth="8" fill="transparent" />
                <circle 
                  cx="64" cy="64" r="54" 
                  stroke="#10B981" strokeWidth="8" fill="transparent" 
                  strokeDasharray={339}
                  strokeDashoffset={339 - (339 * interview.score) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-extrabold text-slate-800">{interview.score}%</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">SCORE</span>
              </div>
            </div>

            {/* Details Panel */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-left">
              <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/30">
                <h5 className="font-bold text-slate-800 flex items-center gap-1.5">
                  <TrendingUp size={14} className="text-emerald-500" />
                  Communication Score:
                </h5>
                <p className="text-slate-500 mt-1.5 leading-relaxed">{interview.feedback?.communication}</p>
              </div>

              <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/30">
                <h5 className="font-bold text-slate-800 flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-blue-500" />
                  Confidence Level:
                </h5>
                <p className="text-slate-500 mt-1.5 leading-relaxed">{interview.feedback?.confidence}</p>
              </div>
            </div>

            {/* Bullet list of diagnostics */}
            {interview.feedback && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-left">
                {/* Strengths */}
                <div className="space-y-2">
                  <h5 className="font-bold text-emerald-600 uppercase tracking-wider text-[10px]">Identified Strengths</h5>
                  <ul className="space-y-1.5">
                    {interview.feedback.strengths.map((s, i) => (
                      <li key={i} className="flex gap-2 text-slate-500">
                        <CheckCircle2 size={13} className="text-emerald-500 shrink-0 mt-0.5" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Improvements */}
                <div className="space-y-2">
                  <h5 className="font-bold text-amber-600 uppercase tracking-wider text-[10px]">AI Suggested Improvements</h5>
                  <ul className="space-y-1.5">
                    {interview.feedback.improvements.map((s, i) => (
                      <li key={i} className="flex gap-2 text-slate-500">
                        <AlertTriangle size={13} className="text-amber-500 shrink-0 mt-0.5" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <button 
              onClick={resetInterview}
              className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl transition-all shadow-sm max-w-sm mx-auto text-xs"
            >
              <RefreshCw size={13} />
              Simulate Another Interview
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
