import { useState, useEffect } from 'react';
import { ViewType, User } from '../types';
import { 
  ArrowRight, 
  ArrowUpRight,
  Sparkles,
  Sun,
  Moon,
  Zap,
  ShieldCheck,
  Palette,
  Smartphone,
  Trophy,
  Check,
  Globe,
  Pen,
  BarChart3,
  Cloud,
  Headphones,
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  ArrowUp,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Github,
  Heart,
  Code,
  CheckCircle2,
  Lock,
  Tag,
  User as UserIcon
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (view: ViewType) => void;
  currentUser: User | null;
  onLogout: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function LandingPage({ onNavigate, currentUser, onLogout, theme, onToggleTheme }: LandingPageProps) {
  const [isYearly, setIsYearly] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  // Form error state
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'error' | null }>({ text: '', type: null });

  // Monitor scroll for Scroll to Top Button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Pricing models
  const pricingPlans = [
    {
      name: "Starter",
      tagline: "Ideal for testing dashboards & individual developers.",
      priceMonthly: 0,
      priceYearly: 0,
      features: [
        "Up to 10 Managed Products",
        "Single Administrative Role",
        "Local Storage Sync Engine",
        "Standard Analytics Charts"
      ],
      cta: "Explore Dashboard",
      popular: false,
      color: "border-slate-250 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60"
    },
    {
      name: "Pro Core",
      tagline: "For scaling departments and growing sales teams.",
      priceMonthly: 19,
      priceYearly: 15,
      features: [
        "Unlimited Product Uploads",
        "Role Guarding (Admin + Member)",
        "System Warning Notifications",
        "Raw JSON Schema Export",
        "Full Telemetry & Cohorts",
        "24/7 Sandbox Support"
      ],
      cta: "Get Started Now",
      popular: true,
      color: "border-indigo-500 ring-2 ring-indigo-500/10 dark:ring-indigo-400/20 bg-gradient-to-b from-indigo-500/5 to-transparent dark:border-indigo-400"
    },
    {
      name: "Enterprise",
      tagline: "Fully custom database models & custom endpoints.",
      priceMonthly: 99,
      priceYearly: 79,
      features: [
        "Multiple Administrative Seats",
        "Serverless Proxy Proxy Routing",
        "Encrypted Firestore DB Hooks",
        "Audit Log Tracker Streams",
        "Dedicated Engineering Support",
        "Custom Visual Themes"
      ],
      cta: "Upgrade Enterprise",
      popular: false,
      color: "border-slate-250 dark:border-slate-800 bg-white/50 dark:bg-slate-900/40"
    }
  ];

  // Validate and submit contact form
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { name?: string; email?: string; message?: string } = {};
    let isValid = true;

    if (!contactName.trim()) {
      newErrors.name = 'Please enter your name.';
      isValid = false;
    }

    if (!contactEmail.trim() || !/\S+@\S+\.\S+/.test(contactEmail)) {
      newErrors.email = 'Please enter a valid email address.';
      isValid = false;
    }

    if (!contactMessage.trim() || contactMessage.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long.';
      isValid = false;
    }

    setErrors(newErrors);

    if (isValid) {
      setToastMessage({
        text: '✓ Message sent successfully! We\'ll get back to you soon.',
        type: 'success'
      });
      // Reset form fields
      setContactName('');
      setContactEmail('');
      setContactSubject('');
      setContactMessage('');
    } else {
      setToastMessage({
        text: '✗ Please fix the errors and try again.',
        type: 'error'
      });
    }

    // Auto-clear notification after 4 seconds
    setTimeout(() => {
      setToastMessage({ text: '', type: null });
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-indigo-500 selection:text-white pb-16 overflow-x-hidden relative">
      
      {/* Dynamic Animated Blur Background Blobs */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full bg-indigo-600/15 blur-[80px] pointer-events-none z-0" />
      <div className="absolute bottom-[200px] left-[-150px] w-[500px] h-[500px] rounded-full bg-pink-600/12 blur-[80px] pointer-events-none z-0" />

      {/* ══════════════════════════════════
           NAVBAR (React/Tailwind integrated)
      ══════════════════════════════════ */}
      <nav className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-100 dark:border-slate-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-605 to-pink-500 flex items-center justify-center text-white shadow-md font-bold text-lg">
              <Zap className="h-5 w-5 fill-white text-white" />
            </div>
            <span className="font-sans font-bold text-slate-800 dark:text-white text-base tracking-tight leading-none">
              Ankur Store
            </span>
          </div>

          {/* Quick Links Menu */}
          <ul className="hidden md:flex items-center gap-1">
            <li>
              <a href="#home" className="text-xs font-semibold px-4 py-2 rounded-xl text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all">
                Home
              </a>
            </li>
            <li>
              <a href="#features" className="text-xs font-semibold px-4 py-2 rounded-xl text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all">
                Features
              </a>
            </li>
            <li>
              <a href="#about" className="text-xs font-semibold px-4 py-2 rounded-xl text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all">
                About
              </a>
            </li>
            <li>
              <a href="#services" className="text-xs font-semibold px-4 py-2 rounded-xl text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all">
                Services
              </a>
            </li>
            <li>
              <a href="#contact" className="text-xs font-semibold px-4 py-2 rounded-xl text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all">
                Contact
              </a>
            </li>
          </ul>

          {/* Right Side Buttons */}
          <div className="flex items-center gap-2.5">
            {/* Theme Toggle button */}
            <button
              onClick={onToggleTheme}
              className="p-2 ml-1 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-900 transition-all cursor-pointer"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4 text-indigo-500" />}
            </button>

            {currentUser ? (
              <>
                <button 
                  onClick={() => onNavigate('dashboard')}
                  className="px-4 py-2 font-bold text-xs text-indigo-600 dark:text-indigo-455 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  Dashboard
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button 
                  onClick={onLogout}
                  className="px-4 py-2 font-semibold text-xs border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-xl transition-all cursor-pointer text-slate-600 dark:text-slate-400"
                >
                  Log Out
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={() => onNavigate('login')}
                  className="px-4.5 py-2 font-bold text-xs text-slate-700 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-xl transition-all cursor-pointer"
                >
                  Sign In
                </button>
                <button 
                  onClick={() => onNavigate('register')}
                  className="px-4.5 py-2.5 font-extrabold text-xs bg-indigo-600 hover:bg-indigo-550 text-white rounded-xl transition-all shadow-md shadow-indigo-200 dark:shadow-none cursor-pointer flex items-center gap-1"
                >
                  <span>Create Account</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </>
            )}
          </div>

        </div>
      </nav>

      {/* ══════════════════════════════════
           HERO SECTION
      ══════════════════════════════════ */}
      <section id="home" className="relative max-w-7xl mx-auto px-6 pt-16 sm:pt-24 flex flex-col lg:flex-row items-center gap-12 lg:gap-16 z-10 overflow-hidden min-h-[85vh]">
        
        {/* Left text core */}
        <div className="flex-1 text-center lg:text-left space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-indigo-50 dark:bg-indigo-950 rounded-full border border-indigo-100/80 dark:border-indigo-900/40 animate-fade-in">
            <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
            <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-350 leading-none tracking-wider uppercase">
              🚀 Welcome to the Future
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1] max-w-2xl mx-auto lg:mx-0">
            Build Amazing<br />
            <span className="bg-gradient-to-r from-indigo-600 via-pink-500 to-teal-500 bg-clip-text text-transparent">Digital Experiences</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Ankur Store helps you create stunning, modern, and responsive web solutions. Start your journey with us today, manage warehouse assets seamlessly, and transform your backend ideas into high-performance SaaS realities.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
            <button 
              onClick={() => onNavigate(currentUser ? 'dashboard' : 'register')}
              className="w-full sm:w-auto px-6 py-3.5 font-bold text-sm bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl shadow-lg shadow-indigo-100 dark:shadow-none flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            
            <button 
              onClick={() => {
                const el = document.getElementById('about');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-6 py-3.5 font-bold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-xs hover:bg-slate-100 dark:hover:bg-slate-900 rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              Learn More
            </button>
          </div>

          {/* Core metrics stats banner */}
          <div className="pt-6 border-t border-slate-150 dark:border-slate-900/60 flex items-center justify-center lg:justify-start gap-8">
            <div className="text-center lg:text-left">
              <span className="block text-2xl font-black bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">500+</span>
              <span className="block text-[11px] font-semibold text-slate-450 dark:text-slate-400 uppercase tracking-widest mt-0.5">Projects Done</span>
            </div>
            <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800" />
            <div className="text-center lg:text-left">
              <span className="block text-2xl font-black bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">200+</span>
              <span className="block text-[11px] font-semibold text-slate-450 dark:text-slate-400 uppercase tracking-widest mt-0.5">Happy Clients</span>
            </div>
            <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800" />
            <div className="text-center lg:text-left">
              <span className="block text-2xl font-black bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">5★</span>
              <span className="block text-[11px] font-semibold text-slate-450 dark:text-slate-400 uppercase tracking-widest mt-0.5">Ratings</span>
            </div>
          </div>
        </div>

        {/* Right graphical visualization cards */}
        <div className="flex-1 w-full max-w-lg lg:max-w-none min-h-[300px] flex items-center justify-center relative select-none">
          {/* Main design ring orb */}
          <div className="w-80 h-80 rounded-full border border-indigo-500/20 dark:border-indigo-400/10 bg-gradient-to-tr from-indigo-500/10 to-pink-500/10 absolute animate-pulse" />
          
          {/* Core Interactive Floating Card 1: Clean Code */}
          <div className="absolute top-2 left-6 p-6 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl shadow-xl flex flex-col items-center gap-3 w-40 hover:scale-105 transition-transform duration-300">
            <div className="h-14 w-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-indigo-650">
              <Code className="h-7 w-7" />
            </div>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Clean Code</span>
          </div>

          {/* Core Interactive Floating Card 2: Responsive */}
          <div className="absolute bottom-4 right-6 p-6 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-3xl shadow-xl flex flex-col items-center gap-3 w-40 hover:scale-105 transition-transform duration-300">
            <div className="h-14 w-14 rounded-2xl bg-pink-50 dark:bg-pink-950 flex items-center justify-center text-pink-500">
              <Smartphone className="h-7 w-7" />
            </div>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Responsive Dev</span>
          </div>
        </div>

      </section>

      {/* ══════════════════════════════════
           FEATURES SECTION
      ══════════════════════════════════ */}
      <section id="features" className="bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-900 py-20 mt-20">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Our Core Features
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Everything you need to build, scale, and evaluate a successful online presence with high performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Card 1: Lightning Fast */}
            <div className="p-8 bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl hover:border-slate-250 dark:hover:border-slate-750 transition-all duration-350 hover:-translate-y-1.5 hover:shadow-xl dark:shadow-none group">
              <div className="h-14 w-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap className="h-6 w-6 fill-indigo-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white">Lightning Fast</h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400 font-medium">
                Optimized performance with blazing-fast load times that keep your users engaged and coming back.
              </p>
            </div>

            {/* Card 2: Secure & Safe */}
            <div className="p-8 bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl hover:border-slate-250 dark:hover:border-slate-750 transition-all duration-350 hover:-translate-y-1.5 hover:shadow-xl dark:shadow-none group">
              <div className="h-14 w-14 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-blue-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white">Secure & Safe</h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400 font-medium">
                Enterprise-level security using robust JWT tokens and password hashing filters to protect server databases.
              </p>
            </div>

            {/* Card 3: Beautiful Design */}
            <div className="p-8 bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl hover:border-slate-250 dark:hover:border-slate-750 transition-all duration-350 hover:-translate-y-1.5 hover:shadow-xl dark:shadow-none group">
              <div className="h-14 w-14 rounded-2xl bg-pink-50 dark:bg-pink-950/40 text-pink-505 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Palette className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white">Beautiful Design</h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400 font-medium">
                Modern and attractive UI/UX designs including glassmorphic elements that make your dashboard stand out.
              </p>
            </div>

            {/* Card 4: Fully Responsive */}
            <div className="p-8 bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl hover:border-slate-250 dark:hover:border-slate-750 transition-all duration-350 hover:-translate-y-1.5 hover:shadow-xl dark:shadow-none group">
              <div className="h-14 w-14 rounded-2xl bg-teal-50 dark:bg-teal-950/40 text-teal-505 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Smartphone className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white">Fully Responsive</h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400 font-medium">
                Perfectly adapted for all screen monitors, allowing collapsing navigation sidebars across fluid grid designs.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ══════════════════════════════════
           ABOUT SECTION
      ══════════════════════════════════ */}
      <section id="about" className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Visual Illustration with Badges */}
          <div className="relative p-2 border border-slate-200/65 dark:border-slate-800/65 rounded-3xl bg-white dark:bg-slate-900 select-none">
            <div className="h-[360px] rounded-2.5xl bg-gradient-to-br from-indigo-100 to-pink-100 dark:from-indigo-950/40 dark:to-pink-950/50 flex items-center justify-center">
              <div className="text-center space-y-4">
                <Trophy className="h-20 w-20 text-indigo-500 mx-auto" />
                <span className="block text-sm font-bold text-slate-400/80 uppercase tracking-widest font-mono">Core Tech Stack Engine</span>
              </div>
            </div>

            {/* Glowing floating badge 1: Years experience */}
            <div className="absolute top-6 -right-6 px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-center gap-2 shadow-lg sm:scale-100 scale-90">
              <div className="h-6 w-6 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-500 flex items-center justify-center">
                <Check className="h-3.5 w-3.5 stroke-[3px]" />
              </div>
              <span className="text-xs font-bold text-slate-800 dark:text-white">10+ Years Experience</span>
            </div>

            {/* Glowing floating badge 2: Award Winning */}
            <div className="absolute bottom-6 -left-6 px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-center gap-2 shadow-lg sm:scale-100 scale-90">
              <Trophy className="h-4.5 w-4.5 text-amber-500" />
              <span className="text-xs font-bold text-slate-800 dark:text-white">Award Winning Hub</span>
            </div>
          </div>

          {/* Right Copywriting Text Side */}
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
              We Create Digital Solutions That Matter
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Ankur Store is a passionate software suite and sandbox template constructed to deliver high-fidelity administrative results. We combine modular REST API backends with premium glassmorphic UI dashboards to give your business total workspace command.
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              From fast start-ups to advanced enterprises, our layout guides let you track system parameters, coordinate notifications, check authentication roles, and update stock records instantly without database bottlenecks.
            </p>

            {/* Two-column features checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-350">
                <div className="h-5.5 w-5.5 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-500 flex items-center justify-center shrink-0">
                  <Check className="h-3.5 w-3.5 stroke-[3px]" />
                </div>
                <span>Modern Technologies</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-350">
                <div className="h-5.5 w-5.5 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-500 flex items-center justify-center shrink-0">
                  <Check className="h-3.5 w-3.5 stroke-[3px]" />
                </div>
                <span>Clean Code Standards</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-350">
                <div className="h-5.5 w-5.5 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-500 flex items-center justify-center shrink-0">
                  <Check className="h-3.5 w-3.5 stroke-[3px]" />
                </div>
                <span>24/7 Expert Support</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-350">
                <div className="h-5.5 w-5.5 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-500 flex items-center justify-center shrink-0">
                  <Check className="h-3.5 w-3.5 stroke-[3px]" />
                </div>
                <span>On-Time Deployment</span>
              </div>
            </div>

            <div className="pt-4">
              <a href="#contact" className="inline-flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-xs shadow-md transition-all">
                <span>Get In Touch</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════
           SERVICES SECTION (Responsive grid)
      ══════════════════════════════════ */}
      <section id="services" className="bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-900/80 py-24">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
              What We Offer
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Our Services
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Professional services engineered specifically to satisfy high-growth digital needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Service 1: Web Development */}
            <div className="p-8 bg-slate-50 dark:bg-slate-950 border border-slate-205/60 dark:border-slate-805/60 rounded-3xl hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 hover:shadow-xl dark:shadow-none group relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              <div className="h-14 w-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-550 flex items-center justify-center mb-6 group-hover:bg-gradient-to-tr group-hover:from-indigo-600 group-hover:to-pink-500 group-hover:text-white transition-all duration-300">
                <Globe className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400">Web Development</h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-505 dark:text-slate-400 font-medium">
                Custom websites built with modern technologies for maximum performance and extreme scalability.
              </p>
              <div className="mt-5">
                <a href="#contact" className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-455 group-hover:gap-2.5 transition-all">
                  <span>Learn more</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Service 2: App Development */}
            <div className="p-8 bg-slate-50 dark:bg-slate-950 border border-slate-205/60 dark:border-slate-805/60 rounded-3xl hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 hover:shadow-xl dark:shadow-none group relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              <div className="h-14 w-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-550 flex items-center justify-center mb-6 group-hover:bg-gradient-to-tr group-hover:from-indigo-600 group-hover:to-pink-500 group-hover:text-white transition-all duration-300">
                <Smartphone className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400">App Development</h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-505 dark:text-slate-400 font-medium">
                Native and cross-platform mobile applications that deliver seamless and responsive user experiences.
              </p>
              <div className="mt-5">
                <a href="#contact" className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-455 group-hover:gap-2.5 transition-all">
                  <span>Learn more</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Service 3: UI/UX Design */}
            <div className="p-8 bg-slate-50 dark:bg-slate-950 border border-slate-205/60 dark:border-slate-805/60 rounded-3xl hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 hover:shadow-xl dark:shadow-none group relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              <div className="h-14 w-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-550 flex items-center justify-center mb-6 group-hover:bg-gradient-to-tr group-hover:from-indigo-600 group-hover:to-pink-500 group-hover:text-white transition-all duration-300">
                <Pen className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400">UI/UX Design</h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-505 dark:text-slate-400 font-medium">
                Beautiful and intuitive interfaces designed to convert administrative visitors into loyal customers.
              </p>
              <div className="mt-5">
                <a href="#contact" className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-455 group-hover:gap-2.5 transition-all">
                  <span>Learn more</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Service 4: SEO & Marketing */}
            <div className="p-8 bg-slate-50 dark:bg-slate-950 border border-slate-205/60 dark:border-slate-805/60 rounded-3xl hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 hover:shadow-xl dark:shadow-none group relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              <div className="h-14 w-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-550 flex items-center justify-center mb-6 group-hover:bg-gradient-to-tr group-hover:from-indigo-600 group-hover:to-pink-500 group-hover:text-white transition-all duration-300">
                <BarChart3 className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400">SEO & Marketing</h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-505 dark:text-slate-400 font-medium">
                Drive organic traffic and grow your online business directory with proven SEO optimization parameters.
              </p>
              <div className="mt-5">
                <a href="#contact" className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-455 group-hover:gap-2.5 transition-all">
                  <span>Learn more</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Service 5: Cloud Solutions */}
            <div className="p-8 bg-slate-50 dark:bg-slate-950 border border-slate-205/60 dark:border-slate-805/60 rounded-3xl hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 hover:shadow-xl dark:shadow-none group relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              <div className="h-14 w-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-550 flex items-center justify-center mb-6 group-hover:bg-gradient-to-tr group-hover:from-indigo-600 group-hover:to-pink-500 group-hover:text-white transition-all duration-300">
                <Cloud className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400">Cloud Solutions</h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-505 dark:text-slate-400 font-medium">
                Scalable cloud infrastructure to power your database applications with unmatched speed.
              </p>
              <div className="mt-5">
                <a href="#contact" className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-455 group-hover:gap-2.5 transition-all">
                  <span>Learn more</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Service 6: 24/7 Support */}
            <div className="p-8 bg-slate-50 dark:bg-slate-950 border border-slate-205/60 dark:border-slate-805/60 rounded-3xl hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 hover:shadow-xl dark:shadow-none group relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 to-pink-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              <div className="h-14 w-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-550 flex items-center justify-center mb-6 group-hover:bg-gradient-to-tr group-hover:from-indigo-600 group-hover:to-pink-500 group-hover:text-white transition-all duration-300">
                <Headphones className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400">24/7 Expert Support</h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-505 dark:text-slate-400 font-medium">
                Round-the-clock professional assistance to keep your web services running smoothly.
              </p>
              <div className="mt-5">
                <a href="#contact" className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-455 group-hover:gap-2.5 transition-all">
                  <span>Learn more</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ══════════════════════════════════
           PRICING SECTION (Honest tiers)
      ══════════════════════════════════ */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 py-24 z-10 relative">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
            Our Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Honest & Flexible Pricing
          </h2>
          <p className="text-slate-505 dark:text-slate-400 text-sm">
            Toggle annual subscription presets to release custom cost discounts (save up to 20% on all plans).
          </p>

          {/* Pricing Toggle Switch */}
          <div className="pt-4">
            <div className="inline-flex items-center gap-2 p-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full shadow-xs">
              <button
                onClick={() => setIsYearly(false)}
                className={`px-4.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer
                  ${!isYearly 
                    ? 'bg-indigo-600 text-white shadow-xs' 
                    : 'text-slate-505 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }
                `}
              >
                Monthly billing
              </button>
              <button
                onClick={() => setIsYearly(true)}
                className={`px-4.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5
                  ${isYearly 
                    ? 'bg-indigo-600 text-white shadow-xs' 
                    : 'text-slate-505 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }
                `}
              >
                <span>Yearly billing</span>
                <span className="bg-emerald-500 text-white text-[9px] font-extrabold px-1.8 py-0.6 rounded-full uppercase tracking-wider">Save 20%</span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-5xl mx-auto">
          {pricingPlans.map((plan, index) => {
            const currentPrice = isYearly ? plan.priceYearly : plan.priceMonthly;
            return (
              <div 
                key={index}
                className={`flex flex-col justify-between p-8 rounded-3xl border relative transition-all duration-300 hover:shadow-xl dark:hover:shadow-none hover:-translate-y-1 ${plan.color}
                  ${plan.popular ? 'border-indigo-500 dark:border-indigo-400' : 'border-slate-200 dark:border-slate-800/80 bg-white/60 dark:bg-slate-900/30'}
                `}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 bg-indigo-650 text-white text-[10px] font-extrabold tracking-widest uppercase rounded-full shadow-md leading-none">
                    Recommended
                  </span>
                )}

                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{plan.name}</h3>
                  <p className="text-xs text-slate-550 dark:text-slate-400 mt-2 font-semibold leading-relaxed">{plan.tagline}</p>
                  
                  {/* Price display */}
                  <div className="mt-6 flex items-baseline">
                    <span className="text-2xl font-bold text-slate-400">$</span>
                    <span className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight transition-all duration-300">
                      {currentPrice}
                    </span>
                    <span className="text-xs text-slate-400 font-mono ml-2 uppercase">/ mon</span>
                  </div>

                  <hr className="my-6 border-slate-100 dark:border-slate-800/80 bg-transparent" />

                  {/* Features check-list */}
                  <ul className="space-y-3">
                    {plan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-2.5 text-xs text-slate-600 dark:text-slate-350 font-semibold">
                        <CheckCircle2 className="h-4.5 w-4.5 text-indigo-500 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <button 
                    onClick={() => onNavigate(currentUser ? 'dashboard' : 'login')}
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer
                      ${plan.popular
                        ? 'bg-indigo-650 hover:bg-indigo-600 text-white shadow-md'
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }
                    `}
                  >
                    {plan.cta}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ══════════════════════════════════
           CONTACT SECTION (Interactive custom validations)
      ══════════════════════════════════ */}
      <section id="contact" className="py-24 bg-white dark:bg-slate-900/50 border-t border-slate-100 dark:border-slate-900/80">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Contact Us
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Have a project or questions in mind? We'd absolutely love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
            
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-8">
              
              <div className="flex items-start gap-4">
                <div className="h-11 w-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-950 dark:text-white">Address</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    123 Web Street, Digital City, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-11 w-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-950 dark:text-white">Phone</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-11 w-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-950 dark:text-white">Email</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    hello@ankurwebsite.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-11 w-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-950 dark:text-white">Working Hours</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    Mon &ndash; Sat: 9am &ndash; 6pm
                  </p>
                </div>
              </div>

            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-7 p-6 sm:p-10 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl shadow-xl relative">
              <form onSubmit={handleContactSubmit} className="space-y-5" noValidate>
                
                {/* Full name input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Full Name
                  </label>
                  <div className="relative">
                    <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-450 dark:text-slate-500" />
                    <input 
                      type="text" 
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full text-xs py-3 pl-10 pr-4 bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-indigo-500 dark:focus:border-indigo-400 transition-all text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  {errors.name && <span className="block text-[11px] font-semibold text-rose-500 bg-rose-500/5 px-2.5 py-1 rounded-md">{errors.name}</span>}
                </div>

                {/* Email address input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-450 dark:text-slate-500" />
                    <input 
                      type="email" 
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full text-xs py-3 pl-10 pr-4 bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-indigo-500 dark:focus:border-indigo-400 transition-all text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  {errors.email && <span className="block text-[11px] font-semibold text-rose-500 bg-rose-500/5 px-2.5 py-1 rounded-md">{errors.email}</span>}
                </div>

                {/* Subject input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Subject
                  </label>
                  <div className="relative">
                    <Tag className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-450 dark:text-slate-500" />
                    <input 
                      type="text" 
                      value={contactSubject}
                      onChange={(e) => setContactSubject(e.target.value)}
                      placeholder="How can we help?"
                      className="w-full text-xs py-3 pl-10 pr-4 bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-indigo-500 dark:focus:border-indigo-400 transition-all text-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>

                {/* Message text environment */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Message
                  </label>
                  <textarea 
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Tell us about your project..."
                    className="w-full text-xs p-3 px-4 bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-indigo-500 dark:focus:border-indigo-400 transition-all text-slate-900 dark:text-slate-100 resize-none"
                  />
                  {errors.message && <span className="block text-[11px] font-semibold text-rose-500 bg-rose-500/5 px-2.5 py-1 rounded-md">{errors.message}</span>}
                </div>

                {/* Submit button */}
                <button 
                  type="submit"
                  className="w-full py-3.5 px-4 rounded-xl text-xs font-extrabold bg-indigo-650 hover:bg-indigo-600 text-white shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Send Message</span>
                  <Send className="h-3.5 w-3.5" />
                </button>

                {/* Form internal toast message */}
                {toastMessage.type && (
                  <div className={`p-4 rounded-xl text-xs font-bold mt-4 transition-all
                    ${toastMessage.type === 'success' 
                      ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-650 dark:text-emerald-400' 
                      : 'bg-rose-500/10 border border-rose-500/30 text-rose-650 dark:text-rose-450'
                    }
                  `}>
                    {toastMessage.text}
                  </div>
                )}

              </form>
            </div>

          </div>

        </div>
      </section>

      {/* ══════════════════════════════════
           FOOTER (Cohesive dark-styled footer)
      ══════════════════════════════════ */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-150 dark:border-slate-900 pt-16">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
            
            {/* Brand column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onNavigate('landing')}>
                <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                  <Zap className="h-4.5 w-4.5 fill-white text-white" />
                </div>
                <span className="font-sans font-bold text-slate-800 dark:text-white text-base tracking-tight">
                  Ankur Store
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
                Building digital experiences that inspire, engage, and deliver high performance results for businesses worldwide.
              </p>
              
              {/* Social Links */}
              <div className="flex items-center gap-2 pt-2">
                <a href="#home" className="h-9 w-9 rounded-full bg-indigo-50 hover:bg-gradient-to-tr hover:from-indigo-600 hover:to-pink-500 hover:text-white text-indigo-500 flex items-center justify-center border border-indigo-100/40 dark:bg-slate-950 dark:border-slate-800 transition-all shadow-xs" title="Facebook">
                  <Facebook className="h-4 w-4" />
                </a>
                <a href="#home" className="h-9 w-9 rounded-full bg-indigo-50 hover:bg-gradient-to-tr hover:from-indigo-600 hover:to-pink-500 hover:text-white text-indigo-500 flex items-center justify-center border border-indigo-100/40 dark:bg-slate-950 dark:border-slate-800 transition-all shadow-xs" title="Twitter">
                  <Twitter className="h-4 w-4" />
                </a>
                <a href="#home" className="h-9 w-9 rounded-full bg-indigo-50 hover:bg-gradient-to-tr hover:from-indigo-600 hover:to-pink-500 hover:text-white text-indigo-500 flex items-center justify-center border border-indigo-100/40 dark:bg-slate-950 dark:border-slate-800 transition-all shadow-xs" title="Instagram">
                  <Instagram className="h-4 w-4" />
                </a>
                <a href="#home" className="h-9 w-9 rounded-full bg-indigo-50 hover:bg-gradient-to-tr hover:from-indigo-600 hover:to-pink-500 hover:text-white text-indigo-500 flex items-center justify-center border border-indigo-100/40 dark:bg-slate-950 dark:border-slate-800 transition-all shadow-xs" title="LinkedIn">
                  <Linkedin className="h-4 w-4" />
                </a>
                <a href="#home" className="h-9 w-9 rounded-full bg-indigo-50 hover:bg-gradient-to-tr hover:from-indigo-600 hover:to-pink-500 hover:text-white text-indigo-500 flex items-center justify-center border border-indigo-100/40 dark:bg-slate-950 dark:border-slate-800 transition-all shadow-xs" title="GitHub">
                  <Github className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="lg:col-span-2.5 space-y-4">
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                Quick Links
              </h4>
              <ul className="space-y-3">
                <li><a href="#home" className="text-xs text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 font-medium transition-colors">Home</a></li>
                <li><a href="#features" className="text-xs text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 font-medium transition-colors">Features</a></li>
                <li><a href="#about" className="text-xs text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 font-medium transition-colors">About</a></li>
                <li><a href="#services" className="text-xs text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 font-medium transition-colors">Services</a></li>
              </ul>
            </div>

            {/* Services navigation links */}
            <div className="lg:col-span-2.5 space-y-4">
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                Services
              </h4>
              <ul className="space-y-3">
                <li><a href="#services" className="text-xs text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 font-medium transition-colors">Web Development</a></li>
                <li><a href="#services" className="text-xs text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 font-medium transition-colors">App Development</a></li>
                <li><a href="#services" className="text-xs text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 font-medium transition-colors">UI/UX Design</a></li>
                <li><a href="#services" className="text-xs text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 font-medium transition-colors">SEO & Marketing</a></li>
              </ul>
            </div>

            {/* Newsletter subscriber box */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-white uppercase tracking-wider font-sans">
                Newsletter
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                Subscribe to active bulletins and release alerts.
              </p>
              
              <div className="flex border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-950 p-1">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="bg-transparent text-xs py-2 px-3 outline-none w-full text-slate-900 dark:text-slate-100"
                />
                <button className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg px-4 flex items-center justify-center cursor-pointer transition-colors">
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

          </div>

          <div className="border-t border-slate-150 dark:border-slate-900 py-6 mb-2 flex flex-col sm:flex-row items-center justify-between gap-4 text-center">
            <span className="text-xs font-semibold text-slate-450 dark:text-slate-500 flex items-center gap-1">
              &copy; 2026 Ankur Store. All rights reserved. Made with <Heart className="h-3.5 w-3.5 text-pink-500 fill-pink-500 animate-pulse shrink-0 inline" /> in India
            </span>
            <div className="flex items-center gap-5">
              <a href="#home" className="text-xs font-bold text-slate-450 hover:text-indigo-600 dark:text-slate-550 transition-colors">Privacy Policy</a>
              <a href="#home" className="text-xs font-bold text-slate-450 hover:text-indigo-600 dark:text-slate-550 transition-colors">Terms of Service</a>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating Scroll to Top button */}
      {showScrollTop && (
        <button 
          onClick={handleScrollTop}
          className="fixed bottom-6 right-6 h-11 w-11 rounded-full bg-gradient-to-tr from-indigo-600 to-pink-500 text-white shadow-lg shadow-indigo-550/30 flex items-center justify-center cursor-pointer scale-100 hover:scale-108 transition-all hover:-translate-y-1 z-50 text-base"
          title="Back to top"
        >
          <ArrowUp className="h-5 w-5 stroke-[2.5px]" />
        </button>
      )}

    </div>
  );
}
