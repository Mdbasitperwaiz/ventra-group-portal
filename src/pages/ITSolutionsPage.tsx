import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  Cloud,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Globe2,
  Layers3,
  MessageCircle,
  MonitorSmartphone,
  Network,
  Phone,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Star,
  Zap,
  Sparkles,
  BarChart3,
  Users,
  Clock,
  CheckCircle2,
  Rocket,
  Headphones,
  X,
} from 'lucide-react';

// ─── Types ────────────────────────────────────────────────────────────────────
interface ITSolutionsPageProps {
  onOpenQuoteModal: (vertical?: string) => void;
}

interface PricingPlan {
  id: string;
  category: 'Web' | 'Commerce' | 'Mobile' | 'Enterprise' | 'Infrastructure';
  title: string;
  price: string;
  priceType: 'fixed' | 'starting' | 'quote';
  pages?: string;
  description: string;
  deliverables: string[];
  timeline: string;
  popular?: boolean;
}

// ─── Constants ────────────────────────────────────────────────────────────────
const WHATSAPP_URL =
  'https://wa.me/919065296294?text=Hello%20Brentra%20Ventures%2C%20I%20want%20to%20discuss%20an%20IT%20solution.';

const services = [
  {
    title: 'Business Website Development',
    price: '₹10,000+',
    description: 'Fast, conversion-focused websites that establish trust and grow your brand online.',
    icon: Globe2,
    accent: 'from-cyan-400 to-blue-500',
    glow: 'rgba(0,240,255,0.15)',
    features: ['Responsive Design', 'SEO Optimised', 'Contact Forms', '1 Month Support'],
  },
  {
    title: 'E-Commerce Development',
    price: '₹30,000+',
    description: 'Secure online stores with payments, inventory management, and frictionless checkout.',
    icon: ShoppingBag,
    accent: 'from-violet-400 to-cyan-400',
    glow: 'rgba(139,92,246,0.15)',
    features: ['Payment Gateway', 'Product Management', 'Order Dashboard', 'Analytics & SEO'],
  },
  {
    title: 'Web Application Development',
    price: '₹40,000+',
    description: 'Scalable SaaS platforms and customer portals built around your exact workflows.',
    icon: MonitorSmartphone,
    accent: 'from-blue-400 to-indigo-500',
    glow: 'rgba(99,102,241,0.15)',
    features: ['React / Next.js', 'Node.js Backend', 'REST / GraphQL APIs', 'Cloud Hosting'],
  },
  {
    title: 'Android & iOS App Development',
    price: '₹25,000+',
    description: 'Premium cross-platform mobile applications engineered for performance and scale.',
    icon: Smartphone,
    accent: 'from-fuchsia-400 to-cyan-400',
    glow: 'rgba(217,70,239,0.15)',
    features: ['Flutter / React Native', 'Both Stores', 'Push Notifications', 'Offline Support'],
  },
  {
    title: 'ERP / CRM & Custom Software',
    price: '₹50,000+',
    description: 'Purpose-built enterprise software to centralize operations and accelerate decisions.',
    icon: Database,
    accent: 'from-emerald-400 to-cyan-500',
    glow: 'rgba(16,185,129,0.15)',
    features: ['Custom Modules', 'Role-based Access', 'Reports & Analytics', 'Full Training'],
  },
  {
    title: 'Cloud, CCTV & IT Infrastructure',
    price: 'Custom Quote',
    description: 'Reliable networking, cloud migration, surveillance and complete IT infrastructure.',
    icon: Network,
    accent: 'from-amber-400 to-cyan-400',
    glow: 'rgba(245,158,11,0.15)',
    features: ['AWS / Azure / GCP', 'CCTV Surveillance', 'Network Setup', 'AMC & Monitoring'],
  },
];

const pricingPlans: PricingPlan[] = [
  {
    id: 'basic-web',
    category: 'Web',
    title: 'Basic Business Website',
    price: '₹10,000',
    priceType: 'fixed',
    pages: '1–5 pages',
    description: 'Perfect for local businesses establishing a clean, professional digital presence.',
    timeline: '7–14 days',
    deliverables: ['Responsive 5-page website', 'Contact & WhatsApp forms', 'SEO-ready structure', 'Google Analytics', '1 month support'],
  },
  {
    id: 'business-web',
    category: 'Web',
    title: 'Business Website',
    price: '₹15,000',
    priceType: 'fixed',
    pages: '5–10 pages',
    description: 'A robust multi-page website with blog, CMS and advanced SEO setup.',
    timeline: '14–21 days',
    deliverables: ['Up to 10 pages', 'Blog / News section', 'CMS integration', 'Advanced SEO', '2 months support'],
    popular: true,
  },
  {
    id: 'professional-web',
    category: 'Web',
    title: 'Professional Website',
    price: '₹25,000',
    priceType: 'fixed',
    pages: '10–15 pages',
    description: 'Premium design with lead generation, chat integration and performance optimisation.',
    timeline: '3–4 weeks',
    deliverables: ['Up to 15 pages', 'Custom design system', 'Lead gen forms', 'Live chat integration', 'Performance optimised'],
  },
  {
    id: 'ecommerce',
    category: 'Commerce',
    title: 'E-Commerce Website',
    price: '₹30,000',
    priceType: 'starting',
    description: 'A complete commerce platform with product management and payment gateway.',
    timeline: '3–5 weeks',
    deliverables: ['Unlimited products', 'Payment gateway (Razorpay/Paytm)', 'Order management', 'Inventory dashboard', 'Analytics & SEO'],
    popular: true,
  },
  {
    id: 'custom-web',
    category: 'Web',
    title: 'Custom Website / Web Portal',
    price: '₹40,000',
    priceType: 'starting',
    description: 'Fully custom web portal with user authentication, dashboards and API integrations.',
    timeline: '4–8 weeks',
    deliverables: ['Custom design & dev', 'User authentication', 'Role-based dashboards', 'API integrations', 'Full source code'],
  },
  {
    id: 'android-app',
    category: 'Mobile',
    title: 'Android App Development',
    price: '₹25,000',
    priceType: 'starting',
    description: 'Native Android application from UI/UX design to Play Store deployment.',
    timeline: '4–8 weeks',
    deliverables: ['Native Android build', 'UI/UX design', 'Backend API integration', 'Play Store publish', '3 months support'],
  },
  {
    id: 'cross-platform-app',
    category: 'Mobile',
    title: 'Android + iOS Application',
    price: '₹40,000',
    priceType: 'starting',
    description: 'Cross-platform Flutter app published to both the Play Store and App Store.',
    timeline: '5–10 weeks',
    deliverables: ['Flutter cross-platform', 'Both stores published', 'Push notifications', 'Offline support', 'Admin panel'],
    popular: true,
  },
  {
    id: 'custom-mobile',
    category: 'Mobile',
    title: 'Custom Mobile Application',
    price: '₹50,000',
    priceType: 'starting',
    description: 'Advanced feature-rich mobile apps with real-time, analytics and custom backend.',
    timeline: '8–14 weeks',
    deliverables: ['Advanced feature set', 'Custom backend', 'Real-time features', 'Analytics dashboard', 'Full source code ownership'],
  },
  {
    id: 'erp-crm',
    category: 'Enterprise',
    title: 'ERP / CRM Solution',
    price: 'Custom Quote',
    priceType: 'quote',
    description: 'Purpose-built enterprise software to centralise operations and accelerate decisions.',
    timeline: '8–16 weeks',
    deliverables: ['Requirements & process mapping', 'Role-based dashboards', 'Custom modules & reports', 'Data migration', 'Full team training'],
  },
  {
    id: 'infrastructure',
    category: 'Infrastructure',
    title: 'IT & CCTV Infrastructure',
    price: 'Custom Quote',
    priceType: 'quote',
    description: 'Secure network, surveillance and managed infrastructure deployments for enterprises.',
    timeline: 'Site assessment required',
    deliverables: ['Network & CCTV design', 'Hardware procurement support', 'Installation & configuration', 'AMC & monitoring options', 'Remote management'],
  },
];

const portfolio = [
  {
    title: 'Ventera Group Portal',
    type: 'Multi-Vertical Enterprise Platform',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    result: 'Unified portal for real estate, facility, IT and manpower verticals with admin dashboard.',
    gradient: 'from-cyan-500/20 via-transparent to-blue-900/30',
    scanColor: 'rgba(0,240,255,0.08)',
    repo: 'https://bentra-ventures.vercel.app',
    emoji: '🏗️',
  },
  {
    title: 'Facility Management System',
    type: 'On-Demand Service Platform',
    stack: ['React', 'TypeScript', 'REST API', 'Real-time'],
    result: 'Live tracking, service booking, cart, checkout and admin controls for home services.',
    gradient: 'from-violet-500/20 via-transparent to-cyan-500/20',
    scanColor: 'rgba(139,92,246,0.08)',
    repo: 'https://bentra-ventures.vercel.app/brentra-facility',
    emoji: '🏠',
  },
  {
    title: 'FieldOps Mobile Suite',
    type: 'Enterprise Mobile Application',
    stack: ['Flutter', 'Firebase', 'REST API'],
    result: 'Real-time field workflow management for distributed enterprise teams.',
    gradient: 'from-emerald-500/20 via-transparent to-blue-900/30',
    scanColor: 'rgba(16,185,129,0.08)',
    repo: 'https://github.com/topics/flutter-app',
    emoji: '📱',
  },
];

const processSteps = [
  { icon: Search, label: 'Discover', desc: 'We understand your goals, users, and technical requirements.', color: '#00F0FF' },
  { icon: Layers3, label: 'Plan', desc: 'Architecture, timeline, and scope are defined and agreed upon.', color: '#8EA7FF' },
  { icon: Code2, label: 'Build', desc: 'Agile development with regular demos and feedback cycles.', color: '#A78BFA' },
  { icon: Rocket, label: 'Launch', desc: 'Deployment, testing, and go-live with full quality assurance.', color: '#34D399' },
  { icon: Headphones, label: 'Support', desc: 'Post-launch monitoring, updates, and dedicated AMC options.', color: '#FCD34D' },
];

const techStack = ['React', 'Next.js', 'Flutter', 'Node.js', 'TypeScript', 'PostgreSQL', 'Firebase', 'AWS'];
const filters = ['All', 'Web', 'Commerce', 'Mobile', 'Enterprise', 'Infrastructure'] as const;
type Filter = (typeof filters)[number];

// ─── Particle Canvas ─────────────────────────────────────────────────────────
const ParticleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Respect reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let animId: number;
    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[] = [];
    const COUNT = window.innerWidth < 768 ? 40 : 80;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        size: Math.random() * 1.8 + 0.4,
        alpha: Math.random() * 0.5 + 0.15,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,240,255,${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = p.x - particles[j].x;
          const dy = p.y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0,240,255,${0.12 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
};

// ─── 3D Tilt Hook ─────────────────────────────────────────────────────────────
function useTilt() {
  const handleTilt = useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotX = ((y / rect.height) - 0.5) * -10;
    const rotY = ((x / rect.width) - 0.5) * 10;
    card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
  }, []);

  const resetTilt = useCallback((e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = '';
  }, []);

  return { handleTilt, resetTilt };
}

// ─── Scroll Reveal Hook ───────────────────────────────────────────────────────
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, visible };
}

// ─── Main Component ───────────────────────────────────────────────────────────
export const ITSolutionsPage: React.FC<ITSolutionsPageProps> = ({ onOpenQuoteModal }) => {
  const [activeFilter, setActiveFilter] = useState<Filter>('All');
  const [expandedPlan, setExpandedPlan] = useState<string>('business-web');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProcess, setActiveProcess] = useState(0);
  const { handleTilt, resetTilt } = useTilt();

  // Animate hero entrance
  const [heroIn, setHeroIn] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHeroIn(true), 80);
    return () => clearTimeout(t);
  }, []);

  // Auto-advance process steps
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveProcess((prev) => (prev + 1) % processSteps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const filteredPlans = pricingPlans.filter((p) => {
    const matchCat = activeFilter === 'All' || p.category === activeFilter;
    const matchSearch = searchQuery === '' ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  // Section reveal refs
  const servicesReveal = useScrollReveal();
  const pricingReveal = useScrollReveal();
  const processReveal = useScrollReveal();
  const portfolioReveal = useScrollReveal();
  const trustReveal = useScrollReveal();
  const ctaReveal = useScrollReveal();

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0B0F19] text-white selection:bg-[#00F0FF] selection:text-[#0B0F19]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

        * { font-family: 'Inter', system-ui, sans-serif; }

        @keyframes float {
          0%,100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes pulseGlow {
          0%,100% { opacity: 0.4; }
          50% { opacity: 0.85; }
        }
        @keyframes scan {
          0% { transform: translateY(-100%); opacity: 0; }
          20% { opacity: 0.8; }
          100% { transform: translateY(600%); opacity: 0; }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(32px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes drawLine {
          from { width: 0%; }
          to { width: 100%; }
        }
        @keyframes countUp {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }

        .service-card {
          transform-style: preserve-3d;
          transition: transform 0.2s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .service-card:hover {
          border-color: rgba(0,240,255,0.5);
          box-shadow: 0 30px 90px rgba(0,240,255,0.1), inset 0 1px 0 rgba(255,255,255,0.07);
        }
        .service-card::before {
          content: '';
          position: absolute;
          inset: 0;
          pointer-events: none;
          border-radius: inherit;
          background: linear-gradient(135deg, rgba(0,240,255,0.12), transparent 35%, transparent 65%, rgba(99,102,241,0.07));
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .service-card:hover::before { opacity: 1; }

        .portfolio-card {
          transform-style: preserve-3d;
          transition: transform 0.25s cubic-bezier(0.2,0.8,0.2,1), border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .portfolio-card:hover {
          border-color: rgba(0,240,255,0.45);
          box-shadow: 0 28px 80px rgba(0,240,255,0.09);
        }

        .pricing-card {
          transition: border-color 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
        }
        .pricing-card.expanded {
          border-color: rgba(0,240,255,0.42);
          box-shadow: 0 20px 70px rgba(0,240,255,0.08), inset 0 1px 0 rgba(255,255,255,0.05);
        }

        .shimmer-text {
          background: linear-gradient(90deg, #00F0FF 0%, #ffffff 40%, #8EA7FF 70%, #00F0FF 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }

        .mesh-bg {
          background-image:
            radial-gradient(circle at 15% 20%, rgba(0,240,255,0.1), transparent 28%),
            radial-gradient(circle at 85% 30%, rgba(99,102,241,0.1), transparent 25%),
            linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
          background-size: auto, auto, 44px 44px, 44px 44px;
        }

        .reveal {
          opacity: 0;
          transform: translateY(36px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .hero-enter { opacity: 0; transform: translateY(28px); }
        .hero-enter.in { animation: fadeUp 0.75s ease-out forwards; }

        .dashboard-scan { animation: scan 5.5s linear infinite; }

        .process-line {
          transition: width 0.6s ease;
        }

        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* ══════════════════════════════════════════════════════
          HERO
      ══════════════════════════════════════════════════════ */}
      <section id="top" className="mesh-bg relative min-h-screen border-b border-white/5 px-4 pt-8 pb-20 sm:px-6 lg:pt-12 lg:pb-28 overflow-hidden">
        {/* Particle canvas */}
        <div className="absolute inset-0 overflow-hidden">
          <ParticleCanvas />
        </div>

        {/* Background glows */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-cyan-500/8 blur-3xl" style={{ animation: 'pulseGlow 6s ease-in-out infinite' }} />
          <div className="absolute right-1/4 bottom-1/3 h-80 w-80 rounded-full bg-indigo-500/8 blur-3xl" style={{ animation: 'pulseGlow 8s ease-in-out infinite 2s' }} />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left — headline */}
          <div>
            <div
              className={`hero-enter ${heroIn ? 'in' : ''} mb-5 inline-flex items-center gap-2 rounded-full border border-[#00F0FF]/25 bg-[#00F0FF]/8 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-[#67F6FF]`}
              style={{ animationDelay: '0s' }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#00F0FF] animate-pulse" />
              Digital Engineering · Patna, Bihar
            </div>

            <h1
              className={`hero-enter ${heroIn ? 'in' : ''} max-w-4xl text-5xl font-black leading-[1.03] tracking-tight sm:text-6xl lg:text-[70px]`}
              style={{ animationDelay: '0.1s' }}
            >
              Custom Software, Web &{' '}
              <span className="shimmer-text">Mobile Apps</span>{' '}
              Built for Growth
            </h1>

            <p
              className={`hero-enter ${heroIn ? 'in' : ''} mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg`}
              style={{ animationDelay: '0.2s' }}
            >
              Strategy-led software, beautiful interfaces and dependable infrastructure.
              Starting at <strong className="text-white">₹10,000</strong> — with transparent pricing and full source code ownership.
            </p>

            <div
              className={`hero-enter ${heroIn ? 'in' : ''} mt-8 flex flex-col gap-3 sm:flex-row`}
              style={{ animationDelay: '0.3s' }}
            >
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00F0FF] px-7 py-3.5 text-sm font-black text-[#081019] shadow-[0_0_40px_rgba(0,240,255,0.22)] transition hover:-translate-y-1 hover:bg-white hover:shadow-[0_0_60px_rgba(0,240,255,0.3)]"
              >
                Explore Pricing <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => onOpenQuoteModal('it-solutions')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-bold backdrop-blur-sm transition hover:border-[#00F0FF]/40 hover:bg-[#00F0FF]/8"
              >
                Request a Discovery Call
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-500 hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>

            {/* Stats row */}
            <div
              className={`hero-enter ${heroIn ? 'in' : ''} mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4`}
              style={{ animationDelay: '0.45s' }}
            >
              {[
                { val: '10+', label: 'Core Services' },
                { val: '₹10k', label: 'Site Starts At' },
                { val: '100%', label: 'Source Code' },
                { val: '1:1', label: 'Dedicated PM' },
              ].map(({ val, label }) => (
                <div key={label} className="rounded-2xl border border-white/8 bg-white/[.03] p-4 text-center backdrop-blur-xl">
                  <strong className="block text-xl text-[#00F0FF] sm:text-2xl">{val}</strong>
                  <span className="mt-1 block text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — floating dashboard mockup */}
          <div
            className={`hero-enter ${heroIn ? 'in' : ''} relative mx-auto w-full max-w-[500px] lg:max-w-none`}
            style={{ animationDelay: '0.2s' }}
          >
            <div
              className="absolute -inset-16 rounded-full bg-[#00F0FF]/7 blur-3xl"
              style={{ animation: 'pulseGlow 4s ease-in-out infinite' }}
            />
            <div
              className="relative rounded-[28px] border border-[#00F0FF]/20 bg-white/[.045] p-3 shadow-[0_30px_100px_rgba(0,240,255,0.08)] backdrop-blur-xl"
              style={{ animation: 'float 5s ease-in-out infinite' }}
            >
              {/* Mockup header */}
              <div className="overflow-hidden rounded-[22px] border border-white/8 bg-[#080D16]">
                <div className="flex items-center justify-between border-b border-white/8 px-5 py-3.5">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  </div>
                  <span className="text-[10px] font-bold tracking-widest text-slate-500">BRENTRA BUILD SYSTEM</span>
                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] font-bold text-emerald-400">● LIVE</span>
                </div>

                <div className="grid grid-cols-[52px_1fr] min-h-[300px]">
                  {/* Sidebar icons */}
                  <div className="flex flex-col items-center gap-5 border-r border-white/8 py-6 text-slate-600">
                    <Layers3 className="h-5 w-5 text-[#00F0FF]" />
                    <Code2 className="h-5 w-5 hover:text-slate-400 cursor-pointer transition-colors" />
                    <Database className="h-5 w-5 hover:text-slate-400 cursor-pointer transition-colors" />
                    <Cloud className="h-5 w-5 hover:text-slate-400 cursor-pointer transition-colors" />
                    <ShieldCheck className="h-5 w-5 hover:text-slate-400 cursor-pointer transition-colors" />
                    <BarChart3 className="h-5 w-5 hover:text-slate-400 cursor-pointer transition-colors" />
                  </div>

                  {/* Dashboard content */}
                  <div className="space-y-4 p-5">
                    <div className="h-2 w-20 rounded-full bg-[#00F0FF]/60" />
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-xl border border-[#00F0FF]/12 bg-[#00F0FF]/[.06] p-4">
                        <Cpu className="h-5 w-5 text-[#00F0FF]" />
                        <div className="mt-3 h-2 w-2/3 rounded bg-white/15" />
                        <div className="mt-2 h-1.5 w-1/2 rounded bg-white/8" />
                      </div>
                      <div className="rounded-xl border border-white/8 bg-white/[.025] p-4">
                        <Globe2 className="h-5 w-5 text-indigo-300" />
                        <div className="mt-3 h-2 w-3/4 rounded bg-white/15" />
                        <div className="mt-2 h-1.5 w-1/2 rounded bg-white/8" />
                      </div>
                    </div>
                    {/* Bar chart */}
                    <div className="rounded-xl border border-white/8 bg-white/[.025] p-4">
                      <div className="mb-4 flex justify-between text-[10px] text-slate-500">
                        <span>BUILD PERFORMANCE</span>
                        <span className="text-emerald-400">99.8% UPTIME</span>
                      </div>
                      <div className="flex h-20 items-end gap-1.5">
                        {[38, 54, 43, 72, 62, 88, 76, 94, 82, 100, 91, 108].map((h, i) => (
                          <span
                            key={i}
                            className="flex-1 rounded-t-sm"
                            style={{
                              height: `${h * 0.6}px`,
                              background: `linear-gradient(to top, rgba(0,240,255,0.1), rgba(0,240,255,${i === 11 ? '0.9' : '0.65'}))`,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                    {/* Tech badges */}
                    <div className="flex flex-wrap gap-1.5">
                      {['React', 'Flutter', 'Node.js'].map((t) => (
                        <span key={t} className="rounded-lg border border-[#00F0FF]/15 bg-[#00F0FF]/5 px-2.5 py-1 text-[10px] font-bold text-cyan-300">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div
              className="absolute -bottom-4 -left-4 rounded-2xl border border-[#00F0FF]/20 bg-[#0B0F19]/90 px-4 py-3 backdrop-blur-xl shadow-xl"
              style={{ animation: 'float 4s ease-in-out infinite 1s' }}
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">100% Source Code</div>
                  <div className="text-[10px] text-slate-400">Full ownership on delivery</div>
                </div>
              </div>
            </div>

            <div
              className="absolute -top-4 -right-4 rounded-2xl border border-[#00F0FF]/20 bg-[#0B0F19]/90 px-4 py-3 backdrop-blur-xl shadow-xl"
              style={{ animation: 'float 3.5s ease-in-out infinite 0.5s' }}
            >
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-[#00F0FF] flex-shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white">7-Day Turnaround</div>
                  <div className="text-[10px] text-slate-400">For basic websites</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-500 text-xs animate-bounce">
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <span>↓</span>
        </div>
      </section>

      <main>
        {/* ══════════════════════════════════════════════════════
            SERVICES
        ══════════════════════════════════════════════════════ */}
        <section id="services" className="px-4 py-20 sm:px-6 lg:py-28">
          <div
            ref={servicesReveal.ref}
            className={`reveal mx-auto max-w-7xl ${servicesReveal.visible ? 'visible' : ''}`}
          >
            <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="mb-3 text-xs font-black uppercase tracking-[.24em] text-[#00F0FF]">Our Capabilities</p>
                <h2 className="text-3xl font-black sm:text-5xl">
                  Everything Your Business{' '}
                  <span className="shimmer-text">Needs to Go Digital</span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-slate-400">
                From launch-ready websites to full enterprise platforms — every solution is designed, built and supported as one integrated product.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.title}
                    onMouseMove={handleTilt}
                    onMouseLeave={resetTilt}
                    className="service-card group relative min-h-[280px] overflow-hidden rounded-2xl border border-[#00F0FF]/10 bg-[#101623]/80 p-6 backdrop-blur-xl cursor-default"
                    style={{
                      transitionDelay: `${index * 30}ms`,
                    }}
                  >
                    {/* Glow blob */}
                    <div
                      className={`absolute right-0 top-0 h-36 w-36 rounded-full bg-gradient-to-br ${service.accent} opacity-[.12] blur-3xl transition-opacity group-hover:opacity-[.28]`}
                    />
                    {/* Bottom shine on hover */}
                    <div className="absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                    <div className="relative flex items-start justify-between">
                      <div
                        className="grid h-13 w-13 place-items-center rounded-xl border border-[#00F0FF]/20 bg-[#00F0FF]/10 shadow-[0_0_24px_rgba(0,240,255,0.1)]"
                        style={{ width: 52, height: 52 }}
                      >
                        <Icon className="h-6 w-6 text-[#00F0FF]" />
                      </div>
                      <span className="rounded-full border border-[#00F0FF]/18 bg-[#00F0FF]/6 px-3 py-1 text-xs font-bold text-cyan-200">
                        {service.price}
                      </span>
                    </div>

                    <h3 className="relative mt-6 text-xl font-bold tracking-tight">{service.title}</h3>
                    <p className="relative mt-3 text-sm leading-7 text-slate-400">{service.description}</p>

                    <ul className="relative mt-4 space-y-1.5">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-xs text-slate-400">
                          <Check className="h-3.5 w-3.5 flex-shrink-0 text-[#00F0FF]" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => onOpenQuoteModal('it-solutions')}
                      className="relative mt-5 inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#00F0FF] hover:gap-3 transition-all"
                    >
                      Book Inquiry <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            PRICING
        ══════════════════════════════════════════════════════ */}
        <section id="pricing" className="border-y border-white/5 bg-[#090D15] px-4 py-20 sm:px-6 lg:py-28">
          <div
            ref={pricingReveal.ref}
            className={`reveal mx-auto max-w-5xl ${pricingReveal.visible ? 'visible' : ''}`}
          >
            <div className="text-center mb-10">
              <p className="mb-3 text-xs font-black uppercase tracking-[.24em] text-[#00F0FF]">Official Rate Card</p>
              <h2 className="text-3xl font-black sm:text-5xl">Transparent Pricing & Delivery</h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
                No hidden costs. These are our published rates — scope and final pricing are confirmed after requirements discovery.
              </p>
            </div>

            {/* Price type legend */}
            <div className="flex flex-wrap gap-4 justify-center mb-6 text-xs text-slate-500">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#00F0FF]" /> Fixed Price</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-cyan-300/60" /> Starting Price</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-400" /> Custom Quote</span>
            </div>

            {/* Filter + Search row */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
              <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter pricing plans">
                {filters.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => { setActiveFilter(f); setExpandedPlan(''); }}
                    className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition ${
                      activeFilter === f
                        ? 'border-[#00F0FF] bg-[#00F0FF] text-[#081019]'
                        : 'border-white/10 bg-white/[.03] text-slate-300 hover:border-[#00F0FF]/40'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div className="relative shrink-0">
                <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search services…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-white/[.03] py-2.5 pl-9 pr-4 text-xs text-white placeholder-slate-500 focus:border-[#00F0FF]/40 focus:outline-none sm:w-52"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                    <X className="h-3.5 w-3.5 text-slate-500 hover:text-white" />
                  </button>
                )}
              </div>
            </div>

            {/* Pricing rows */}
            <div className="grid gap-3">
              {filteredPlans.length === 0 && (
                <div className="rounded-2xl border border-white/8 bg-white/[.02] p-8 text-center text-slate-500 text-sm">
                  No plans match your search. <button onClick={() => { setSearchQuery(''); setActiveFilter('All'); }} className="text-[#00F0FF] hover:underline ml-1">Reset filters</button>
                </div>
              )}
              {filteredPlans.map((plan) => {
                const expanded = expandedPlan === plan.id;
                return (
                  <article
                    key={plan.id}
                    className={`pricing-card overflow-hidden rounded-2xl border bg-[#101623]/75 backdrop-blur-xl ${expanded ? 'expanded' : 'border-white/8 hover:border-[#00F0FF]/20'}`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedPlan(expanded ? '' : plan.id)}
                      className="w-full grid grid-cols-[1fr_auto] items-center gap-4 p-5 text-left sm:grid-cols-[auto_1fr_auto_auto] sm:gap-5 sm:p-6"
                      aria-expanded={expanded}
                    >
                      {/* Category + Popular badge */}
                      <div className="hidden sm:flex flex-col items-start gap-1">
                        <span
                          className={`text-[9px] font-black uppercase tracking-[.2em] ${
                            plan.priceType === 'quote' ? 'text-purple-400' :
                            plan.priceType === 'starting' ? 'text-cyan-300' : 'text-[#00F0FF]'
                          }`}
                        >
                          {plan.category}
                        </span>
                        {plan.popular && (
                          <span className="rounded-full bg-[#00F0FF]/15 px-2 py-0.5 text-[9px] font-black text-[#00F0FF] border border-[#00F0FF]/20">
                            Popular
                          </span>
                        )}
                      </div>

                      <div className="min-w-0">
                        <strong className="block text-base sm:text-lg">
                          {plan.title}
                          {plan.pages && (
                            <span className="ml-2 text-xs font-normal text-slate-500">({plan.pages})</span>
                          )}
                        </strong>
                        <span className="mt-0.5 block text-xs text-slate-500 sm:hidden">
                          {plan.category} · {plan.price}
                        </span>
                      </div>

                      <span
                        className={`hidden text-right text-sm font-black sm:block ${
                          plan.priceType === 'quote' ? 'text-purple-300' :
                          plan.priceType === 'starting' ? 'text-cyan-300' : 'text-white'
                        }`}
                      >
                        {plan.price}
                        {plan.priceType === 'starting' && <span className="text-xs font-normal text-slate-500 ml-0.5">+</span>}
                      </span>

                      <ChevronDown
                        className={`h-5 w-5 justify-self-end text-slate-500 transition-transform duration-300 ${expanded ? 'rotate-180 text-[#00F0FF]' : ''}`}
                      />
                    </button>

                    {expanded && (
                      <div className="grid gap-5 border-t border-[#00F0FF]/10 px-5 py-5 sm:grid-cols-[1fr_220px] sm:px-6">
                        <div>
                          <p className="text-sm leading-7 text-slate-400">{plan.description}</p>
                          <div className="mt-4 grid gap-2 sm:grid-cols-2">
                            {plan.deliverables.map((item) => (
                              <div
                                key={item}
                                className="flex items-start gap-2 rounded-lg border border-white/5 bg-white/[.02] px-3 py-2 text-xs text-slate-300"
                              >
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00F0FF]" />
                                {item}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#00F0FF]/12 bg-[#080D16] p-4 shadow-[inset_0_0_30px_rgba(0,240,255,0.025)]">
                          <div>
                            <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-500">
                              Indicative Timeline
                            </span>
                            <div className="mt-1 flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5 text-[#00F0FF]" />
                              <strong className="text-sm">{plan.timeline}</strong>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <button
                              type="button"
                              onClick={() => onOpenQuoteModal('it-solutions')}
                              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#00F0FF] px-4 py-2.5 text-xs font-black text-[#081019] shadow-[0_0_24px_rgba(0,240,255,0.18)] transition hover:bg-white hover:shadow-[0_0_30px_rgba(0,240,255,0.25)]"
                            >
                              Inquire Now <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                            <a
                              href={WHATSAPP_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/8 px-4 py-2.5 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/15"
                            >
                              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp Us
                            </a>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {/* Footer note */}
            <div className="mt-6 rounded-2xl border border-[#00F0FF]/12 bg-[#00F0FF]/[.03] p-5 sm:flex sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <Layers3 className="mt-1 h-5 w-5 shrink-0 text-[#00F0FF]" />
                <div>
                  <strong className="text-sm">Every build includes a production-ready foundation</strong>
                  <p className="mt-1 text-xs leading-6 text-slate-400">
                    Architecture planning, responsive UI, QA testing, deployment support and post-launch monitoring options.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenQuoteModal('it-solutions')}
                className="mt-4 shrink-0 rounded-xl border border-[#00F0FF]/30 bg-[#00F0FF]/5 px-5 py-3 text-xs font-black text-[#00F0FF] transition hover:bg-[#00F0FF]/10 sm:mt-0"
              >
                Get an Exact Quote
              </button>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            HOW IT WORKS — PROCESS TIMELINE
        ══════════════════════════════════════════════════════ */}
        <section className="px-4 py-20 sm:px-6 lg:py-24">
          <div
            ref={processReveal.ref}
            className={`reveal mx-auto max-w-6xl ${processReveal.visible ? 'visible' : ''}`}
          >
            <div className="text-center mb-14">
              <p className="mb-3 text-xs font-black uppercase tracking-[.24em] text-[#00F0FF]">Our Process</p>
              <h2 className="text-3xl font-black sm:text-5xl">How We Build Your Product</h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
                A structured, transparent delivery process from first conversation to live product.
              </p>
            </div>

            {/* Desktop: horizontal timeline */}
            <div className="hidden lg:block">
              <div className="relative">
                {/* Connecting line */}
                <div className="absolute top-8 left-[8%] right-[8%] h-px bg-white/8">
                  <div
                    className="h-full bg-gradient-to-r from-[#00F0FF] via-[#8EA7FF] to-[#A78BFA] transition-all duration-700"
                    style={{ width: `${(activeProcess / (processSteps.length - 1)) * 100}%` }}
                  />
                </div>
                <div className="grid grid-cols-5 gap-6">
                  {processSteps.map((step, i) => {
                    const Icon = step.icon;
                    const isActive = i === activeProcess;
                    const isDone = i < activeProcess;
                    return (
                      <button
                        key={step.label}
                        type="button"
                        onClick={() => setActiveProcess(i)}
                        className="flex flex-col items-center gap-4 text-center group"
                      >
                        <div
                          className={`relative z-10 grid h-16 w-16 place-items-center rounded-2xl border transition-all duration-500 ${
                            isActive
                              ? 'border-[#00F0FF]/50 bg-[#00F0FF]/15 shadow-[0_0_30px_rgba(0,240,255,0.25)]'
                              : isDone
                              ? 'border-[#00F0FF]/30 bg-[#00F0FF]/8'
                              : 'border-white/10 bg-white/[.03]'
                          }`}
                        >
                          <Icon className={`h-7 w-7 transition-colors ${isActive ? 'text-[#00F0FF]' : isDone ? 'text-[#00F0FF]/70' : 'text-slate-500 group-hover:text-slate-300'}`} />
                          <span
                            className={`absolute -top-2 -right-2 h-5 w-5 rounded-full border text-[9px] font-black flex items-center justify-center transition-all ${
                              isDone ? 'border-[#00F0FF]/30 bg-[#00F0FF]/15 text-[#00F0FF]' : 'border-white/10 bg-[#0B0F19] text-slate-500'
                            }`}
                          >
                            {String(i + 1).padStart(2, '0')}
                          </span>
                        </div>
                        <div>
                          <p className={`text-sm font-black transition-colors ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>
                            {step.label}
                          </p>
                          <p className={`mt-1 text-xs leading-5 text-slate-500 transition-all max-h-0 overflow-hidden ${isActive ? 'max-h-16 text-slate-400' : ''}`}>
                            {step.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
              {/* Active step description */}
              <div className="mt-10 rounded-2xl border border-[#00F0FF]/15 bg-[#00F0FF]/[.04] p-6 text-center">
                <p className="text-sm leading-7 text-slate-300">{processSteps[activeProcess].desc}</p>
              </div>
            </div>

            {/* Mobile: vertical timeline */}
            <div className="lg:hidden space-y-4">
              {processSteps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.label}
                    className="flex gap-4 rounded-2xl border border-white/8 bg-white/[.02] p-5"
                  >
                    <div className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl border border-[#00F0FF]/20 bg-[#00F0FF]/10">
                      <Icon className="h-5 w-5 text-[#00F0FF]" />
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-[#00F0FF]">0{i + 1}</span>
                      <h3 className="mt-0.5 text-base font-bold">{step.label}</h3>
                      <p className="mt-1 text-xs leading-6 text-slate-400">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            PORTFOLIO
        ══════════════════════════════════════════════════════ */}
        <section id="portfolio" className="border-t border-white/5 bg-[#090D15] px-4 py-20 sm:px-6 lg:py-28">
          <div
            ref={portfolioReveal.ref}
            className={`reveal mx-auto max-w-7xl ${portfolioReveal.visible ? 'visible' : ''}`}
          >
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end mb-12">
              <div>
                <p className="mb-3 text-xs font-black uppercase tracking-[.24em] text-[#00F0FF]">Repository Showcase</p>
                <h2 className="text-3xl font-black sm:text-5xl">Engineered to Prove.</h2>
              </div>
              <a
                href="https://github.com/topics/software-development"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#00F0FF] hover:gap-3 transition-all"
              >
                Explore More <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {portfolio.map((project, i) => (
                <article
                  key={project.title}
                  onMouseMove={handleTilt}
                  onMouseLeave={resetTilt}
                  className="portfolio-card group overflow-hidden rounded-2xl border border-[#00F0FF]/10 bg-[#101623]/80 backdrop-blur-xl"
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  {/* Project preview */}
                  <div className={`relative h-48 overflow-hidden bg-gradient-to-br ${project.gradient}`}>
                    <div
                      className="dashboard-scan absolute left-6 right-6 top-0 h-20 blur-sm"
                      style={{ background: `linear-gradient(to bottom, transparent, ${project.scanColor}, transparent)` }}
                    />
                    {/* Mockup window bar */}
                    <div className="relative mx-4 mt-4 overflow-hidden rounded-xl border border-white/8 bg-[#080D16]/90">
                      <div className="flex items-center gap-1.5 border-b border-white/8 px-4 py-2.5">
                        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                        <span className="h-2 w-2 rounded-full bg-[#ffbd2e]" />
                        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                        <span className="ml-3 text-[9px] font-bold tracking-widest text-slate-600">BENTRA · LIVE PROJECT</span>
                      </div>
                      <div className="p-3 space-y-2">
                        <div className="h-1.5 w-3/4 rounded bg-[#00F0FF]/30" />
                        <div className="grid grid-cols-3 gap-1.5">
                          {[1, 2, 3].map((x) => (
                            <div key={x} className="h-10 rounded-lg bg-white/5 border border-white/5" />
                          ))}
                        </div>
                        <div className="h-1.5 w-1/2 rounded bg-white/10" />
                      </div>
                    </div>
                    {/* Emoji badge */}
                    <div className="absolute bottom-3 right-4 rounded-xl border border-white/10 bg-black/40 px-2.5 py-1.5 text-lg backdrop-blur-sm">
                      {project.emoji}
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-[10px] font-black uppercase tracking-[.18em] text-[#00F0FF]">{project.type}</p>
                    <h3 className="mt-2 text-xl font-bold">{project.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-400">{project.result}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/8 bg-white/[.04] px-2.5 py-1 text-[10px] font-bold text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 flex items-center justify-between border-t border-white/7 pt-4 text-xs font-black text-slate-300 transition group-hover:text-[#00F0FF]"
                    >
                      View Live Project / Repository <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            CLIENT TRUST
        ══════════════════════════════════════════════════════ */}
        <section className="px-4 py-16 sm:px-6">
          <div
            ref={trustReveal.ref}
            className={`reveal mx-auto max-w-7xl ${trustReveal.visible ? 'visible' : ''}`}
          >
            {/* Tech stack */}
            <div className="text-center mb-10">
              <p className="text-xs font-black uppercase tracking-[.24em] text-slate-500">Trusted Technology Stack</p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-white/9 bg-white/[.025] px-5 py-3 text-sm font-bold text-slate-300 hover:border-[#00F0FF]/30 hover:text-white transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Trust metrics */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6">
              {[
                { icon: Rocket, val: '50+', label: 'Projects Delivered', color: '#00F0FF' },
                { icon: Users, val: '30+', label: 'Happy Clients', color: '#8EA7FF' },
                { icon: Star, val: '5★', label: 'Client Rating', color: '#FCD34D' },
                { icon: ShieldCheck, val: '100%', label: 'Source Code Owned', color: '#34D399' },
              ].map(({ icon: Icon, val, label, color }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/8 bg-white/[.02] p-6 text-center hover:border-[#00F0FF]/20 transition-colors"
                >
                  <Icon className="mx-auto h-6 w-6 mb-3" style={{ color }} />
                  <strong className="block text-3xl font-black" style={{ color }}>{val}</strong>
                  <span className="mt-1 block text-xs text-slate-500">{label}</span>
                </div>
              ))}
            </div>

            {/* Industries */}
            <div className="mt-8 rounded-2xl border border-white/8 bg-white/[.015] p-6">
              <p className="text-xs font-black uppercase tracking-[.2em] text-slate-500 text-center mb-5">Industries Served</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {[
                  '🏗️ Construction & Real Estate',
                  '🛒 E-Commerce & Retail',
                  '🏥 Healthcare',
                  '🎓 Education & EdTech',
                  '🍽️ Food & Hospitality',
                  '🚚 Logistics & Transport',
                  '🏭 Manufacturing',
                  '💼 Professional Services',
                ].map((ind) => (
                  <span
                    key={ind}
                    className="rounded-xl border border-white/8 bg-white/[.03] px-4 py-2 text-xs text-slate-300 hover:border-[#00F0FF]/25 hover:text-white transition-colors"
                  >
                    {ind}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            CINEMATIC CTA
        ══════════════════════════════════════════════════════ */}
        <section id="contact" className="relative px-4 py-24 sm:px-6 overflow-hidden">
          <div className="absolute inset-0 opacity-50">
            <ParticleCanvas />
          </div>
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00F0FF]/5 blur-3xl" style={{ animation: 'pulseGlow 6s ease-in-out infinite' }} />
          </div>

          <div
            ref={ctaReveal.ref}
            className={`reveal relative mx-auto max-w-4xl ${ctaReveal.visible ? 'visible' : ''}`}
          >
            <div className="overflow-hidden rounded-[32px] border border-[#00F0FF]/20 bg-gradient-to-br from-[#00F0FF]/8 via-white/[.025] to-indigo-500/8 p-8 text-center backdrop-blur-xl sm:p-14 shadow-[0_40px_120px_rgba(0,240,255,0.08)]">
              {/* Logo */}
              <div
                className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-2xl border border-[#00F0FF]/30 bg-[#00F0FF]/10"
                style={{ animation: 'float 4s ease-in-out infinite' }}
              >
                <Code2 className="h-8 w-8 text-[#00F0FF]" />
              </div>

              <p className="text-xs font-black uppercase tracking-[.28em] text-[#00F0FF]">Start a Project</p>
              <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">
                Let's Build Something That{' '}
                <span className="shimmer-text">Moves Your Business Forward</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-slate-400">
                Book a discovery call with our Patna technology team. We'll help you scope the right solution, timeline and budget — with transparent published pricing.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00F0FF] px-7 py-4 text-sm font-black text-[#081019] shadow-[0_0_40px_rgba(0,240,255,0.25)] transition hover:-translate-y-1 hover:bg-white"
                >
                  <MessageCircle className="h-5 w-5" /> WhatsApp Us Now
                </a>
                <button
                  type="button"
                  onClick={() => onOpenQuoteModal('it-solutions')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-7 py-4 text-sm font-bold backdrop-blur-sm transition hover:border-[#00F0FF]/40 hover:bg-[#00F0FF]/8"
                >
                  Request Project Quote
                </button>
                <a
                  href="tel:+919065296294"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/8 px-7 py-4 text-sm font-bold text-emerald-300 transition hover:bg-emerald-500/15"
                >
                  <Phone className="h-5 w-5" /> 9065296294
                </a>
              </div>

              {/* Contact details */}
              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 max-w-2xl mx-auto">
                {[
                  { icon: '📍', label: 'Office', val: 'Preven Vila, Flat 34, New Khajoorbana, Patna – 800006' },
                  { icon: '📞', label: 'Phone', val: '+91 90652 96294' },
                  { icon: '🕐', label: 'Hours', val: 'Mon–Sun: 8AM – 9PM IST' },
                ].map((c) => (
                  <div key={c.label} className="rounded-xl border border-white/8 bg-white/[.02] p-4 text-center">
                    <span className="text-xl block mb-1">{c.icon}</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-1">{c.label}</span>
                    <span className="text-xs text-slate-300">{c.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ══════════════════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════════════════ */}
      <footer className="border-t border-white/7 px-4 py-12 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl border border-[#00F0FF]/20 bg-[#00F0FF]/8">
                <Code2 className="h-5 w-5 text-[#00F0FF]" />
              </div>
              <div>
                <strong className="block text-sm font-black tracking-[.14em]">BRENTRA VENTURES</strong>
                <span className="text-[9px] font-black tracking-[.24em] text-[#00F0FF]">IT SOLUTIONS & SOFTWARE</span>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-500">
              Custom software, digital products and IT infrastructure for ambitious businesses across Bihar and India.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-[.18em] text-slate-300">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {['Website Development', 'E-Commerce', 'Mobile Apps', 'ERP / CRM', 'IT Infrastructure'].map((s) => (
                <li key={s}>
                  <a href="#services" className="text-sm text-slate-500 hover:text-[#00F0FF] transition-colors">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-[.18em] text-slate-300">Office</h3>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              Preven Vila, Flat 34<br />
              New Khajoorbana<br />
              Patna, Bihar – 800006
            </p>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-[.18em] text-slate-300">Direct Contact</h3>
            <a href="tel:+919065296294" className="mt-4 flex items-center gap-2 text-sm font-bold text-white hover:text-[#00F0FF] transition-colors">
              <Phone className="h-4 w-4 text-[#00F0FF]" /> +91 90652 96294
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-2 text-sm text-slate-400 hover:text-[#00F0FF] transition-colors">
              <MessageCircle className="h-4 w-4 text-emerald-400" /> WhatsApp Support
            </a>
            <div className="mt-4 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-slate-500">Mon–Sun: 8AM – 9PM IST</span>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-2 border-t border-white/7 pt-6 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Brentra Ventures Private Limited. All rights reserved.</span>
          <span>Software · Mobile · Cloud · Infrastructure</span>
        </div>
      </footer>

      {/* ══════════════════════════════════════════════════════
          FLOATING WHATSAPP BUTTON
      ══════════════════════════════════════════════════════ */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full border border-white/20 bg-[#25D366] text-white shadow-[0_8px_32px_rgba(37,211,102,0.4)] transition hover:scale-110 hover:bg-[#1EBE5A] hover:shadow-[0_12px_40px_rgba(37,211,102,0.5)] sm:bottom-8 sm:right-8"
      >
        <MessageCircle className="h-6 w-6" />
        <span className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full border-2 border-[#0B0F19] bg-[#00F0FF]" />
      </a>
    </div>
  );
};

export default ITSolutionsPage;
