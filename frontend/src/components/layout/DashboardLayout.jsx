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
      className="flex flex-col h-full overflow-hidden"
      style={{ background: '#fff' }}
    >
      {/* Brand Section — Modern Capsule */}
      <div className="px-6 py-10">
        <Link to="/" className="flex items-center gap-3 group">
          <div
            className="w-11 h-11 rounded-[1.25rem] flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-xl"
            style={{ 
              background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', 
              boxShadow: '0 10px 25px -5px rgba(79, 70, 229, 0.4)' 
            }}
          >
            <Sparkles size={20} className="text-white" />
          </div>
          <div className="flex flex-col">
            <span
              className="text-2xl font-black tracking-tighter leading-none"
              style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}
            >
              CEM
            </span>
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-400 mt-1">Foundry</span>
          </div>
        </Link>
      </div>

      {/* User profile card — Premium Elevated */}
      <div className="px-5 mb-8">
        <div
          className="p-5 rounded-[2rem] border border-gray-100 bg-gray-50/40 backdrop-blur-sm relative overflow-hidden group/profile hover:border-primary/20 transition-all duration-300"
        >
          <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-full -mr-10 -mt-10 blur-2xl group-hover/profile:bg-primary/10 transition-colors" />
          
          <div className="flex items-center gap-4 relative z-10">
             <div
              className="w-13 h-13 rounded-2xl flex items-center justify-center text-xl font-black shrink-0 shadow-sm border-2 border-white"
              style={{ background: rc.bg, color: rc.text, fontFamily: 'var(--font-display)' }}
            >
              {user?.name?.[0]?.toUpperCase() ?? <User size={18} />}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-black text-gray-900 truncate tracking-tight">{user?.name}</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/80 border border-gray-100">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: rc.dot }} />
                  <span className="text-[9px] font-black uppercase tracking-wider" style={{ color: rc.text }}>{role}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Nav Section */}
      <div className="flex flex-col gap-1 px-4 flex-grow">
        <p className="px-4 mb-3 text-[10px] font-black uppercase tracking-[0.15em] text-gray-400">Main Menu</p>
        <nav className="flex flex-col gap-1.5">
          {items.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`flex items-center gap-3.5 px-5 py-4 rounded-[1.25rem] font-bold text-sm transition-all duration-300 group ${
                  active ? 'shadow-sm translate-x-1' : 'hover:bg-gray-50'
                }`}
                style={{
                  background: active ? rc.bg : 'transparent',
                  color: active ? rc.text : 'var(--text-secondary)',
                }}
              >
                <item.icon
                  size={19}
                  className={`transition-all duration-300 ${active ? 'scale-110 rotate-3' : 'group-hover:text-primary group-hover:scale-110'}`}
                  style={{ color: active ? rc.text : 'var(--gray-400)' }}
                />
                <span className={active ? 'font-black' : 'font-bold'}>{item.name}</span>
                {active && (
                   <div className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: rc.text }} />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer / Account */}
      <div className="px-4 pb-10 mt-auto">
        <div className="h-px bg-gray-50 mb-6 mx-4" />
        <button
          onClick={handleLogout}
          className="flex items-center gap-3.5 w-full px-5 py-4 rounded-[1.25rem] text-sm font-bold transition-all duration-300 hover:bg-rose-50 hover:text-rose-600 text-gray-400 group"
        >
          <div className="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center group-hover:bg-rose-100 transition-colors">
            <LogOut size={16} />
          </div>
          <span>Account Logout</span>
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
    <div className="flex h-screen overflow-hidden bg-white">

      {/* Desktop sidebar */}
      <aside
        className="hidden lg:flex flex-col shrink-0"
        style={{ width: 300, borderRight: '1px solid #f1f5f9' }}
      >
        <Sidebar role={role} />
      </aside>

      {/* Main area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden bg-[#fafbfc]">

        {/* Improved Topbar */}
        <header
          className="shrink-0 flex items-center justify-between px-10 py-4 bg-white/80 backdrop-blur-md sticky top-0 z-30 border-b border-gray-100"
          style={{ height: 84 }}
        >
          <div className="flex items-center gap-6">
            <button
              className="lg:hidden w-11 h-11 rounded-2xl flex items-center justify-center transition-all bg-gray-50 hover:bg-gray-100 text-gray-900 border border-gray-100 shadow-sm"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>
            <div className="hidden sm:block">
              <div className="flex items-center gap-2 mb-0.5">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                 <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Operational Cloud</p>
              </div>
              <p className="text-xl font-black text-gray-900 tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                Welcome back, {user?.name?.split(' ')[0]}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="w-11 h-11 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 hover:text-primary transition-all relative group">
               <div className="absolute top-3 right-3 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
               <Sparkles size={18} className="group-hover:animate-spin-slow" />
            </button>
            <div className="h-8 w-px bg-gray-100 mx-1" />
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                 <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">{role} Account</p>
                 <p className="text-xs font-bold text-gray-900">ID: CEM-{user?.id?.slice(-4) || '7421'}</p>
              </div>
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center text-sm font-black border-2 border-white shadow-md cursor-pointer hover:scale-105 transition-transform"
                style={{ background: rc.bg, color: rc.text, fontFamily: 'var(--font-display)' }}
              >
                {user?.name?.[0]?.toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto px-10 py-10">
          <div className="max-w-[1280px] mx-auto ani-fade-in ani-d1">
            {children}
          </div>
        </main>
      </div>

      {/* Mobile Drawer UI */}
      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 z-40 lg:hidden bg-navy-900/40 backdrop-blur-sm transition-opacity duration-500"
            onClick={() => setSidebarOpen(false)}
          />
          <aside
            className="fixed inset-y-0 left-0 z-50 flex flex-col lg:hidden transition-all duration-500 ease-in-out"
            style={{
              width: 300,
              transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
              boxShadow: sidebarOpen ? '20px 0 60px -15px rgba(0,0,0,0.15)' : 'none'
            }}
          >
            <Sidebar role={role} onClose={() => setSidebarOpen(false)} />
          </aside>
        </>
      )}
    </div>
  );
};

export default DashboardLayout;
