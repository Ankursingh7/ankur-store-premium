import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Palette, 
  Sparkles, 
  BellRing, 
  Mail, 
  ShieldCheck, 
  Sliders, 
  Check, 
  UserPlus, 
  Eye, 
  EyeOff,
  Moon,
  Sun
} from 'lucide-react';

interface SettingsProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  accentColor: 'orange' | 'purple' | 'gold';
  onChangeAccent: (accent: 'orange' | 'purple' | 'gold') => void;
}

export default function Settings({ 
  theme, 
  onToggleTheme, 
  accentColor, 
  onChangeAccent 
}: SettingsProps) {
  
  const [pushNotifs, setPushNotifs] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [telemetryAudit, setTelemetryAudit] = useState(true);
  const [apiConsoleActive, setApiConsoleActive] = useState(false);
  const [sandboxDomain, setSandboxDomain] = useState('https://api.ankur.saas/v1');

  // Accent detail properties
  const accents = [
    { key: 'purple' as const, name: 'Cyber Purple', value: '#7b2ff7', bg: 'bg-[#7b2ff7]', shadow: 'shadow-[#7b2ff7]/30' },
    { key: 'orange' as const, name: 'Orange Neon', value: '#ff8800', bg: 'bg-[#ff8800]', shadow: 'shadow-[#ff8800]/30' },
    { key: 'gold' as const, name: 'Gold Luxury', value: '#ffd700', bg: 'bg-[#ffd700]', shadow: 'shadow-[#ffd700]/30' }
  ];

  const activeColorTheme = accents.find(a => a.key === accentColor) || accents[0];

  return (
    <div id="settings-page-viewport" className="space-y-8 max-w-4xl mx-auto font-sans text-gray-800 dark:text-gray-100 pb-16">
      
      {/* Title Header */}
      <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-r from-gray-900/60 to-gray-800/40 border border-white/5 shadow-2xl backdrop-blur-xl">
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-widest text-[#ff8800] bg-[#ff8800]/10 uppercase">Aesthetic Engine</span>
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <h1 className="text-3xl font-extrabold font-montserrat tracking-tight bg-gradient-to-r from-white via-gray-100 to-gray-400 bg-clip-text text-transparent">
              System Settings Console
            </h1>
            <p className="text-xs text-gray-400 mt-2 font-medium leading-relaxed max-w-lg">
              Manage your aesthetic preferences, sound synthesis signals, notifications logs, and sandbox credentials.
            </p>
          </div>
          <Palette className="h-12 w-12 text-gray-500 shrink-0" />
        </div>
      </div>

      {/* Main Configurations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* 1. Theme and Accents Preferences Card */}
        <div className="rounded-3xl p-6 bg-[#0f0f12] border border-white/5 shadow-xl space-y-6 relative group overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#7b2ff7]/50 to-transparent" />
          
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
              <Palette className="h-4.5 w-4.5 text-purple-400" />
            </div>
            <h2 className="text-base font-bold font-montserrat text-white">Visual Customization</h2>
          </div>

          <div className="space-y-4">
            
            {/* Color Accent choice */}
            <div className="space-y-2">
              <span className="text-xs text-gray-400 font-medium">Select Reactive Accent Color</span>
              <div className="grid grid-cols-3 gap-2 pt-1">
                {accents.map((acc) => {
                  const isChosen = accentColor === acc.key;
                  return (
                    <button
                      key={acc.key}
                      onClick={() => onChangeAccent(acc.key)}
                      className={`relative flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all cursor-pointer ${
                        isChosen 
                          ? 'border-white/20 bg-white/[0.04] shadow-md' 
                          : 'border-white/5 bg-white/[0.01] hover:bg-white/[0.02]'
                      }`}
                    >
                      <span className={`h-4 w-4 rounded-full ${acc.bg} shadow-md ${acc.shadow} block`} />
                      <span className="text-[10px] font-semibold text-gray-300 font-mono tracking-tight">{acc.name}</span>
                      {isChosen && (
                        <div className="absolute top-1.5 right-1.5 h-3 w-3 bg-white/10 rounded-full flex items-center justify-center">
                          <Check className="h-2 w-2 text-[#ff8800]" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dark/Light mode switcher */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.02] border border-white/5">
              <div>
                <span className="text-xs font-bold text-white block">Ambient Interface Mode</span>
                <span className="text-[10px] text-gray-400 font-medium">Toggle between cyber-dark and clean light canvases</span>
              </div>
              <button
                onClick={onToggleTheme}
                className="h-10 w-20 rounded-full bg-slate-900 border border-white/10 p-1 flex items-center justify-between relative cursor-pointer"
              >
                <div className={`absolute h-8 w-8 rounded-full bg-gradient-to-tr from-[#7b2ff7] to-[#ff8800] flex items-center justify-center text-white shadow-md transition-all ${
                  theme === 'dark' ? 'left-11' : 'left-1'
                }`}>
                  {theme === 'dark' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
                </div>
                <Sun className="h-3.5 w-3.5 text-gray-500 ml-2.5" />
                <Moon className="h-3.5 w-3.5 text-gray-500 mr-2.5" />
              </button>
            </div>

          </div>
        </div>

        {/* 2. Notification Preferences Card */}
        <div className="rounded-3xl p-6 bg-[#0f0f12] border border-white/5 shadow-xl space-y-6 relative group overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#ff8800]/50 to-transparent" />
          
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-sky-500/10 flex items-center justify-center">
              <BellRing className="h-4.5 w-4.5 text-sky-400" />
            </div>
            <h2 className="text-base font-bold font-montserrat text-white">System Signal Rules</h2>
          </div>

          <div className="space-y-4">
            
            {/* Push Switch */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-white/[0.02] hover:bg-white/[0.03] transition-colors border border-white/5">
              <div>
                <span className="text-xs font-bold text-gray-200 block">Push Live Alerts</span>
                <span className="text-[10px] text-gray-400">Instantly trigger sound & toast popups</span>
              </div>
              <button 
                onClick={() => setPushNotifs(!pushNotifs)}
                className={`w-10 h-6 rounded-full p-1 transition-all duration-300 cursor-pointer ${
                  pushNotifs ? 'bg-[#ff8800]' : 'bg-gray-800'
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-[#0f0f0f] transition-all ${pushNotifs ? 'translate-x-4' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Weekly digest switcher */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-white/[0.02] hover:bg-white/[0.03] transition-colors border border-white/5">
              <div>
                <span className="text-xs font-bold text-gray-200 block">Weekly Digest Ledger</span>
                <span className="text-[10px] text-gray-400">Receive administrative summaries over email</span>
              </div>
              <button 
                onClick={() => setWeeklyDigest(!weeklyDigest)}
                className={`w-10 h-6 rounded-full p-1 transition-all duration-300 cursor-pointer ${
                  weeklyDigest ? 'bg-[#7b2ff7]' : 'bg-gray-800'
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-[#0f0f0f] transition-all relative ${weeklyDigest ? 'translate-x-4' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Audit log tracer */}
            <div className="flex items-center justify-between p-3 rounded-2xl bg-white/[0.02] hover:bg-white/[0.03] transition-colors border border-white/5">
              <div>
                <span className="text-xs font-bold text-gray-200 block">Audit Activity Tracer</span>
                <span className="text-[10px] text-gray-400">Automatically record logins & telemetry</span>
              </div>
              <button 
                onClick={() => setTelemetryAudit(!telemetryAudit)}
                className={`w-10 h-6 rounded-full p-1 transition-all duration-300 cursor-pointer ${
                  telemetryAudit ? 'bg-indigo-500' : 'bg-gray-800'
                }`}
              >
                <div className={`w-4 h-4 rounded-full bg-[#0f0f0f] transition-all relative ${telemetryAudit ? 'translate-x-4' : 'translate-x-0'}`} />
              </button>
            </div>

          </div>
        </div>

        {/* 3. Terminal Credentials Settings Card */}
        <div className="md:col-span-2 rounded-3xl p-6 bg-[#0f0f12] border border-white/5 shadow-xl space-y-5 relative">
          
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-orange-500/10 flex items-center justify-center">
              <Sliders className="h-4.5 w-4.5 text-orange-400" />
            </div>
            <h2 className="text-base font-bold font-montserrat text-white">Full-Stack Sandbox API Integrations</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <div className="bg-white/[0.02] border border-white/5 p-4 rounded-2xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase font-mono tracking-widest text-[#ff8800] font-bold">API CONSOLE</span>
                <button 
                  onClick={() => setApiConsoleActive(!apiConsoleActive)}
                  className={`px-2 py-0.5 rounded text-[9px] font-semibold ${apiConsoleActive ? 'bg-emerald-500/25 text-emerald-400' : 'bg-red-500/15 text-red-400'}`}
                >
                  {apiConsoleActive ? 'ACTIVE' : 'OFFLINE'}
                </button>
              </div>
              <p className="text-[10px] text-gray-400 font-medium">Bridges inventory datasets with secondary headless engines.</p>
            </div>

            <div className="md:col-span-2 bg-white/[0.02] border border-white/5 p-4 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-200 font-bold font-montserrat">Active Endpoint Gateway</span>
                <button
                  onClick={() => alert('Credentials generated! In production, this keys your secure auth tokens.')}
                  className="text-[10px] text-purple-400 hover:text-purple-300 font-semibold cursor-pointer"
                >
                  Regenerate JWT Secret
                </button>
              </div>
              <div className="relative">
                <input 
                  type="text" 
                  value={sandboxDomain}
                  onChange={(e) => setSandboxDomain(e.target.value)}
                  className="w-full bg-[#050505] border border-white/10 text-xs px-3 py-2.5 rounded-xl font-mono text-purple-300 leading-none focus:outline-none focus:border-[#7b2ff7]"
                />
              </div>
            </div>

          </div>

          <div className="pt-3 flex justify-end">
            <button
              onClick={() => alert('Configurations saved! Aesthetics updated in active telemetry storage.')}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-tr from-[#7b2ff7] to-[#ff8800] text-white shadow-lg hover:shadow-xl font-semibold text-xs text-center cursor-pointer transition-all hover:scale-[1.02]"
            >
              Commit Style Credentials
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
