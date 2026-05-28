import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  HelpCircle, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  Cpu, 
  ShieldAlert, 
  MessageSquare,
  Gift
} from 'lucide-react';

export default function FAQ() {
  
  const [searchQuery, setSearchQuery] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "What is Ankur Store?",
      a: "Ankur Store is an immersive, futuristic SaaS catalog and e-commerce dashboard. It lets you simulate or acquire custom cloud architectures, audio synthesizers, machine learning tools, and exclusive double-shot mechanical keycaps.",
      category: "General"
    },
    {
      q: "Does the discount code ANKUR20 actually work?",
      a: "Yes! Applying the code 'ANKUR20' in the billing matrix coordinates inside your Cart will instantly calculate a real-time 20% discount on your order total.",
      category: "Billing"
    },
    {
      q: "Are the telemetry indices live?",
      a: "Yes. All products, inventory quantities, audit statistics, recent activity records, and warning alerts are synchronized with our Express REST API and stored locally in server memory.",
      category: "Developer"
    },
    {
      q: "Where do physical hardware orders ship from?",
      a: "Physical orders (like custom keycap boxes or synth keyboards) are securely handled and dispatched from our primary Indiranagar Tech Labs Hub in Bangalore, India.",
      category: "Delivery"
    },
    {
      q: "How does the AI chatbot work?",
      a: "The floating Cortex Bot integrates server-side Gemini 3.5 models. It parses the active product catalog in real time to recommend configurations, list assets, and diagnose telemetry errors.",
      category: "AI Support"
    }
  ];

  const filteredFaqs = faqs.filter(
    f => f.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
         f.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="faq-viewport" className="space-y-8 max-w-4xl mx-auto font-sans text-gray-800 dark:text-gray-100 pb-16">
      
      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl p-8 bg-gradient-to-r from-gray-900 to-gray-950 border border-white/5 shadow-xl text-center md:text-left">
        <div className="absolute top-0 right-10 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <HelpCircle className="h-4.5 w-4.5 text-indigo-400" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400">SUPPORT DESK</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold font-montserrat tracking-tight text-white leading-none">
              Support Accords & Intel
            </h1>
            <p className="text-xs text-gray-400 max-w-md leading-relaxed">
              Expedite answers concerning shipment tracker overrides, billing promo discounts, or machine learning integrations.
            </p>
          </div>

          {/* Inline search bar */}
          <div className="relative w-full max-w-xs shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-500" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Query accords database..."
              className="w-full bg-black/60 border border-white/10 text-xs pl-10 pr-3 py-2.5 rounded-xl text-white focus:border-[#7b2ff7] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Accordions Stack */}
      <div className="space-y-3">
        {filteredFaqs.length === 0 ? (
          <div className="p-8 text-center border border-dashed border-white/10 rounded-2xl text-gray-400 bg-white/[0.01]">
            No accords matching your keyword.
          </div>
        ) : (
          filteredFaqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index}
                className="rounded-2xl border border-white/5 bg-[#0f0f12] overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full text-left p-5 flex items-center justify-between hover:bg-white/[0.01] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 rounded text-[8px] font-mono font-bold bg-[#7b2ff7]/10 text-purple-400 border border-[#7b2ff7]/25 uppercase">
                      {faq.category}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-gray-200">{faq.q}</span>
                  </div>
                  {isOpen ? <ChevronUp className="h-4 w-4 text-[#ff8800]" /> : <ChevronDown className="h-4 w-4 text-gray-500" />}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="p-5 pt-0 border-t border-white/5 text-xs text-gray-400 leading-relaxed font-sans font-medium whitespace-pre-wrap">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })
        )}
      </div>

      {/* support prompt card footer */}
      <div className="rounded-2xl p-6 bg-gradient-to-r from-gray-950 via-[#101015] to-[#0a0a0c] border border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="h-9 w-9 rounded-xl bg-[#ff8800]/10 text-[#ff8800] flex items-center justify-center">
            <MessageSquare className="h-4.5 w-4.5" />
          </div>
          <div>
            <h4 className="text-xs text-white font-bold">Unresolved telemetry coordinates?</h4>
            <p className="text-[10.5px] text-gray-400">Open an interactive connection form directly with Ankur support engineers.</p>
          </div>
        </div>
        <button
          onClick={() => {
            // Simply alert details or suggest Contact
            alert("Redirecting support pipelines. Click 'Contact Support' button in the menu headers!");
          }}
          className="px-5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white font-mono text-xs font-bold border border-white/10 cursor-pointer text-center shrink-0"
        >
          Ping Support Team
        </button>
      </div>

    </div>
  );
}
