import React from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar, Users, Award, ChevronRight, Zap, Target,
  LayoutDashboard, ShieldCheck, ArrowRight, FileText,
  CheckCircle, Star, TrendingUp, Sparkles, Globe, 
  Layers, MousePointer2, ZapOff
} from 'lucide-react';

const stats = [
  { label: 'Platform Readiness', value: '100%' },
  { label: 'Early Adopters', value: '250+' },
  { label: 'Active Universities', value: '12' },
  { label: 'Uptime', value: '99.9%' },
];

const bentoFeatures = [
  {
    title: 'Smart Discovery',
    desc: 'AI-driven event matching for student interests.',
    icon: Target,
    color: 'var(--primary)',
    bg: 'var(--primary-xlight)',
    span: 'col-span-12 md:col-span-8',
    image: 'https://images.unsplash.com/photo-1540575861501-7c00117fcb9a?q=80&w=1200'
  },
  {
    title: 'Instant PDF',
    desc: 'Verified certificates generated in seconds.',
    icon: FileText,
    color: 'var(--success)',
    bg: 'var(--success-light)',
    span: 'col-span-12 md:col-span-4'
  },
  {
    title: 'Real-time Stats',
    desc: 'Live tracking of campus engagement.',
    icon: TrendingUp,
    color: 'var(--info)',
    bg: 'var(--info-light)',
    span: 'col-span-12 md:col-span-4'
  },
  {
    title: 'Admin Command',
    desc: 'Full governance and role management panel.',
    icon: ShieldCheck,
    color: 'var(--violet)',
    bg: 'var(--violet-light)',
    span: 'col-span-12 md:col-span-8',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200'
  }
];

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden" style={{ background: '#fff' }}>
      
      {/* ── HERO SECTION ──────────────────────────────── */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Mesh Gradient Background */}
        <div className="absolute inset-0 -z-10 bg-white">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-100 rounded-full mix-blend-multiply filter blur-[120px] opacity-70 animate-pulse" />
          <div className="absolute -bottom-20 right-1/4 w-[600px] h-[600px] bg-violet-100 rounded-full mix-blend-multiply filter blur-[130px] opacity-60 animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <div className="container relative z-10 text-center">
          <div className="ani-slide-up ani-d1 mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-100 bg-indigo-50/50 backdrop-blur-sm">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500 shadow-sm shadow-indigo-200">
              <Zap size={10} className="text-white fill-current" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">CEM v1.0 — Ready for Launch</span>
            <ChevronRight size={14} className="text-indigo-400" />
          </div>

          <h1 className="ani-slide-up ani-d2 mx-auto mb-8 text-6xl md:text-8xl font-black tracking-tight" style={{ maxWidth: '900px', lineHeight: 0.9 }}>
            Elevate Your <span className="gradient-text">Campus Experience</span>
          </h1>

          <p className="ani-slide-up ani-d3 mx-auto mb-12 text-lg md:text-xl text-gray-500 max-w-2xl leading-relaxed font-medium">
            CEM unifies the university event lifecycle — from discovery to verified certificates — on a single, high-performance platform.
          </p>

          <div className="ani-slide-up ani-d4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="btn btn-primary px-10 text-lg shadow-2xl hover:shadow-indigo-200">
              Get Started Free
              <ArrowRight size={20} />
            </Link>
            <Link to="/login" className="px-8 py-4 text-gray-900 font-bold hover:bg-gray-50 rounded-full transition-all border border-transparent hover:border-gray-100">
              Platform Demo
            </Link>
          </div>

          {/* User avatars social proof */}
          <div className="ani-fade-in ani-d6 mt-16 flex flex-col items-center gap-4">
             <div className="flex -space-x-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" className="w-10 h-10 rounded-full border-2 border-white ring-1 ring-gray-100 shadow-sm" />
              ))}
            </div>
            <p className="text-sm font-bold text-gray-400">Trusted by <span className="text-gray-900">250+ university organizers</span> worldwide</p>
          </div>
        </div>
      </section>

      {/* ── BENTO FEATURES ────────────────────────────── */}
      <section id="features" className="py-24 bg-gray-50/50">
        <div className="container">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-4">One platform. All your events.</h2>
            <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto">CEM is designed for students who want to participate and organizers who want to excel.</p>
          </div>

          <div className="bento-grid">
            {bentoFeatures.map((f, i) => (
              <div key={i} className={`${f.span} bento-card flex flex-col justify-between group`}>
                <div>
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110" style={{ background: f.bg }}>
                    <f.icon size={24} style={{ color: f.color }} />
                  </div>
                  <h3 className="text-2xl font-black mb-2 tracking-tight">{f.title}</h3>
                  <p className="text-gray-500 font-medium">{f.desc}</p>
                </div>
                {f.image && (
                  <div className="mt-8 rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
                    <img src={f.image} alt={f.title} className="w-full h-48 object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATISTICS STRIP ──────────────────────────── */}
      <section className="py-20 border-y border-gray-100 bg-white">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl font-black tracking-tighter gradient-text-animate mb-2">{s.value}</div>
                <div className="text-sm font-bold text-gray-400 uppercase tracking-widest">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ────────────────────────────────── */}
      <section className="py-24">
        <div className="container px-4">
          <div className="relative overflow-hidden rounded-[40px] bg-gray-900 px-8 py-20 text-center md:px-12 md:py-32">
            {/* Mesh gradient inside CTA */}
            <div className="absolute top-0 left-0 w-full h-full -z-10">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/20 rounded-full filter blur-[120px]" />
              <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-violet-600/20 rounded-full filter blur-[100px]" />
            </div>

            <h2 className="text-4xl md:text-7xl font-black text-white tracking-tight mb-8 max-w-4xl mx-auto leading-[0.95]">
              Ready to launch your campus event?
            </h2>
            <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
              Join the future of college event management today. Completely free to start.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/register" className="btn btn-primary px-10 h-[60px] text-lg">
                Create Account
                <ArrowRight size={20} />
              </Link>
              <Link to="/login" className="text-white font-bold hover:text-indigo-400 transition-colors">
                Contact Sales →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────── */}
      <footer className="py-12 border-t border-gray-100">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--primary), var(--violet))' }}>
              <Sparkles size={16} className="text-white" />
            </div>
            <span className="text-xl font-black tracking-tighter" style={{ fontFamily: 'var(--font-display)' }}>CEM</span>
          </div>
          
          <div className="flex gap-8 text-sm font-bold text-gray-400 uppercase tracking-widest">
            <Link to="/" className="hover:text-gray-900 transition-colors">Twitter</Link>
            <Link to="/" className="hover:text-gray-900 transition-colors">LinkedIn</Link>
            <Link to="/" className="hover:text-gray-900 transition-colors">Status</Link>
          </div>

          <p className="text-sm font-bold text-gray-400">
            © 2025 CEM. All rights Reserved.
          </p>
        </div>
      </footer>

    </div>
  );
};

export default Home;

