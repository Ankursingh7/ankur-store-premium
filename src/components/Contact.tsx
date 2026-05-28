import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Send, 
  Mail, 
  MapPin, 
  Phone, 
  Terminal, 
  Globe, 
  Cpu,
  CheckCircle,
  MessageSquare
} from 'lucide-react';

export default function Contact() {
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSubmitting(true);
    
    // Simulate telemetry feedback loops
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedSuccess(true);
      setName('');
      setEmail('');
      setMessage('');
      setTimeout(() => setSubmittedSuccess(false), 5000);
    }, 1200);
  };

  return (
    <div id="contact-viewport" className="space-y-8 font-sans text-gray-800 dark:text-gray-100 pb-16">
      
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-r from-gray-900 to-gray-950 border border-white/5 shadow-xl">
        <div className="absolute top-0 right-10 w-32 h-32 bg-[#ff8800]/5 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-1">
            <Globe className="h-4 w-4 text-[#ff8800]" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#ff8800]">Contact Gateway</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold font-montserrat tracking-tight text-white animate-fade-in">
            Link with Ankur Store
          </h1>
          <p className="text-xs text-gray-400 mt-1 max-w-lg leading-relaxed">
            Transmit telemetry problems, API custom solutions requests, or sales quotes for custom microservice arrangements.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left hand: Floating interactive form */}
        <div className="rounded-3xl p-6 bg-[#0f0f12] border border-white/5 shadow-xl space-y-6 relative">
          
          <div className="flex items-center gap-2">
            <Terminal className="h-4.5 w-4.5 text-[#ff8800]" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-white font-montserrat">Secure Transmission Terminal</h2>
          </div>

          {submittedSuccess ? (
            <div className="p-8 text-center bg-emerald-500/10 border border-emerald-500/20 rounded-2xl space-y-3 animate-scale-up">
              <CheckCircle className="h-10 w-10 text-emerald-400 mx-auto animate-bounce" />
              <h3 className="text-sm font-bold text-white">Signal Transmitted Successfully</h3>
              <p className="text-[11px] text-gray-400 max-w-xs mx-auto">
                Ankur Store administrators have buffered your signal in queue registers. Anticipate feedback under 60 minutes.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <span className="text-[10px] text-gray-400 font-semibold block">Full Identity</span>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Karan Singh"
                  required
                  className="w-full bg-[#050505] border border-white/10 text-xs px-3.5 py-2.5 rounded-xl text-white focus:border-[#7b2ff7] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] text-gray-400 font-semibold block">Receiver Terminal Email</span>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  required
                  className="w-full bg-[#050505] border border-white/10 text-xs px-3.5 py-2.5 rounded-xl text-white focus:border-[#7b2ff7] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] text-gray-400 font-semibold block">Inquiry signal payload</span>
                <textarea 
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Transmitting telemetry bugs, API requests, custom server scale requirements..."
                  required
                  className="w-full bg-[#050505] border border-white/10 text-xs p-3.5 rounded-xl text-white focus:border-[#7b2ff7] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#7b2ff7] to-[#ff8800] text-white font-bold text-xs shadow-lg transition-transform hover:scale-102 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40"
              >
                {isSubmitting ? 'Transmitting Waveforms...' : 'Dispatch Telemetry Inquiry'}
                <Send className="h-3.5 w-3.5 ml-1" />
              </button>
            </form>
          )}

          {/* Quick contact tags */}
          <div className="pt-2 border-t border-white/5 grid grid-cols-3 gap-2 text-center">
            <div className="space-y-1 p-2 rounded-xl bg-white/[0.01]">
              <Mail className="h-4 w-4 mx-auto text-sky-400" />
              <span className="text-[9px] text-gray-400 font-semibold block">Email Secure</span>
              <span className="text-[8.5px] text-gray-500 block truncate">support@ankur.com</span>
            </div>
            <div className="space-y-1 p-2 rounded-xl bg-white/[0.01]">
              <Phone className="h-4 w-4 mx-auto text-purple-400" />
              <span className="text-[9px] text-gray-400 font-semibold block">Support Voice</span>
              <span className="text-[8.5px] text-gray-500 block">+91 80 435 2201</span>
            </div>
            <div className="space-y-1 p-2 rounded-xl bg-white/[0.01]">
              <MapPin className="h-4 w-4 mx-auto text-amber-400" />
              <span className="text-[9px] text-gray-400 font-semibold block">HQ Bangalore</span>
              <span className="text-[8.5px] text-gray-500 block truncate">Indiranagar Edge Lab</span>
            </div>
          </div>

        </div>

        {/* Right hand: Cyber glowing animated map vector representation */}
        <div className="rounded-3xl p-6 bg-[#0f0f12] border border-white/5 shadow-xl flex flex-col justify-between space-y-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff8800]/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-1">
            <span className="text-[10px] text-gray-500 uppercase font-mono font-bold block">Live Node telemetry grid</span>
            <span className="text-xs font-bold text-white block">Active Ground Servers & HQ Map</span>
          </div>

          {/* Vector custom styling representation of World Map */}
          <div className="relative border border-white/5 rounded-2xl p-4 bg-black/45 flex items-center justify-center h-52 sm:h-64 overflow-hidden">
            
            {/* Pulsing Grid background detail */}
            <div className="absolute inset-0 bg-[radial-gradient(#1e1e24_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />
            
            <svg viewBox="0 0 400 200" className="w-full h-full relative z-10 block">
              {/* Fake abstract geography background paths lines */}
              <circle cx="80" cy="110" r="1.5" fill="#444" />
              <circle cx="100" cy="70" r="1.5" fill="#444" />
              <circle cx="150" cy="120" r="1.5" fill="#444" />
              <circle cx="180" cy="80" r="1.5" fill="#444" />
              
              {/* Highlight Connecting edges */}
              <path d="M 120 60 Q 200 40 280 130" stroke="rgba(123, 47, 247, 0.4)" strokeWidth="1" fill="none" strokeDasharray="4 4" />
              <path d="M 280 130 Q 300 110 330 65" stroke="rgba(255, 136, 0, 0.4)" strokeWidth="1" fill="none" strokeDasharray="4 4" />

              {/* Server Terminal Node Points */}
              {/* Bangalore server */}
              <g className="translate-x-[280px] translate-y-[130px]">
                <circle cx="0" cy="0" r="7" fill="rgba(255, 136, 0, 0.2)" className="animate-ping" style={{ animationDuration: '3s' }} />
                <circle cx="0" cy="0" r="4" fill="#ff8800" />
                <text x="8" y="3" fill="#ff8800" fontSize="7" fontFamily="monospace" fontWeight="bold">HQ Bangalore Node</text>
              </g>

              {/* San Francisco register */}
              <g className="translate-x-[120px] translate-y-[60px]">
                <circle cx="0" cy="0" r="5" fill="rgba(123, 47, 247, 0.2)" className="animate-ping" style={{ animationDuration: '4s' }} />
                <circle cx="0" cy="0" r="3" fill="#7b2ff7" />
                <text x="8" y="3" fill="gray" fontSize="6" fontFamily="monospace">Edge US-West</text>
              </g>

              {/* Tokyo register */}
              <g className="translate-x-[330px] translate-y-[65px]">
                <circle cx="0" cy="0" r="5" fill="rgba(123, 47, 247, 0.15)" className="animate-ping" style={{ animationDuration: '3.5s' }} />
                <circle cx="0" cy="0" r="3" fill="#7b2ff7" />
                <text x="-48" y="3" fill="gray" fontSize="6" fontFamily="monospace">Edge JP-East</text>
              </g>
            </svg>

          </div>

          <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-center">
            <span className="text-[10px] text-gray-400 font-medium leading-normal">
              Ankur Store operations secure global server endpoints. All dynamic client registers operate through regional fail-safe relays.
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}
