import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, GraduationCap, ChevronRight, Sparkles, Eye, EyeOff, Building2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const roles = [
  {
    id: 'student',
    label: 'Student',
    emoji: '🎓',
    desc: 'Discover and register for events',
  },
  {
    id: 'organizer',
    label: 'Organizer',
    emoji: '🗂️',
    desc: 'Create and manage your events',
  },
  {
    id: 'admin',
    label: 'Admin',
    emoji: '🛡️',
    desc: 'Platform governance and oversight',
  },
];

const Register = () => {
  const [role, setRole] = useState('student');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    department: '',
    batch: '',
    clubName: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match. Please check and try again.');
    }
    if (formData.password.length < 6) {
      return setError('Password must be at least 6 characters.');
    }
    setLoading(true);
    try {
      await register({ ...formData, role });
      navigate(`/${role}-dashboard`);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = 'input-field';

  return (
    <div className="page-wrapper flex items-start justify-center p-6 py-12" style={{ minHeight: '100vh', background: 'var(--bg-page)' }}>

      {/* Background blobs */}
      <div className="blob" style={{ width: 600, height: 600, top: '-10%', left: '-15%', background: 'radial-gradient(circle, rgba(79,70,229,0.10) 0%, transparent 70%)' }} />
      <div className="blob" style={{ width: 500, height: 500, bottom: '-10%', right: '-10%', background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)' }} />

      <div className="w-full relative z-10" style={{ maxWidth: 560 }}>
        {/* Card */}
        <div
          className="bg-white rounded-3xl p-8 md:p-10"
          style={{ boxShadow: 'var(--shadow-2xl)', border: '1px solid var(--border)' }}
        >
          {/* Logo */}
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--primary), var(--violet))' }}>
              <Sparkles size={15} className="text-white" />
            </div>
            <span className="font-black gradient-text text-base" style={{ fontFamily: 'var(--font-display)' }}>CEMS</span>
          </div>

          <h3 className="font-black mb-1" style={{ fontSize: '1.625rem', letterSpacing: '-0.03em' }}>Create your account</h3>
          <p className="text-sm mb-8" style={{ color: 'var(--text-muted)' }}>
            Already a member?{' '}
            <Link to="/login" className="font-bold transition-colors" style={{ color: 'var(--primary)' }}>
              Sign in →
            </Link>
          </p>

          {error && (
            <div className="mb-6 p-4 rounded-xl text-sm font-medium flex items-center gap-2" style={{ background: 'var(--danger-light)', color: 'var(--danger)', border: '1px solid rgba(220,38,38,0.15)' }}>
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="flex flex-col gap-6">

            {/* Role Selector */}
            <div className="flex flex-col gap-3">
              <label className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>I am joining as a…</label>
              <div className="grid grid-cols-3 gap-3">
                {roles.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRole(r.id)}
                    className="flex flex-col items-center gap-1.5 p-4 rounded-2xl border-2 text-center transition-all duration-200"
                    style={{
                      borderColor: role === r.id ? 'var(--primary)' : 'var(--border)',
                      background: role === r.id ? 'var(--primary-xlight)' : 'var(--gray-50)',
                      transform: role === r.id ? 'scale(1.02)' : 'scale(1)',
                    }}
                  >
                    <span className="text-2xl leading-none">{r.emoji}</span>
                    <span
                      className="text-xs font-bold"
                      style={{ color: role === r.id ? 'var(--primary)' : 'var(--text-secondary)' }}
                    >
                      {r.label}
                    </span>
                  </button>
                ))}
              </div>
              {role && (
                <p className="text-xs font-medium text-center" style={{ color: 'var(--text-muted)' }}>
                  {roles.find(r => r.id === role)?.desc}
                </p>
              )}
            </div>

            {/* Name + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Full Name</label>
                <div className="relative">
                  <User size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" className={inputClass} required />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Email Address</label>
                <div className="relative">
                  <Mail size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@university.edu" className={inputClass} required />
                </div>
              </div>
            </div>

            {/* Role-specific fields */}
            {role === 'student' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Department</label>
                  <div className="relative">
                    <Building2 size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                    <input type="text" name="department" value={formData.department} onChange={handleChange} placeholder="Computer Science" className={inputClass} required />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Batch / Year</label>
                  <input type="text" name="batch" value={formData.batch} onChange={handleChange} placeholder="2024" className={`${inputClass} input-field-no-icon`} style={{ paddingLeft: '1rem' }} required />
                </div>
              </div>
            )}

            {role === 'organizer' && (
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Club / Organization Name</label>
                <div className="relative">
                  <GraduationCap size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input type="text" name="clubName" value={formData.clubName} onChange={handleChange} placeholder="Technical Society" className={inputClass} required />
                </div>
              </div>
            )}

            {/* Password + Confirm */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Password</label>
                <div className="relative">
                  <Lock size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Min. 6 characters"
                    className={inputClass}
                    style={{ paddingRight: '3rem' }}
                    required
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1" style={{ color: 'var(--text-muted)' }}>
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Confirm Password</label>
                <div className="relative">
                  <Lock size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className={inputClass}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full text-base mt-1"
              style={{ opacity: loading ? 0.7 : 1 }}
            >
              {loading ? 'Creating account…' : 'Create Account'}
              {!loading && <ChevronRight size={18} />}
            </button>

            <p className="text-center text-xs" style={{ color: 'var(--text-muted)' }}>
              By registering, you agree to CEMS's terms of service and privacy policy.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
