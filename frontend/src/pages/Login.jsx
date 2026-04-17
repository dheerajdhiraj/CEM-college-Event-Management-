import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ChevronRight, Sparkles, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password);
      navigate(`/${user.role}-dashboard`);
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper flex items-center justify-center p-6" style={{ minHeight: '100vh', background: 'var(--bg-page)' }}>

      {/* Background blobs */}
      <div className="blob" style={{ width: 600, height: 600, top: '-20%', left: '-15%', background: 'radial-gradient(circle, rgba(79,70,229,0.10) 0%, transparent 70%)' }} />
      <div className="blob" style={{ width: 500, height: 500, bottom: '-15%', right: '-10%', background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)' }} />

      <div className="w-full relative z-10 flex flex-col lg:flex-row items-center justify-center gap-16" style={{ maxWidth: 960 }}>

        {/* Left — Brand panel */}
        <div className="hidden lg:flex flex-col justify-center flex-1" style={{ maxWidth: 380 }}>
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--primary), var(--violet))', boxShadow: 'var(--shadow-brand-sm)' }}>
              <Sparkles size={20} className="text-white" />
            </div>
            <span className="text-xl font-black gradient-text" style={{ fontFamily: 'var(--font-display)' }}>CEMS</span>
          </div>

          <h2 className="mb-4" style={{ fontSize: '2.25rem', letterSpacing: '-0.04em' }}>
            Welcome back.
          </h2>
          <p className="text-base leading-relaxed mb-10" style={{ color: 'var(--text-secondary)' }}>
            Log in to access your personalized dashboard — whether you're discovering events, managing them, or governing the platform.
          </p>

          <div className="flex flex-col gap-4">
            {[
              { icon: '🎓', text: 'Students track events and download certificates' },
              { icon: '🗂️', text: 'Organizers manage events and attendance' },
              { icon: '🛡️', text: 'Admins approve events and manage users' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-xl leading-none mt-0.5">{item.icon}</span>
                <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Form card */}
        <div className="w-full flex-1" style={{ maxWidth: 440 }}>
          <div
            className="bg-white rounded-3xl p-8 md:p-10"
            style={{ boxShadow: 'var(--shadow-2xl)', border: '1px solid var(--border)' }}
          >
            {/* Mobile brand */}
            <div className="flex lg:hidden items-center gap-2 mb-8">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--primary), var(--violet))' }}>
                <Sparkles size={15} className="text-white" />
              </div>
              <span className="font-black gradient-text text-base" style={{ fontFamily: 'var(--font-display)' }}>CEMS</span>
            </div>

            <h3 className="font-black mb-1" style={{ fontSize: '1.625rem', letterSpacing: '-0.03em' }}>Sign in</h3>
            <p className="text-sm mb-8" style={{ color: 'var(--text-muted)' }}>
              New to CEMS?{' '}
              <Link to="/register" className="font-bold transition-colors" style={{ color: 'var(--primary)' }}>
                Create a free account →
              </Link>
            </p>

            {error && (
              <div className="mb-6 p-4 rounded-xl text-sm font-medium flex items-center gap-2" style={{ background: 'var(--danger-light)', color: 'var(--danger)', border: '1px solid rgba(220,38,38,0.15)' }}>
                <span>⚠️</span> {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="flex flex-col gap-5">
              {/* Email */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Email address</label>
                <div className="relative">
                  <Mail size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@university.edu"
                    className="input-field"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Password</label>
                  <a href="#" className="text-xs font-semibold transition-colors" style={{ color: 'var(--primary)' }}>Forgot password?</a>
                </div>
                <div className="relative">
                  <Lock size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="input-field"
                    style={{ paddingRight: '3rem' }}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full mt-2 text-base"
                style={{ opacity: loading ? 0.7 : 1 }}
              >
                {loading ? 'Signing in…' : 'Sign in to CEMS'}
                {!loading && <ChevronRight size={18} />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
