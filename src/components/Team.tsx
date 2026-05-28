import { useState } from 'react';
import { ShieldCheck, Mail, Circle, BadgeCheck, SlidersHorizontal, Activity, Cpu } from 'lucide-react';
import { User } from '../types';

interface Member {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Member';
  avatar: string;
  status: 'Online' | 'Idle' | 'Offline';
  activity: string;
}

export default function Team() {
  const [roleFilter, setRoleFilter] = useState<'All' | 'Admin' | 'Member'>('All');

  const teamMembers: Member[] = [
    {
      id: 'mem-1',
      name: 'Ankur Singh',
      email: 'admin@saas.com',
      role: 'Admin',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      status: 'Online',
      activity: 'Adjusting spectrum telemetry charts'
    },
    {
      id: 'mem-2',
      name: 'Elena Rostova',
      email: 'elena@saas.com',
      role: 'Admin',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      status: 'Online',
      activity: 'Reviewing database write logs'
    },
    {
      id: 'mem-3',
      name: 'Marcus Vance',
      email: 'marcus.v@saas.com',
      role: 'Member',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
      status: 'Idle',
      activity: 'Viewing product catalog CRUD'
    },
    {
      id: 'mem-4',
      name: 'Sarah Jenkins',
      email: 'sarah.j@saas.com',
      role: 'Member',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      status: 'Offline',
      activity: 'Last active 3 hours ago'
    }
  ];

  const filteredMembers = teamMembers.filter(m => {
    if (roleFilter === 'All') return true;
    return m.role === roleFilter;
  });

  const getStatusColor = (status: 'Online' | 'Idle' | 'Offline') => {
    switch (status) {
      case 'Online': return 'bg-emerald-500';
      case 'Idle': return 'bg-amber-400';
      case 'Offline': return 'bg-slate-350';
    }
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Team Collaborators</h2>
          <p className="text-xs text-slate-400 mt-0.5">Manage session roles, monitor active telemetry workspaces, and inspect active nodes.</p>
        </div>

        {/* Filters Switch */}
        <div className="inline-flex items-center gap-2 p-1 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl max-w-sm w-full sm:w-auto">
          <button
            onClick={() => setRoleFilter('All')}
            className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer
              ${roleFilter === 'All' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}
            `}
          >
            All Roles
          </button>
          <button
            onClick={() => setRoleFilter('Admin')}
            className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer
              ${roleFilter === 'Admin' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}
            `}
          >
            Admins
          </button>
          <button
            onClick={() => setRoleFilter('Member')}
            className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer
              ${roleFilter === 'Member' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'}
            `}
          >
            Members
          </button>
        </div>
      </div>

      {/* Stats summary banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2.5xl shadow-xs flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wide">Workspace Activity</span>
            <p className="text-xs font-bold text-slate-800 dark:text-slate-300 mt-1">2 Administrators are actively adjusting tables</p>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2.5xl shadow-xs flex items-center gap-4">
          <div className="h-10 w-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Cpu className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wide">Sandbox Node Health</span>
            <p className="text-xs font-bold text-slate-800 dark:text-slate-300 mt-1">99.98% Healthy connection speed runs</p>
          </div>
        </div>
      </div>

      {/* Grid listing */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {filteredMembers.map((member) => (
          <div 
            key={member.id}
            className="p-5 bg-white dark:bg-slate-900 border border-slate-105 dark:border-slate-800/80 rounded-3xl hover:shadow-md transition-all flex items-start justify-between gap-4"
          >
            <div className="flex items-start gap-4 min-w-0">
              {/* Avatar block with Online badge indicator */}
              <div className="relative shrink-0">
                <img 
                  src={member.avatar} 
                  alt={member.name} 
                  className="h-12 w-12 rounded-2xl object-cover ring-2 ring-slate-100 dark:ring-slate-800" 
                />
                <span className={`absolute -bottom-1 -right-1 flex h-3.5 w-3.5 rounded-full border-2 border-white dark:border-slate-900 shadow-sm ${getStatusColor(member.status)}`} />
              </div>

              {/* Bio Details */}
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-white truncate">{member.name}</span>
                  <span className={`px-1.5 py-0.5 text-[9.5px] font-bold rounded uppercase tracking-wider font-sans shrink-0
                    ${member.role === 'Admin' 
                      ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/20 dark:text-indigo-400' 
                      : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                    }
                  `}>
                    {member.role === 'Admin' ? 'Master Controls' : 'Read Member'}
                  </span>
                </div>
                
                <span className="text-[11px] text-slate-400 flex items-center gap-1 mt-1 truncate">
                  <Mail className="h-3 w-3 inline text-slate-350 shrink-0" />
                  <span>{member.email}</span>
                </span>

                <div className="mt-3.5 pt-2.5 border-t border-slate-50 dark:border-slate-800/30">
                  <span className="text-[10px] font-mono font-bold text-slate-400 block tracking-wide uppercase leading-none">ACTIVE TELEMETRY UPDATE</span>
                  <p className="text-xs text-slate-500 mt-1 font-medium italic truncate">"{member.activity}"</p>
                </div>
              </div>
            </div>

            {/* Quick check icon */}
            <BadgeCheck className="h-5 w-5 text-indigo-500 shrink-0 fill-indigo-50 dark:fill-none" />
          </div>
        ))}
      </div>

    </div>
  );
}
