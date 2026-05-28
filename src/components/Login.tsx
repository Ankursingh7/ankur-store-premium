import React, { useState } from 'react';
import { ViewType, User } from '../types';
import { Mail, Lock, Eye, EyeOff, Sparkles, LogIn, ArrowLeft, Key } from 'lucide-react';

interface LoginProps {
  onNavigate: (view: ViewType) => void;
  onLoginSuccess: (user: User) => void;
  addToast: (text: string, type: 'success' | 'error' | 'info') => void;
  usersDatabase: User[];
}

export default function Login({ onNavigate, onLoginSuccess, addToast, usersDatabase }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Quick fill handler
  const handleQuickFill = () => {
    setEmail('admin@saas.com');
    setPassword('admin123456');
    addToast('Admin credentials filled!', 'info');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      addToast('Please enter both email and password.', 'error');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to authenticate user credentials.');
      }

      // Store JWT token for subsequent API requests
      localStorage.setItem('ankur_saas_token', result.token);

      onLoginSuccess(result.user);
      addToast(`Logged in successfully! Welcome, ${result.user.name}.`, 'success');
      onNavigate('dashboard');

    } catch (err: any) {
      addToast(err.message || 'Network error connecting to full stack authentication server.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      
      {/* Decorative Blur Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[45%] h-[45%] bg-purple-200/45 dark:bg-purple-900/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[45%] h-[45%] bg-orange-200/40 dark:bg-orange-900/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Back button */}
      <div className="absolute top-6 left-6 z-10">
        <button
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm rounded-xl hover:-translate-x-0.5 transition-all cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Home public site</span>
        </button>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-5">
        <div className="flex justify-center mb-6">
          <div className="h-11 w-11 rounded-2xl bg-gradient-to-tr from-[#7b2ff7] to-[#ff8800] flex items-center justify-center text-white shadow-lg text-xl font-extrabold uppercase shrink-0">
            A
          </div>
        </div>
        <h2 className="text-center text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Sign In Session
        </h2>
        <p className="mt-2 text-center text-xs text-slate-400">
          Access your inventory tracker and analytical cohorts.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        <div className="bg-white dark:bg-slate-900 py-8 px-6 sm:px-10 border border-slate-100 dark:border-slate-800/80 rounded-3xl shadow-xl space-y-6">
          
          {/* Quick Admin fill button */}
          <button
            onClick={handleQuickFill}
            type="button"
            className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 bg-orange-50/50 dark:bg-orange-950/20 hover:bg-orange-100/60 dark:hover:bg-orange-950/30 text-[#ff8800] text-xs font-bold rounded-xl transition-all border border-orange-100 dark:border-orange-950/30 cursor-pointer"
          >
            <Key className="h-4 w-4" />
            <span>Fill Admin Credentials (Fast Access)</span>
          </button>

          <div className="relative flex items-center justify-center">
            <span className="absolute inset-x-0 h-px bg-slate-100 dark:bg-slate-800" />
            <span className="relative px-3 bg-white dark:bg-slate-900 text-[10px] font-mono uppercase tracking-widest text-slate-400">Or custom entry</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="block w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:border-[#ff8800] placeholder:text-slate-400"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider mb-2">
                Security Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-4.5 w-4.5" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-10 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:border-[#ff8800] placeholder:text-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-[#ff8800] hover:bg-[#ff8800]/90 text-white font-bold text-sm rounded-2xl shadow-md shadow-orange-100 dark:shadow-none hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
            >
              {isLoading ? (
                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn className="h-4.5 w-4.5 font-bold" />
                  <span>Authenticate Session</span>
                </>
              )}
            </button>
          </form>

          <p className="text-center text-xs text-slate-500 mt-2">
            Don't have an authentication set?{' '}
            <button
              onClick={() => onNavigate('register')}
              className="text-[#ff8800] font-bold hover:underline cursor-pointer"
            >
              Configure registration
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
