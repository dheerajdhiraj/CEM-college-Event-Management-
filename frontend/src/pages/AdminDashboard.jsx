import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { ShieldCheck, Calendar, Users, AlertCircle, TrendingUp, Check, X, Trash2, Edit3, Globe, Sparkles, Filter, ChevronRight, Activity, Zap } from 'lucide-react';
import axios from 'axios';
import { io } from 'socket.io-client';
import { useAuth } from '../context/AuthContext';

const StatCard = ({ label, value, icon: Icon, color, bg }) => (
  <div
    className="card group flex flex-col gap-5 p-7 border-gray-100 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-500"
  >
    <div className="flex items-center justify-between">
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-inner" style={{ background: bg }}>
        <Icon size={22} style={{ color }} />
      </div>
      <div className="flex flex-col items-end">
         <span className="text-[10px] font-black uppercase tracking-[0.1em] text-gray-400">{label}</span>
         <div className="flex items-center gap-1 text-emerald-500 text-[10px] font-bold">
            <TrendingUp size={10} />
            +12%
         </div>
      </div>
    </div>
    <div className="text-4xl font-black tracking-tighter text-gray-900" style={{ fontFamily: 'var(--font-display)' }}>
      {value ?? '—'}
    </div>
  </div>
);

const AdminDashboard = () => {
  const { user: authUser } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [onlineCount, setOnlineCount] = useState(0);
  const [pendingEvents, setPendingEvents] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { 
    fetchAdminData();
    
    const socket = io('http://localhost:5000');
    socket.on('onlineCount', (count) => {
      setOnlineCount(count);
    });

    socket.on('statsUpdate', (newStats) => {
      setStats(prev => ({ ...prev, ...newStats }));
    });

    return () => socket.disconnect();

  }, []);

  useEffect(() => { if (activeTab === 'users') fetchUsers(); }, [activeTab]);

  const fetchAdminData = async () => {
    try {
      const [statsRes, pendingRes] = await Promise.all([
        axios.get('http://localhost:5000/api/admin/stats'),
        axios.get('http://localhost:5000/api/events/pending'),
      ]);
      setStats(statsRes.data);
      setPendingEvents(pendingRes.data);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/admin/users?limit=50');
      setAllUsers(res.data.users);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleUpdateStatus = async (eventId, status) => {
    try {
      await axios.put(`http://localhost:5000/api/events/${eventId}/status`, { status });
      fetchAdminData();
    } catch { alert('Failed to update status'); }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Permanently delete this user?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/users/${userId}`);
      fetchUsers();
    } catch (error) { alert(error.response?.data?.message || 'Failed to delete user'); }
  };

  const handleRoleChange = async (userId, currentRole) => {
    const roles = ['student', 'organizer', 'admin'];
    const nextRole = roles[(roles.indexOf(currentRole) + 1) % 3];
    if (!window.confirm(`Change role to "${nextRole}"?`)) return;
    try {
      await axios.put(`http://localhost:5000/api/admin/users/${userId}`, { role: nextRole });
      fetchUsers();
    } catch (error) { alert(error.response?.data?.message || 'Failed to update role'); }
  };

  const roleBadgeStyle = (r) => {
    if (r === 'admin')     return { background: 'var(--violet-light)', color: 'var(--violet)' };
    if (r === 'organizer') return { background: 'var(--warning-light)', color: 'var(--warning)' };
    return { background: 'var(--gray-100)', color: 'var(--gray-600)' };
  };

  const tabs = [
    { id: 'overview', icon: Activity, label: 'Control Center' },
    { id: 'users',    icon: Users,    label: 'User Directory' },
  ];

  return (
    <DashboardLayout role="admin">
      <div className="flex flex-col gap-10">

        {/* Page header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-[10px] font-black uppercase tracking-widest text-primary">
              <ShieldCheck size={10} />
              Global Governance
            </div>
            <h1 className="text-4xl font-black tracking-tighter" style={{ fontFamily: 'var(--font-display)' }}>
              Command Center
            </h1>
            <p className="text-gray-500 font-medium text-lg">
              Manage infrastructure, users, and ecosystem growth.
            </p>
          </div>

          {/* Tab switcher */}
          <div
            className="flex p-1.5 rounded-[1.25rem] bg-gray-100/50 border border-gray-100 backdrop-blur-sm shadow-inner"
          >
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-xs font-black transition-all duration-300 ${
                  activeTab === t.id 
                  ? 'bg-white text-gray-900 shadow-md scale-[1.02]' 
                  : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <t.icon size={14} />
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Overview tab ── */}
        {activeTab === 'overview' && (
          <div className="flex flex-col gap-10">
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              <StatCard label="Live Online"      value={onlineCount}                icon={Globe}       color="var(--success)" bg="var(--success-light)" />
              <StatCard label="Node Network"     value={stats?.totalUsers}          icon={Activity}    color="var(--primary)" bg="var(--primary-xlight)" />
              <StatCard label="Live Events"      value={stats?.totalEvents}         icon={Zap}         color="#2563eb"        bg="#eff6ff" />
              <StatCard label="In Queue"         value={stats?.pendingEvents}       icon={AlertCircle} color="var(--warning)" bg="var(--warning-light)" />
              <StatCard label="Traffic"          value={stats?.totalRegistrations}  icon={TrendingUp}  color="var(--brand)"   bg="var(--primary-xlight)" />
            </div>

            {/* Approval Queue */}
            <div className="card p-0 overflow-hidden border-gray-100 shadow-sm animate-fade-in">
              <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-8 rounded-full bg-amber-500" />
                  <h3 className="text-xl font-black tracking-tight">Governance Queue</h3>
                </div>
                <div className="flex items-center gap-3">
                  <span className="badge px-4 py-1.5 bg-amber-50 text-amber-600 border-none font-black text-[10px] uppercase">
                    {pendingEvents.length} Actions Required
                  </span>
                   <button className="w-10 h-10 rounded-xl border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-all">
                    <Filter size={16} className="text-gray-400" />
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50/50">
                      {['Project & Lead', 'Taxonomy', 'Scheduled', 'Decision'].map((h, i) => (
                        <th
                          key={h}
                          className="text-left px-8 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {pendingEvents.map((event) => (
                      <tr
                        key={event._id}
                        className="group hover:bg-gray-50/50 transition-colors"
                      >
                        <td className="px-8 py-5">
                          <div>
                            <p className="font-bold text-gray-900 group-hover:text-primary transition-colors">{event.title}</p>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-0.5">by {event.organizer?.clubName || event.organizer?.name}</p>
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <span className="badge px-3 py-1 bg-gray-100 text-gray-500 border-none font-black text-[10px] uppercase">{event.category}</span>
                        </td>
                        <td className="px-8 py-5">
                          <p className="text-sm font-bold text-gray-900">{new Date(event.date).toLocaleDateString()}</p>
                          <p className="text-xs text-gray-400 font-medium">{event.time}</p>
                        </td>
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleUpdateStatus(event._id, 'approved')}
                              className="h-10 w-10 rounded-xl flex items-center justify-center bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
                              title="Authorize"
                            >
                              <Check size={18} />
                            </button>
                            <button
                              onClick={() => handleUpdateStatus(event._id, 'rejected')}
                              className="h-10 w-10 rounded-xl flex items-center justify-center bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition-all shadow-sm"
                              title="Veto"
                            >
                              <X size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {pendingEvents.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-8 py-20 text-center">
                          <div className="flex flex-col items-center gap-4">
                            <div className="w-16 h-16 rounded-[2rem] bg-emerald-50 flex items-center justify-center text-emerald-500 shadow-xl shadow-emerald-100">
                               <Check size={32} />
                            </div>
                            <div>
                               <p className="text-xl font-black tracking-tight">Queue Synchronized</p>
                               <p className="text-sm font-medium text-gray-400">All proposals have been successfully audited.</p>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ── Users tab ── */}
        {activeTab === 'users' && (
          <div className="card p-0 overflow-hidden border-gray-100 shadow-sm animate-fade-in">
            <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
               <div className="flex items-center gap-3">
                  <div className="w-2 h-8 rounded-full bg-primary" />
                  <h3 className="text-xl font-black tracking-tight">User Directory</h3>
                </div>
              <div className="flex items-center gap-3">
                 <span className="badge bg-indigo-50 text-primary border-none font-black text-[10px] uppercase px-4 py-1.5">{allUsers.length} Identities</span>
                 <button className="h-10 px-5 rounded-xl border border-gray-100 text-xs font-black text-gray-500 hover:bg-gray-50 flex items-center gap-2">
                    <TrendingUp size={14} />
                    Export Audit
                 </button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50/50 text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <th className="text-left px-8 py-4">Identity</th>
                    <th className="text-left px-8 py-4">Security Role</th>
                    <th className="text-right px-8 py-4">Operational Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {allUsers.map((u) => (
                    <tr
                      key={u._id}
                      className="group hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <div
                            className="w-12 h-12 rounded-[1.25rem] flex items-center justify-center text-lg font-black shrink-0 shadow-sm border border-white"
                            style={{ ...roleBadgeStyle(u.role), fontFamily: 'var(--font-display)' }}
                          >
                            {u.name?.[0]?.toUpperCase()}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900">{u.name}</p>
                            <p className="text-xs text-gray-400 font-medium">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className="badge px-3 py-1 font-black text-[10px] uppercase border" style={roleBadgeStyle(u.role)}>{u.role}</span>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleRoleChange(u._id, u.role)}
                            disabled={u._id === authUser?._id}
                            className="h-10 w-10 rounded-xl flex items-center justify-center bg-gray-100 text-gray-500 hover:bg-primary hover:text-white transition-all disabled:opacity-20"
                            title="Provision Role"
                          >
                            <Edit3 size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteUser(u._id)}
                            disabled={u._id === authUser?._id}
                            className="h-10 w-10 rounded-xl flex items-center justify-center bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition-all disabled:opacity-20"
                            title="Revoke Access"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {allUsers.length === 0 && (
                    <tr>
                      <td colSpan={3} className="px-8 py-20 text-center">
                        <p className="text-sm font-bold text-gray-400">Identity matrix empty.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;

