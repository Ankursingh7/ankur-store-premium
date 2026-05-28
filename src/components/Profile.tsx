import React, { useState, useEffect } from 'react';
import { UserCircle, Save, Check, ShieldCheck, Mail, Key, User, BookOpen } from 'lucide-react';
import { User as UserType } from '../types';

interface ProfileProps {
  currentUser: UserType | null;
  onUpdateProfile: (updatedUser: UserType) => void;
  addToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export default function Profile({ currentUser, onUpdateProfile, addToast }: ProfileProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bio, setBio] = useState('');
  const [avatar, setAvatar] = useState('');
  const [role, setRole] = useState<'Admin' | 'Member'>('Member');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Pre-load data from props
  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name);
      setEmail(currentUser.email);
      setBio(currentUser.bio || '');
      setAvatar(currentUser.avatar);
      setRole(currentUser.role);
    }
  }, [currentUser]);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email) {
      addToast('Profile name and email are strictly required.', 'error');
      return;
    }

    if (!currentUser) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);

      const modified: UserType = {
        ...currentUser,
        name,
        email,
        bio,
        avatar,
        role
      };

      onUpdateProfile(modified);
      addToast('Profile configuration updated successfully!', 'success');
    }, 700);

  };

  const avatarsList = [
    { key: 'woman-1', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
    { key: 'man-1', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
    { key: 'woman-2', url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80' },
    { key: 'man-2', url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80' }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 font-sans">
      
      {/* Upper header title */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Profile Configurations</h2>
        <p className="text-xs text-slate-400 mt-0.5">Customize your administrative metadata, choose badges, and update credentials.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Card: Session Avatar HUD view */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-6 rounded-3xl shadow-sm text-center space-y-4">
          <div className="relative inline-block">
            <img 
              src={avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'} 
              alt="Profile HUD avatar" 
              className="h-28 w-28 rounded-2xl mx-auto object-cover ring-4 ring-indigo-50 dark:ring-indigo-950 shadow-md" 
            />
            <span className="absolute -bottom-2 -right-2 flex h-6 w-6 rounded-xl bg-indigo-650 text-white items-center justify-center border-2 border-white dark:border-slate-900 shadow">
              <ShieldCheck className="h-3.5 w-3.5" />
            </span>
          </div>

          <div>
            <h3 className="font-extrabold text-bases text-slate-900 dark:text-white leading-tight">{currentUser?.name}</h3>
            <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest leading-none block mt-1.5">{currentUser?.role} Member</span>
            <span className="text-[9px] text-slate-400 mt-1 block">Registered: {currentUser?.createdAt.substring(0, 10)}</span>
          </div>

          <hr className="border-slate-100 dark:border-slate-800/60 bg-transparent" />

          {/* Quick statement */}
          <p className="text-xs text-slate-500 bg-slate-50 dark:bg-slate-950 p-3.5 rounded-2xl border border-slate-100/60 dark:border-slate-800/40 text-left leading-relaxed">
            {bio || "Write some quick detail or architectural statement to populate the admin panel sidebar."}
          </p>
        </div>

        {/* Right Card: Custom edit profile form */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-6 sm:p-8 rounded-3xl shadow-sm">
          <form onSubmit={handleUpdate} className="space-y-4">
            
            {/* Choose preset avatar */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider mb-2">
                Choose HUD Avatar Preset
              </label>
              <div className="flex gap-3">
                {avatarsList.map((av) => (
                  <button
                    key={av.key}
                    type="button"
                    onClick={() => setAvatar(av.url)}
                    className={`relative h-12 w-12 rounded-xl overflow-hidden border-2 transition-all cursor-pointer group shrink-0
                      ${avatar === av.url ? 'border-indigo-600 ring-2 ring-indigo-500/15' : 'border-transparent opacity-75 hover:opacity-100'}
                    `}
                  >
                    <img src={av.url} alt="preset avatar choice" className="h-full w-full object-cover" />
                    {avatar === av.url && (
                      <div className="absolute inset-0 bg-indigo-600/30 flex items-center justify-center text-white">
                        <Check className="h-4.5 w-4.5 font-bold" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <hr className="border-slate-100 dark:border-slate-805/40 bg-transparent" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Profile Username */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider mb-2">
                  Full Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="h-4.5 w-4.5" />
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ankur Singh"
                    className="block w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Profile Email Address */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="block w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 placeholder:text-slate-400"
                  />
                </div>
              </div>
            </div>

            {/* Role designation (Admin vs Member choice) */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider mb-2">
                Administrative Permissions Privilege
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('Member')}
                  className={`py-2 px-3 border rounded-xl text-left transition-all flex items-center justify-between cursor-pointer
                    ${role === 'Member'
                      ? 'border-indigo-550 bg-indigo-50/20 dark:bg-indigo-950/20 text-indigo-650 dark:text-indigo-400 font-bold'
                      : 'border-slate-150 dark:border-slate-850 text-slate-600 dark:text-slate-450 hover:bg-slate-50'
                    }
                  `}
                >
                  <span className="text-xs">Member Role</span>
                  {role === 'Member' && <Check className="h-3.5 w-3.5 text-indigo-550" />}
                </button>

                <button
                  type="button"
                  onClick={() => setRole('Admin')}
                  className={`py-2 px-3 border rounded-xl text-left transition-all flex items-center justify-between cursor-pointer
                    ${role === 'Admin'
                      ? 'border-indigo-550 bg-indigo-50/20 dark:bg-indigo-950/20 text-indigo-650 dark:text-indigo-400 font-bold'
                      : 'border-slate-150 dark:border-slate-850 text-slate-600 dark:text-slate-450 hover:bg-slate-50'
                    }
                  `}
                >
                  <span className="text-xs flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-indigo-600" />
                    <span>Admin Controls</span>
                  </span>
                  {role === 'Admin' && <Check className="h-3.5 w-3.5 text-indigo-550" />}
                </button>
              </div>
            </div>

            {/* Profile Statement bio text */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-350 uppercase tracking-wider mb-2">
                Architect Statement (Bio)
              </label>
              <div className="relative">
                <div className="absolute top-3 left-3.5 text-slate-400 pointer-events-none">
                  <BookOpen className="h-4.5 w-4.5" />
                </div>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell us about your custom system releases or design style..."
                  className="block w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 placeholder:text-slate-400 leading-relaxed"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 bg-transparent flex justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer transition-all disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Save Profile Settings</span>
                  </>
                )}
              </button>
            </div>

          </form>
        </div>
      </div>

    </div>
  );
}
