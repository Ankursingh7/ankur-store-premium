import React, { useState } from 'react';
import { ViewType, User } from '../types';
import { Mail, Lock, User as UserIcon, Eye, EyeOff, Check, X, ArrowLeft, Shield } from 'lucide-react';

interface RegisterProps {
  onNavigate: (view: ViewType) => void;
  onRegisterSuccess: (newUser: User) => void;
  addToast: (text: string, type: 'success' | 'error' | 'info') => void;
  usersDatabase: User[];
}

export default function Register({ onNavigate, onRegisterSuccess, addToast, usersDatabase }: RegisterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<'Admin' | 'Member'>('Member');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Password criteria matches
  const hasMinLen = password.length >= 8;
  const hasNumber = /\d/.test(password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      addToast('Please fill in all registration fields.', 'error');
      return;
    }

    if (password !== confirmPassword) {
      addToast('Passwords do not match. Please verify passwords.', 'error');
      return;
    }

    // Password validation checks
    if (!hasMinLen || !hasNumber) {
      addToast('Password must contain at least 8 characters and 1 digit key.', 'error');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          password,
          role,
          gender: 'male' // Default or dynamic
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to complete user registration.');
      }

      // Store JWT token for subsequent API requests
      localStorage.setItem('ankur_saas_token', result.token);

      onRegisterSuccess(result.user);
      addToast(`Account created successfully! Signed in as ${result.user.name}.`, 'success');
      onNavigate('dashboard');

    } catch (err: any) {
      addToast(err.message || 'Error occurred while creating your account.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      
      {/* Decorative Blur Orbs */}
      <div className="absolute top-[-10%] left-[-15%] w-[45%] h-[45%] bg-purple-200/40 dark:bg-purple-900/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-15%] w-[45%] h-[45%] bg-orange-200/45 dark:bg-orange-900/10 rounded-full blur-[110px] pointer-events-none" />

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
          <div className="h-11 w-11 rounded-2xl bg-gradient-to-tr from-[#7b2ff7] to-[#ff8800] flex items-center justify-center text-white shadow-lg text-xl font-extrabold shrink-0">
            A
          </div>
        </div>
        <h2 className="text-center text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Create Administrative Wallet
        </h2>
        <p className="mt-2 text-center text-xs text-slate-400">
          Register new sessions and test localized authorizations.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        <div className="bg-white dark:bg-slate-900 py-8 px-6 sm:px-10 border border-slate-100 dark:border-slate-800/80 rounded-3xl shadow-xl space-y-6">
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div>
              <label htmlFor="name" className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider mb-1.5">
                Full Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <UserIcon className="h-4.5 w-4.5" />
                </div>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ankur Singh"
                  className="block w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:border-[#ff8800] placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label htmlFor="email" className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="test@saas.com"
                  className="block w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:border-[#ff8800] placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Role Guard */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider mb-2">
                Administrative Permissions Tier
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('Member')}
                  className={`py-2 px-3 border rounded-xl text-left transition-all flex items-center justify-between cursor-pointer
                    ${role === 'Member'
                      ? 'border-[#ff8800] bg-orange-50/20 dark:bg-orange-950/20 text-[#ff8800] font-bold'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
                    }
                  `}
                >
                  <span className="text-xs">Member Role</span>
                  {role === 'Member' && <Check className="h-3.5 w-3.5 text-[#ff8800]" />}
                </button>

                <button
                  type="button"
                  onClick={() => setRole('Admin')}
                  className={`py-2 px-3 border rounded-xl text-left transition-all flex items-center justify-between cursor-pointer
                    ${role === 'Admin'
                      ? 'border-[#ff8800] bg-orange-50/20 dark:bg-orange-950/20 text-[#ff8800] font-bold'
                      : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
                    }
                  `}
                >
                  <span className="text-xs flex items-center gap-1">
                    <Shield className="h-3 w-3 text-[#ff8800] shrink-0" />
                    <span>Admin Controls</span>
                  </span>
                  {role === 'Admin' && <Check className="h-3.5 w-3.5 text-[#ff8800]" />}
                </button>
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider mb-1.5">
                Security Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-4.5 w-4.5" />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-10 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:border-[#ff8800] placeholder:text-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                </button>
              </div>

              {/* Password criteria HUD */}
              {password.length > 0 && (
                <div className="mt-2.5 p-2 bg-slate-50 dark:bg-slate-900/50 rounded-lg space-y-1 border border-slate-100 dark:border-slate-850">
                  <div className="flex items-center gap-2 text-[10.5px]">
                    {hasMinLen ? <Check className="h-3 w-3 text-emerald-500" /> : <X className="h-3 w-3 text-slate-400" />}
                    <span className={hasMinLen ? 'text-emerald-600 font-semibold' : 'text-slate-500'}>Minimum 6 characters</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10.5px]">
                    {hasNumber ? <Check className="h-3 w-3 text-emerald-500" /> : <X className="h-3 w-3 text-slate-400" />}
                    <span className={hasNumber ? 'text-emerald-600 font-semibold' : 'text-slate-500'}>At least 1 numerical digit key</span>
                  </div>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider mb-1.5">
                Confirm Password Match
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-4.5 w-4.5" />
                </div>
                <input
                  id="confirmPassword"
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:border-[#ff8800] placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#ff8800] hover:bg-[#ff8800]/90 text-white font-bold text-sm rounded-2xl shadow-md transition-all disabled:opacity-50 cursor-pointer mt-3"
            >
              {isLoading ? (
                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <span>Register Sessions</span>
              )}
            </button>
          </form>

          <p className="text-center text-xs text-slate-500 mt-2">
            Already have an active credential?{' '}
            <button
              onClick={() => onNavigate('login')}
              className="text-[#ff8800] font-bold hover:underline cursor-pointer"
            >
              Configure sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
