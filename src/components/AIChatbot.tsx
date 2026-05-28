import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Sparkles, 
  Bot, 
  User, 
  Minimize2, 
  RefreshCw, 
  ArrowRight,
  Terminal,
  Cpu
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Default welcome message
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          role: 'model',
          text: '🌐 Welcome to the **Ankur Store Command Console**. I am **Cortex AI Unit 3.5**, your direct bridge to the telemetry data and store management engines.\n\nHow can I optimize your administrative session today?',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  }, [messages]);

  // Handle auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Map current React messages to simple router format
      const history = messages.slice(1).map(m => ({
        role: m.role,
        text: m.text
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: textToSend,
          history
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to sync with Cortex endpoint');
      }

      const botMsg: ChatMessage = {
        id: `bot-msg-${Date.now()}`,
        role: 'model',
        text: result.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);

    } catch (err: any) {
      console.error('[Cortex AI Link Fail]:', err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'model',
        text: `⚡ **Telemetry Interrupted:** Unable to link with neural subnet.\n\n*Error details: ${err.message || 'Check connection configs'}*`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePresetClick = (presetText: string) => {
    setActivePreset(presetText);
    handleSendMessage(presetText);
    setTimeout(() => setActivePreset(null), 1000);
  };

  const clearSession = () => {
    setMessages([
      {
        id: 'reset',
        role: 'model',
        text: '🔄 **Memory Buffer Purged.** Core registers have been cleared and restocked. Telemetry command connection is secure.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const suggestions = [
    { text: "📊 Show store sales statistics", label: "Stats Overview" },
    { text: "🛍️ Recommend top items in stock", label: "Best Sellers" },
    { text: "⚡ How do I add or adjust products?", label: "CRUD Assist" }
  ];

  return (
    <div id="ankur-store-ai-chatbot" className="fixed bottom-6 right-6 z-50 font-sans">
      
      {/* Widget Trigger Button */}
      {!isOpen && (
        <motion.button
          onClick={() => setIsOpen(true)}
          className="relative h-14 w-14 rounded-full bg-gradient-to-tr from-[#7b2ff7] to-[#ff8800] p-[2px] shadow-[0_0_20px_rgba(123,47,247,0.45)] hover:shadow-[0_0_35px_rgba(255,136,0,0.7)] group overflow-hidden cursor-pointer shrink-0"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          layoutId="chat-button-layout"
        >
          {/* Pulsing inner overlay */}
          <div className="absolute inset-0 bg-[#0f0f0f] rounded-full scale-[0.93] group-hover:scale-0 transition-transform duration-300 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#7b2ff7]/30 to-[#ff8800]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="relative z-10 h-full w-full flex items-center justify-center text-white">
            <Cpu className="h-6 w-6 animate-pulse group-hover:rotate-12 transition-transform duration-300" />
            
            {/* Tiny live halo notification badge */}
            <span className="absolute top-[2px] right-[2px] flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff8800] opacity-100"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#ff8800]"></span>
            </span>
          </div>
        </motion.button>
      )}

      {/* Main Chat Dialog Screen */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ type: 'spring', damping: 20 }}
            className="w-[360px] sm:w-[420px] h-[550px] rounded-3xl overflow-hidden glass-panel-neon-purple shadow-[0_15px_45px_rgba(0,0,0,0.85)] flex flex-col border border-white/10 relative"
          >
            {/* Cyberpunk Animated Blobs in Dialogue Background */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#7b2ff7]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#ff8800]/10 rounded-full blur-3xl pointer-events-none" />

            {/* Glowing Neon Top Header Bar */}
            <div className="p-4 bg-gradient-to-r from-[#0f0f0f] via-[#15151a] to-[#0f0f0f] border-b border-white/5 flex items-center justify-between relative z-10">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-[#7b2ff7] to-[#ff8800] p-[1.5px] flex items-center justify-center shadow-[0_0_15px_rgba(123,47,247,0.4)]">
                  <div className="h-full w-full bg-[#0f0f0f] rounded-lg flex items-center justify-center">
                    <Bot className="h-4.5 w-4.5 text-[#ff8800]" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-mono font-bold tracking-widest text-[#ff8800] uppercase font-bold">CORTEX ENGINE</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ff8800] animate-ping" />
                  </div>
                  <span className="text-[10px] text-gray-400 font-medium block mt-0.5">Quantum Telemetry Node</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button 
                  onClick={clearSession}
                  title="Clear context register"
                  className="h-8 w-8 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="h-8 w-8 rounded-lg bg-[#7b2ff7]/10 hover:bg-[#7b2ff7]/35 text-[#7b2ff7] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Minimize2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Conversation Messages area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 relative z-10 scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-transparent">
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className="flex items-start gap-2.5 max-w-[85%]">
                    {msg.role === 'model' && (
                      <div className="h-7 w-7 rounded-lg bg-[#ffffff]/5 border border-white/10 flex items-center justify-center shrink-0">
                        <Terminal className="h-3.5 w-3.5 text-purple-400" />
                      </div>
                    )}
                    
                    <div className="space-y-1">
                      <div 
                        className={`p-3.5 rounded-2xl text-xs leading-relaxed font-sans ${
                          msg.role === 'user' 
                            ? 'bg-[#7b2ff7] text-white shadow-[0_4px_12px_rgba(123,47,247,0.3)] rounded-tr-none' 
                            : 'bg-white/[0.04] text-gray-200 border border-white/[0.06] rounded-tl-none whitespace-pre-wrap'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className={`text-[9px] font-mono block text-gray-500 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-start gap-2.5 max-w-[85%]">
                    <div className="h-7 w-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
                      <Cpu className="h-3.5 w-3.5 text-[#ff8800] animate-spin" />
                    </div>
                    <div className="bg-white/[0.03] p-3 rounded-2xl rounded-tl-none border border-white/[0.05] flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff8800] animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff8800] animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff8800] animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggestions Presets list */}
            {messages.length === 1 && !isLoading && (
              <div className="p-4 border-t border-white/5 bg-[#0f0f0f]/30 space-y-1.5 relative z-10 shrink-0">
                <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold block mb-1">Direct Diagnostic Controls</span>
                <div className="space-y-1.5">
                  {suggestions.map((sug, idx) => (
                    <button
                      key={idx}
                      onClick={() => handlePresetClick(sug.text)}
                      className="w-full text-left p-2 rounded-xl text-xs bg-white/[0.02] hover:bg-[#7b2ff7]/15 border border-white/[0.05] hover:border-[#7b2ff7]/30 text-gray-300 hover:text-white transition-all flex items-center justify-between group cursor-pointer"
                    >
                      <span>{sug.label}</span>
                      <ArrowRight className="h-3 w-3 text-gray-500 group-hover:text-[#ff8800] group-hover:translate-x-0.5 transition-all" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Dynamic Console Input Form bar */}
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputMessage);
              }}
              className="p-4 bg-gradient-to-t from-[#0d0d0f] to-[#121215] border-t border-white/5 flex items-center gap-2 relative z-10 shrink-0"
            >
              <input 
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask Cortex telemetry bot..."
                className="flex-1 bg-white/[0.03] focus:bg-[#0f0f0f] border border-white/5 focus:border-[#7b2ff7]/60 text-xs px-3.5 py-2.5 rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all focus:shadow-[0_0_15px_rgba(123,47,247,0.15)] font-sans"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !inputMessage.trim()}
                className="h-9 w-9 rounded-xl bg-gradient-to-tr from-[#7b2ff7] to-[#ff8800] flex items-center justify-center text-white shadow-[0_0_15px_rgba(255,136,0,0.3)] hover:shadow-[0_0_25px_rgba(255,136,0,0.6)] disabled:opacity-40 disabled:hover:shadow-none transition-all cursor-pointer shrink-0"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
