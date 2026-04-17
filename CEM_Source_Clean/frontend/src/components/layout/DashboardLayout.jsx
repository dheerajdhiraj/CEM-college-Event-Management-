import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Calendar, LogOut, PlusCircle,
  ShieldCheck, Menu, X, Sparkles, User
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const menuConfig = {
  student: [
    { name: 'Discover Events', icon: LayoutDashboard, path: '/student-dashboard' },
    { name: 'My Registrations', icon: Calendar, path: '/student-dashboard/registrations' },
  ],
  organizer: [
    { name: 'My Events', icon: LayoutDashboard, path: '/organizer-dashboard' },
    { name: 'Create Event', icon: PlusCircle, path: '/organizer-dashboard/create' },
  ],
  admin: [
    { name: 'Control Panel', icon: ShieldCheck, path: '/admin-dashboard' },
  ],
};

const roleColors = {
  student:   { bg: 'var(--primary-xlight)',   text: 'var(--primary)',   dot: 'var(--primary)' },
  organizer: { bg: 'var(--violet-light)',      text: 'var(--violet)',    dot: 'var(--violet)' },
  admin:     { bg: 'var(--success-light)',     text: 'var(--success)',   dot: 'var(--success)' },
};

const Sidebar = ({ role, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const items = menuConfig[role] ?? [];
  const rc = roleColors[role] ?? roleColors.student;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div
      className="flex flex-col h-full"
      style={{ background: '#fff', borderRight: '1px solid var(--border)' }}
    >
      {/* Brand */}
      <div className="flex items-center justify-between px-6 py-6">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div
            className="w-10 h-10 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-lg"
            style={{ background: 'linear-gradient(135deg, var(--primary), var(--violet))', boxShadow: 'var(--shadow-brand-sm)' }}
          >
            <Sparkles size={18} className="text-white" />
          </div>
          <span
            className="text-xl font-black tracking-tighter"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
          >
            CEM
          </span>
        </Link>
        {onClose && (
          <button onClick={onClose} className="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors" style={{ color: 'var(--text-secondary)' }}>
            <X size={20} />
          </button>
        )}
      </div>

      {/* User profile card */}
      <div className="px-4 mb-6">
        <div
          className="p-4 rounded-[2rem] border border-gray-100 bg-gray-50/50"
        >
          <div className="flex items-center gap-3">
             <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-black shrink-0 shadow-sm"
              style={{ background: rc.bg, color: rc.text, fontFamily: 'var(--font-display)' }}
            >
              {user?.name?.[0]?.toUpperCase() ?? <User size={16} />}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-black truncate" style={{ color: 'var(--text-primary)' }}>{user?.name}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: rc.dot }} />
                <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: rc.text }}>{role}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-grow px-4 flex flex-col gap-1">
        {items.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onClose}
              className="flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold text-sm transition-all duration-300 group"
              style={{
                background: active ? rc.bg : 'transparent',
                color: active ? rc.text : 'var(--text-secondary)',
              }}
            >
              <item.icon
                size={20}
                className={`transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`}
                style={{ color: active ? rc.text : 'var(--gray-400)' }}
              />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-4 pb-8 mt-auto">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-4 rounded-2xl text-sm font-bold transition-all duration-300 hover:bg-red-50 hover:text-red-500 text-gray-400"
        >
          <LogOut size={20} />
          Sign out
        </button>
      </div>
    </div>
  );
};


const DashboardLayout = ({ children, role }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  const rc = roleColors[role] ?? roleColors.student;

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--gray-50)' }}>

      {/* Desktop sidebar */}
      <aside
        className="hidden lg:flex flex-col shrink-0"
        style={{ width: 260, borderRight: '1px solid var(--border)' }}
      >
        <Sidebar role={role} />
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)' }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile sidebar drawer */}
      <aside
        className="fixed inset-y-0 left-0 z-50 flex flex-col lg:hidden transition-transform duration-300"
        style={{
          width: 280,
          transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
        }}
      >
        <Sidebar role={role} onClose={() => setSidebarOpen(false)} />
      </aside>

      {/* Main area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">

        {/* Topbar */}
        <header
          className="shrink-0 flex items-center justify-between px-6 py-4"
          style={{
            background: 'white',
            borderBottom: '1px solid var(--border)',
            height: 64,
          }}
        >
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden p-2 rounded-xl transition-colors"
              style={{ background: 'var(--gray-100)', color: 'var(--text-primary)' }}
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>CEMS Dashboard</p>
              <p className="text-base font-black" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
                Welcome back, {user?.name?.split(' ')[0]}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span
              className="badge hidden sm:inline-flex capitalize"
              style={{ background: rc.bg, color: rc.text }}
            >
              {role}
            </span>
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-black"
              style={{ background: rc.bg, color: rc.text, fontFamily: 'var(--font-display)' }}
            >
              {user?.name?.[0]?.toUpperCase()}
            </div>
          </div>
        </header>

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto" style={{ padding: '2.5rem 2rem' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
