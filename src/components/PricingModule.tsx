import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Check, ShieldCheck, Sparkles, CreditCard, Lock, Calendar, Star, X } from 'lucide-react';

export const PricingModule: React.FC = () => {
  const { user, togglePremium } = useApp();
  const [isYearly, setIsYearly] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const freeFeatures = [
    "3 Simulated Resume Parser Scans",
    "Basic ATS Match Score Card",
    "General Monthly Career Learning Trees",
    "Standard Community Support channels"
  ];

  const premiumFeatures = [
    "Unlimited AI Resume scans and parsing reports",
    "Detailed ATS missing keyword diagnostic grids",
    "Comprehensive domain mock interviews (React, Spring, HR)",
    "Interactive AI Coach evaluations & speech simulations",
    "ChatGPT-like AI Career Assistant chatbot active",
    "Tailored month-by-month roadmaps with checking logs",
    "Unlimited PDF/DOCX resume file analysis reports",
    "Priority 24/7 technical advisory support channels"
  ];

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      togglePremium(true);
      setProcessing(false);
      setShowCheckout(false);
      alert('Simulated Premium Subscription payment processed successfully! Pro features unlocked.');
    }, 1500);
  };

  const handleCancelPremium = () => {
    if (window.confirm("Simulate canceling Premium subscription?")) {
      togglePremium(false);
      alert("Subscription downgraded to Free Plan.");
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Intro header */}
      <div className="text-center space-y-2 max-w-xl mx-auto py-4">
        <h3 className="text-2xl font-bold text-slate-800 font-display">Simple, Value-Driven Premium Options</h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          Unlock the complete simulation toolkit. Accelerate job interviews, fix parser gaps, and leverage artificial intelligence.
        </p>

        {/* Monthly vs Yearly Toggle */}
        <div className="inline-flex bg-slate-50 border border-slate-100 p-1.5 rounded-2xl mx-auto mt-4 items-center">
          <button 
            onClick={() => setIsYearly(false)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${!isYearly ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
          >
            Monthly Billing
          </button>
          <button 
            onClick={() => setIsYearly(true)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${isYearly ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
          >
            Yearly Billing
            <span className="ml-1.5 px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-600 font-bold uppercase tracking-wider text-[9px] border border-emerald-200">SAVE 20%</span>
          </button>
        </div>
      </div>

      {/* Grid Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {/* Free Plan */}
        <div className="premium-card p-6 flex flex-col justify-between h-[520px]">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">BASIC ACCESS</span>
              <h4 className="font-bold text-lg text-slate-800">Free Tier Plan</h4>
              <p className="text-xs text-slate-400">Baseline career diagnostic indicators.</p>
            </div>

            <div className="py-2">
              <span className="text-4xl font-extrabold text-slate-800">$0</span>
              <span className="text-xs text-slate-400 font-medium"> / forever</span>
            </div>

            <div className="border-t border-slate-50 pt-4 space-y-2.5 text-xs text-slate-500">
              {freeFeatures.map((f, i) => (
                <div key={i} className="flex gap-2.5">
                  <Check size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>

          <button 
            disabled 
            className="w-full py-3 border border-slate-100 rounded-xl text-slate-400 text-xs font-bold mt-6 bg-slate-50 cursor-not-allowed text-center"
          >
            Active Free Plan
          </button>
        </div>

        {/* Premium Plan */}
        <div className="premium-card p-6 border-2 border-blue-600 flex flex-col justify-between h-[520px] relative overflow-hidden bg-gradient-to-b from-white via-white to-blue-50/5">
          <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-amber-50 text-amber-600 border border-amber-200 font-bold uppercase text-[9px] tracking-wider flex items-center gap-1">
            <Star size={9} className="fill-current" />
            RECOMMENDED
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">UNRESTRICTED ACCESS</span>
              <h4 className="font-bold text-lg text-slate-800 flex items-center gap-1.5">
                NextHire Pro Ecosytem
              </h4>
              <p className="text-xs text-slate-400">Complete AI engines, matching indexes, and custom templates.</p>
            </div>

            <div className="py-2 flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-slate-800">
                {isYearly ? '$19' : '$24'}
              </span>
              <span className="text-xs text-slate-400 font-medium"> / month</span>
              {isYearly && <span className="text-[10px] text-slate-400 line-through ml-2 font-medium">$288/yr</span>}
            </div>

            <div className="border-t border-slate-50 pt-4 space-y-2.5 text-xs text-slate-500 overflow-y-auto max-h-[220px] pr-1.5 scrollbar-thin">
              {premiumFeatures.map((f, i) => (
                <div key={i} className="flex gap-2.5">
                  <Check size={14} className="text-blue-600 shrink-0 mt-0.5" />
                  <span className="font-medium text-slate-600">{f}</span>
                </div>
              ))}
            </div>
          </div>

          {user?.isPremium ? (
            <button 
              onClick={handleCancelPremium}
              className="w-full py-3 bg-slate-100 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 border border-transparent rounded-xl text-slate-700 text-xs font-bold mt-6 text-center transition-all"
            >
              Downgrade Subscription
            </button>
          ) : (
            <button 
              onClick={() => setShowCheckout(true)}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold text-xs rounded-xl mt-6 shadow-md shadow-blue-100 btn-premium text-center transition-all"
            >
              Upgrade to Premium
            </button>
          )}
        </div>
      </div>

      {/* CHECKOUT POPUP DIALOG */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white border border-slate-100 rounded-2xl shadow-premium p-6 w-full max-w-md space-y-5 animate-in zoom-in-95 duration-200 relative">
            
            {/* Close button */}
            <button 
              onClick={() => setShowCheckout(false)}
              className="absolute top-4 right-4 p-1 rounded-lg border border-slate-100 hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X size={15} />
            </button>

            {/* Header info */}
            <div className="space-y-1">
              <h4 className="font-bold text-base text-slate-800 flex items-center gap-1.5">
                <CreditCard size={18} className="text-blue-600" />
                Simulate Secure Checkout
              </h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Confirm payment to unlock NextHire Pro immediately. Enter dummy digits below.
              </p>
            </div>

            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-wide">Credit Card Number</label>
                <div className="relative">
                  <CreditCard size={16} className="absolute left-3 top-3 text-slate-400" />
                  <input 
                    type="text" 
                    required 
                    maxLength={19}
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim())}
                    placeholder="4000 1234 5678 9010" 
                    className="w-full pl-9.5 pr-4 py-2.5 rounded-xl border border-slate-100 bg-slate-50 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-600 transition-all font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-wide">Expiration Date</label>
                  <div className="relative">
                    <Calendar size={16} className="absolute left-3 top-3 text-slate-400" />
                    <input 
                      type="text" 
                      required 
                      maxLength={5}
                      value={expiry}
                      onChange={(e) => {
                        let val = e.target.value.replace(/\D/g, '');
                        if (val.length > 2) val = val.substring(0, 2) + '/' + val.substring(2);
                        setExpiry(val);
                      }}
                      placeholder="MM/YY" 
                      className="w-full pl-9.5 pr-4 py-2.5 rounded-xl border border-slate-100 bg-slate-50 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-600 transition-all font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-wide">Security Code (CVV)</label>
                  <div className="relative">
                    <Lock size={16} className="absolute left-3 top-3 text-slate-400" />
                    <input 
                      type="password" 
                      required 
                      maxLength={3}
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                      placeholder="•••" 
                      className="w-full pl-9.5 pr-4 py-2.5 rounded-xl border border-slate-100 bg-slate-50 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-600 transition-all font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* simulated payment info disclaimer */}
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-100 text-[10px] text-blue-600 leading-relaxed font-semibold flex gap-2">
                <ShieldCheck size={14} className="shrink-0 mt-0.5" />
                <span>Simulated Sandbox Environment: No real charges occur. Enter any valid length credit cards.</span>
              </div>

              <div className="flex gap-3 mt-6">
                <button 
                  type="button" 
                  onClick={() => setShowCheckout(false)}
                  className="w-1/2 py-2.5 border border-slate-100 rounded-xl text-slate-500 text-xs font-bold hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={processing}
                  className="w-1/2 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-xs font-bold rounded-xl hover:shadow-lg disabled:opacity-50 transition-all"
                >
                  {processing ? 'Processing payment...' : 'Confirm Sandbox Pay'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
