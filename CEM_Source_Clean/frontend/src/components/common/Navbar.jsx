import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, LogIn, Menu, X, ArrowRight } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const links = [
    { label: 'Products', to: '/#features' },
    { label: 'Events', to: '/events' },
    { label: 'Dashboard', to: '/login' },
  ];

  const isActive = (to) => location.pathname === to;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-4'
            : 'py-6'
        }`}
      >
        <div className="container px-4">
          <div 
            className={`flex items-center justify-between gap-8 px-6 transition-all duration-500 h-16 rounded-2xl ${
              scrolled
                ? 'bg-white/80 backdrop-blur-xl border border-white/50 shadow-lg'
                : 'bg-transparent'
            }`}
          >
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                style={{ background: 'linear-gradient(135deg, var(--primary), var(--violet))', boxShadow: 'var(--shadow-brand-sm)' }}
              >
                <Sparkles size={18} className="text-white" />
              </div>
              <span
                className="text-xl font-black tracking-tighter"
                style={{ 
                  fontFamily: 'var(--font-display)', 
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.04em'
                }}
              >
                CEM
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1">
              {links.map((l) => (
                <Link
                  key={l.label}
                  to={l.to}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                    isActive(l.to)
                      ? 'text-indigo-600'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/50'
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </div>

            {/* Desktop Auth */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <Link
                to="/login"
                className="text-sm font-bold text-gray-600 hover:text-gray-900 px-4 py-2 rounded-xl transition-all"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="btn btn-primary text-sm px-6"
                style={{ 
                  minHeight: '44px', 
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-brand-sm)'
                }}
              >
                Get Started
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="lg:hidden p-2 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-400 ease-in-out lg:hidden ${
          mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div 
          className="absolute inset-x-4 top-24 origin-top bg-white/95 backdrop-blur-2xl border border-gray-100 rounded-3xl shadow-2xl p-6 flex flex-col gap-2 transition-transform duration-400"
          style={{ transform: mobileOpen ? 'scale(1)' : 'scale(0.95)' }}
        >
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              className="px-4 py-3 rounded-2xl text-base font-bold text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
            >
              {l.label}
            </Link>
          ))}
          <div className="h-px bg-gray-100 my-2" />
          <Link to="/login" className="px-4 py-3 rounded-2xl text-base font-bold text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-all flex items-center gap-2">
            <LogIn size={18} /> Log in
          </Link>
          <Link 
            to="/register" 
            className="btn btn-primary w-full mt-2" 
            style={{ borderRadius: 'var(--radius-xl)', minHeight: '52px' }}
          >
            Get Started
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;

