import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Send, CornerDownLeft, BrainCircuit, User } from 'lucide-react';

export const CareerAssistant: React.FC = () => {
  const { chatMessages, sendChatMessage } = useApp();
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    "Suggest React projects",
    "How to list Spring Boot on resume?",
    "What keywords are ATS parsing for?",
    "Tell me about tech interviews"
  ];

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    sendChatMessage(text);
    setInputText('');
    
    // Simulate AI typing delay
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
    }, 1000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(inputText);
  };

  // Scroll to bottom when message arrives
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping]);

  return (
    <div className="premium-card flex flex-col h-[520px] overflow-hidden animate-in fade-in duration-300">
      {/* Bot Chat Header */}
      <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3 bg-gradient-to-r from-blue-50/10 to-transparent shrink-0">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white shadow-sm shadow-blue-100">
          <BrainCircuit size={20} />
        </div>
        <div>
          <h4 className="font-bold text-sm text-slate-800">NextHire AI Career Assistant</h4>
          <p className="text-[10px] text-slate-400 font-medium">Online • Instantly simulated career intelligence</p>
        </div>
      </div>

      {/* Message Feed */}
      <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-slate-50/10">
        {chatMessages.map((msg) => {
          const isBot = msg.sender === 'assistant';
          return (
            <div key={msg.id} className={`flex ${isBot ? 'justify-start' : 'justify-end'} animate-in fade-in duration-200`}>
              <div className="flex gap-2.5 max-w-xl">
                {isBot && (
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100/50 shadow-sm text-xs font-bold font-display">
                    N
                  </div>
                )}
                <div className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                  isBot 
                    ? 'bg-white border border-slate-100 text-slate-700 rounded-tl-none shadow-sm' 
                    : 'bg-slate-900 text-white rounded-tr-none shadow-sm'
                }`}>
                  <p className="font-medium whitespace-pre-line">{msg.text}</p>
                  <p className={`text-[9px] mt-1.5 text-right ${isBot ? 'text-slate-400' : 'text-slate-300'}`}>{msg.timestamp}</p>
                </div>
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex justify-start animate-in fade-in duration-100">
            <div className="flex gap-2.5 max-w-xl">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100/50 text-xs font-bold font-display">
                N
              </div>
              <div className="p-3 bg-white border border-slate-100 rounded-2xl rounded-tl-none flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 animate-bounce"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 animate-bounce delay-75"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 animate-bounce delay-150"></span>
              </div>
            </div>
          </div>
        )}
        <div ref={chatBottomRef} />
      </div>

      {/* Prompt Suggestions footer */}
      <div className="px-5 py-3 border-t border-slate-50 bg-slate-50/20 shrink-0 flex flex-wrap gap-2">
        {quickPrompts.map((p, idx) => (
          <button 
            key={idx}
            onClick={() => handleSend(p)}
            className="px-3 py-1.5 rounded-lg border border-slate-100 bg-white hover:bg-slate-50 hover:border-slate-200 text-[10px] font-semibold text-slate-500 hover:text-slate-700 transition-all select-none shadow-sm"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input textbox */}
      <div className="p-4 border-t border-slate-100 bg-white shrink-0">
        <form onSubmit={handleFormSubmit} className="flex gap-2">
          <input 
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask me anything: resume fixes, mock assessments, roadmap metrics..." 
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-100 bg-slate-50/50 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-600 focus:outline-none text-xs font-medium text-slate-600 transition-all"
          />
          <button 
            type="submit" 
            disabled={!inputText.trim()}
            className="px-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl disabled:opacity-50 transition-all flex items-center justify-center shrink-0"
          >
            <Send size={14} />
          </button>
        </form>
      </div>
    </div>
  );
};
