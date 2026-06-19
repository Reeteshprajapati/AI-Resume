import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Lock, User as UserIcon, ArrowRight, ShieldCheck, Globe, Code, UserCheck, Sparkles } from 'lucide-react';

export const AuthModule: React.FC = () => {
  const { login, register } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [showForgot, setShowForgot] = useState(false);
  const [showOtp, setShowOtp] = useState(false);

  // Form States
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('React.js Developer');
  const [otpCode, setOtpCode] = useState('');
  const [error, setError] = useState('');

  // Password strength checker
  const getPasswordStrength = () => {
    if (!password) return { label: 'Empty', color: 'bg-slate-200', width: 'w-0' };
    if (password.length < 5) return { label: 'Weak', color: 'bg-rose-500', width: 'w-1/3' };
    if (password.length < 8) return { label: 'Medium', color: 'bg-amber-500', width: 'w-2/3' };
    return { label: 'Strong', color: 'bg-emerald-500', width: 'w-full' };
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    setError('');
    // Extract first part of email for mock name
    const mockName = email.split('@')[0];
    login(email, mockName.charAt(0).toUpperCase() + mockName.slice(1));
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError('Please fill in all fields');
      return;
    }
    setError('');
    setShowOtp(true); // Open OTP screen
  };

  const handleOtpVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode.length < 4) {
      setError('Enter a valid 4-digit code');
      return;
    }
    setError('');
    register(name, email, role);
    setShowOtp(false);
  };

  const strength = getPasswordStrength();

  return (
    <div className="min-h-screen bg-grid-pattern bg-[#F8FAFC] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-blue-400/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-purple-400/5 blur-[120px] pointer-events-none" />

      {/* Brand Header */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center z-10">
        {/*<div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white border border-slate-100 shadow-sm mb-5">
          <Sparkles size={14} className="text-blue-600 animate-pulse" />
          <span className="text-xs font-bold text-slate-700 tracking-wide">Next-Gen Career Growth</span>
        </div>*/}
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight font-display">
          Next<span className="text-blue-600">Hire</span> AI
        </h2>
        <p className="mt-2 text-sm text-slate-500 font-medium">
          Premium AI-Powered Career Ecosystem
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10 px-4 sm:px-0">
        <div className="bg-white border border-slate-100/80 rounded-2xl shadow-luxury p-8 sm:p-10 relative overflow-hidden">

          {/* Active Error Notice */}
          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-100 text-rose-600 text-xs font-medium animate-in fade-in slide-in-from-top-2 duration-200">
              {error}
            </div>
          )}

          {/* Core Login/Register Form */}
          {!showForgot && !showOtp && (
            <>
              {/* Tab Selector */}
              <div className="flex bg-slate-50 border border-slate-100 p-1 rounded-xl mb-6">
                <button
                  onClick={() => { setIsLogin(true); setError(''); }}
                  className={`w-1/2 py-2 rounded-lg text-xs font-bold transition-all ${isLogin ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => { setIsLogin(false); setError(''); }}
                  className={`w-1/2 py-2 rounded-lg text-xs font-bold transition-all ${!isLogin ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  Create Account
                </button>
              </div>

              {isLogin ? (
                /* LOGIN FORM */
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wider">Email Address</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-3.5 text-slate-400" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full pl-9.5 pr-4 py-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-600 focus:outline-none text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Password</label>
                      <button
                        type="button"
                        onClick={() => setShowForgot(true)}
                        className="text-xs font-semibold text-blue-600 hover:underline"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3 top-3.5 text-slate-400" />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-9.5 pr-4 py-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-600 focus:outline-none text-sm transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 rounded-xl shadow-md shadow-blue-100 btn-premium mt-6 text-sm"
                  >
                    Sign In to Portal
                    <ArrowRight size={15} />
                  </button>
                </form>
              ) : (
                /* REGISTER FORM */
                <form onSubmit={handleRegisterSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wider">Full Name</label>
                    <div className="relative">
                      <UserIcon size={16} className="absolute left-3 top-3.5 text-slate-400" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full pl-9.5 pr-4 py-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-600 focus:outline-none text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wider">Email Address</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-3.5 text-slate-400" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jane@example.com"
                        className="w-full pl-9.5 pr-4 py-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-600 focus:outline-none text-sm transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wider">Target Career Path</label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full px-3 py-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-600 focus:outline-none text-sm transition-all"
                    >
                      <option value="React.js Developer">React.js Developer</option>
                      <option value="Spring Boot Backend Engineer">Spring Boot Backend Engineer</option>
                      <option value="Human Resources Specialist">Human Resources Specialist</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wider">Password</label>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3 top-3.5 text-slate-400" />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Min 8 characters"
                        className="w-full pl-9.5 pr-4 py-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-600 focus:outline-none text-sm transition-all"
                      />
                    </div>
                    {/* Password Strength Indicator */}
                    <div className="mt-2.5">
                      <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 mb-1">
                        <span>STRENGTH:</span>
                        <span className={`uppercase font-extrabold ${strength.label === 'Strong' ? 'text-emerald-500' : strength.label === 'Medium' ? 'text-amber-500' : 'text-rose-500'
                          }`}>{strength.label}</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full ${strength.color} ${strength.width} transition-all duration-300`} />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 rounded-xl shadow-md shadow-purple-100 btn-premium mt-6 text-sm"
                  >
                    Initiate Setup
                    <ArrowRight size={15} />
                  </button>
                </form>
              )}

              {/* Social Logins Divider */}
              <div className="mt-6">
                <div className="relative flex justify-center text-xs mb-4">
                  <span className="bg-white px-3 text-slate-400 font-semibold relative z-10">Or continue with</span>
                  <div className="absolute left-0 right-0 top-2 h-px bg-slate-100" />
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    onClick={() => login('google@nexthire.ai', 'Google User')}
                    className="flex justify-center items-center py-2.5 border border-slate-100 rounded-xl hover:bg-slate-50 text-slate-500 hover:text-slate-700 transition-colors"
                  >
                    <Globe size={18} />
                  </button>
                  <button
                    onClick={() => login('github@nexthire.ai', 'Github Developer')}
                    className="flex justify-center items-center py-2.5 border border-slate-100 rounded-xl hover:bg-slate-50 text-slate-500 hover:text-slate-700 transition-colors"
                  >
                    <Code size={18} />
                  </button>
                  <button
                    onClick={() => login('linkedin@nexthire.ai', 'LinkedIn Professional')}
                    className="flex justify-center items-center py-2.5 border border-slate-100 rounded-xl hover:bg-slate-50 text-slate-500 hover:text-slate-700 transition-colors"
                  >
                    <UserCheck size={18} />
                  </button>
                </div>
              </div>
            </>
          )}

          {/* FORGOT PASSWORD SCREEN */}
          {showForgot && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
              <h3 className="text-lg font-bold text-slate-800 mb-2">Reset Password</h3>
              <p className="text-xs text-slate-400 mb-5 leading-relaxed">
                Enter your email address and we'll simulate sending you a link to reset your password.
              </p>
              <form onSubmit={(e) => { e.preventDefault(); setError(''); alert('Simulated reset email sent!'); setShowForgot(false); }} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full px-3 py-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-600 focus:outline-none text-sm transition-all"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowForgot(false)}
                    className="w-1/2 py-3 rounded-xl border border-slate-100 text-slate-500 text-xs font-bold hover:bg-slate-50 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 py-3 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors"
                  >
                    Send Link
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* OTP SIMULATION SCREEN */}
          {showOtp && (
            <div className="animate-in fade-in zoom-in-95 duration-200">
              <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-4 mx-auto">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-800 text-center mb-1">Verify Security Code</h3>
              <p className="text-xs text-slate-400 text-center mb-6 leading-relaxed">
                We sent a simulated 4-digit code to <span className="font-semibold text-slate-700">{email}</span>. Use <span className="font-bold text-blue-600">1234</span> for testing.
              </p>
              <form onSubmit={handleOtpVerify} className="space-y-4">
                <div>
                  <input
                    type="text"
                    maxLength={4}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                    placeholder="0 0 0 0"
                    className="w-full text-center tracking-[1.5rem] font-bold text-2xl py-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-600 focus:outline-none transition-all"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowOtp(false)}
                    className="w-1/2 py-3 rounded-xl border border-slate-100 text-slate-500 text-xs font-bold hover:bg-slate-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="w-1/2 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold hover:shadow-lg transition-all"
                  >
                    Confirm Code
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
