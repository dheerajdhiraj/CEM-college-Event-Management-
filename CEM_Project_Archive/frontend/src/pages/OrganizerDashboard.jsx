import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import EmptyState from '../components/common/EmptyState';
import { Plus, Calendar, Users, X, ChevronDown, CheckCircle, Clock, Star, Sparkles, Filter, MoreVertical, Layout } from 'lucide-react';
import axios from 'axios';

const eventStatusStyle = {
  approved: { bg: 'var(--success-light)', color: 'var(--success)' },
  pending:  { bg: 'var(--warning-light)', color: 'var(--warning)' },
  rejected: { bg: 'var(--danger-light)',  color: 'var(--danger)' },
};

const inputStyle = {
  width: '100%',
  padding: '1rem 1.25rem',
  background: 'white',
  border: '1.5px solid var(--border)',
  borderRadius: 'var(--radius-xl)',
  fontSize: '0.9375rem',
  fontFamily: 'var(--font-body)',
  color: 'var(--text-primary)',
  outline: 'none',
  transition: 'all 0.3s ease',
};

const InputField = ({ label, ...props }) => (
  <div className="flex flex-col gap-2">
    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">{label}</label>
    <input
      {...props}
      style={inputStyle}
      className="focus:border-primary focus:ring-4 focus:ring-primary/5 placeholder:text-gray-300"
    />
  </div>
);

const OrganizerDashboard = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [myEvents, setMyEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '', description: '', date: '', time: '',
    venue: '', category: 'Technical', capacity: 50, image: ''
  });
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [showManageModal, setShowManageModal] = useState(false);

  useEffect(() => { fetchMyEvents(); }, []);

  const fetchMyEvents = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/events/my');
      setMyEvents(data);
    } catch (error) {
      console.error('Error fetching my events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleManage = async (event) => {
    setSelectedEvent(event);
    setRegistrations([]);
    setFeedbacks([]);
    setShowManageModal(true);
    try {
      const [regRes, feedbackRes] = await Promise.all([
        axios.get(`http://localhost:5000/api/registrations/event/${event._id}`),
        axios.get(`http://localhost:5000/api/feedback/event/${event._id}`)
      ]);
      setRegistrations(regRes.data);
      setFeedbacks(feedbackRes.data);
    } catch (error) {
      console.error('Failed to fetch event data:', error);
    }
  };

  const markAttendance = async (regId) => {
    try {
      await axios.put(`http://localhost:5000/api/registrations/${regId}/attendance`);
      setRegistrations(prev => prev.map(r => r._id === regId ? { ...r, attendance: true } : r));
    } catch { alert('Failed to mark attendance'); }
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post('http://localhost:5000/api/events', formData);
      setShowCreateModal(false);
      fetchMyEvents();
      setFormData({ title: '', description: '', date: '', time: '', venue: '', category: 'Technical', capacity: 50, image: '' });
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to create event');
    } finally {
      setSubmitting(false);
    }
  };

  const set = (field) => (e) => setFormData({ ...formData, [field]: e.target.value });

  const modalBg = 'rgba(15, 23, 42, 0.4)';
  const modalFilter = 'blur(12px)';

  return (
    <DashboardLayout role="organizer">
      <div className="flex flex-col gap-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-[10px] font-black uppercase tracking-widest text-primary">
              <Layout size={10} />
              Host Workspace
            </div>
            <h1 className="text-4xl font-black tracking-tighter" style={{ fontFamily: 'var(--font-display)' }}>
              Organizer Command
            </h1>
            <p className="text-gray-500 font-medium text-lg">
              Design, publish, and manage premier campus experiences.
            </p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn btn-primary h-14 px-8 text-sm font-black shadow-lg shadow-indigo-100"
          >
            <Plus size={20} />
            Launch New Event
          </button>
        </div>

        {/* Stats Summary Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
           {[
             { label: 'Total Events', val: myEvents.length, icon: Calendar, color: 'var(--primary)' },
             { label: 'Approved', val: myEvents.filter(e => e.status === 'approved').length, icon: CheckCircle, color: 'var(--success)' },
             { label: 'Pending', val: myEvents.filter(e => e.status === 'pending').length, icon: Clock, color: 'var(--warning)' },
             { label: 'Avg Rating', val: '4.8', icon: Star, color: 'var(--violet)' },
           ].map((s, i) => (
             <div key={i} className="card p-6 flex flex-col gap-3">
               <div className="w-10 h-10 rounded-2xl flex items-center justify-center bg-gray-50 border border-gray-100">
                 <s.icon size={18} style={{ color: s.color }} />
               </div>
               <div>
                 <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">{s.label}</p>
                 <p className="text-2xl font-black">{s.val}</p>
               </div>
             </div>
           ))}
        </div>

        {/* Events Section */}
        <div className="card p-0 overflow-hidden border-gray-100 shadow-sm">
          <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-2 h-8 rounded-full bg-primary" />
              <h3 className="text-xl font-black tracking-tight">Management Suite</h3>
            </div>
            <div className="flex items-center gap-2">
               <button className="w-10 h-10 rounded-xl border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-all">
                <Filter size={16} className="text-gray-400" />
              </button>
            </div>
          </div>

          {loading ? (
             <div className="flex flex-col justify-center items-center py-40 gap-4 text-center">
              <div
                className="w-12 h-12 rounded-2xl border-4 animate-spin"
                style={{ borderColor: 'var(--primary-xlight)', borderTopColor: 'var(--primary)' }}
              />
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Loading catalog...</span>
            </div>
          ) : myEvents.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50/50">
                    {['Event Details', 'Capacity', 'Timeline', 'Governance', ''].map((h, i) => (
                      <th key={h} className="text-left px-8 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {myEvents.map((event) => {
                    const ss = eventStatusStyle[event.status] || eventStatusStyle.pending;
                    return (
                      <tr
                        key={event._id}
                        className="group hover:bg-gray-50/50 transition-colors"
                      >
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-gray-100 overflow-hidden border border-gray-200">
                              <img src={event.image || 'https://images.unsplash.com/photo-1540575861501-7c00117fcb9a?q=80&w=200'} alt="" className="w-full h-full object-cover" />
                            </div>
                            <div>
                               <p className="font-bold text-gray-900 group-hover:text-primary transition-colors">{event.title}</p>
                               <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{event.category}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-2">
                             <div className="flex -space-x-2">
                               {[1,2,3].map(i => (
                                 <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-gray-200" />
                               ))}
                             </div>
                             <span className="text-sm font-bold">{event.registeredCount ?? 0} <span className="text-gray-400 font-medium">/ {event.capacity}</span></span>
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <p className="text-sm font-bold text-gray-900">{new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                          <p className="text-xs text-gray-400 font-medium">{event.time}</p>
                        </td>
                        <td className="px-8 py-5">
                          <span className="badge px-3 py-1 font-black text-[10px] uppercase border" style={ss}>{event.status}</span>
                        </td>
                        <td className="px-8 py-5 text-right">
                          <button
                            onClick={() => handleManage(event)}
                            className="h-10 px-4 rounded-xl text-sm font-black text-primary hover:bg-primary/5 transition-all flex items-center gap-2 ml-auto"
                          >
                            Manage
                            <ArrowRight size={16} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <EmptyState 
              icon={Calendar}
              title="Catalog is empty"
              description="You haven't launched any events yet. Start by creating a new campus experience."
              actionLabel="Create Event"
              onAction={() => setShowCreateModal(true)}
            />
          )}
        </div>
      </div>

      {/* ── Manage Modal ── */}
      {showManageModal && selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          style={{ background: modalBg, backdropFilter: modalFilter }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowManageModal(false); }}
        >
          <div className="w-full h-full sm:h-auto max-h-[90vh] rounded-[2.5rem] overflow-hidden flex flex-col bg-white shadow-2xl animate-scale-in" style={{ maxWidth: 840 }}>
            {/* Header */}
            <div className="flex items-center justify-between px-10 py-8 border-b border-gray-100">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-[1.25rem] bg-indigo-50 flex items-center justify-center text-primary border border-indigo-100">
                   <Users size={24} />
                 </div>
                 <div>
                    <h3 className="text-2xl font-black tracking-tight">{selectedEvent.title}</h3>
                    <p className="text-sm font-medium text-gray-400">Live Registration Activity</p>
                 </div>
              </div>
              <button
                onClick={() => setShowManageModal(false)}
                className="w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-900"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content Tabs TBD or Combined view */}
            <div className="flex-1 overflow-y-auto p-10 pt-4">
              <div className="space-y-10">
                {/* Roster Section */}
                <div>
                   <div className="flex items-center justify-between mb-6">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Student Roster</h4>
                      <span className="badge bg-indigo-50 text-primary border-none font-black text-[10px]">{registrations.length} Total</span>
                   </div>
                   
                   <div className="space-y-3">
                      {registrations.map((reg) => (
                        <div key={reg._id} className="flex items-center justify-between p-5 rounded-2xl border border-gray-100 hover:bg-gray-50/50 transition-all">
                           <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-50 to-violet-50 flex items-center justify-center font-black text-primary text-xs">
                                {reg.student?.name?.[0]?.toUpperCase()}
                              </div>
                              <div>
                                 <p className="font-bold text-sm text-gray-900">{reg.student?.name}</p>
                                 <p className="text-xs text-gray-400">{reg.student?.email}</p>
                              </div>
                           </div>
                           
                           <div className="flex items-center gap-6">
                              <div className="hidden sm:block text-right">
                                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{reg.student?.department || 'General'}</p>
                                 <p className="text-xs font-bold text-primary">{reg.student?.batch || '—'}</p>
                              </div>
                              
                              {reg.attendance ? (
                                <div className="flex items-center gap-2 text-emerald-600 font-black text-xs">
                                  <CheckCircle size={16} /> Present
                                </div>
                              ) : (
                                <button
                                  onClick={() => markAttendance(reg._id)}
                                  className="h-10 px-5 rounded-xl text-xs font-black bg-indigo-50 text-primary hover:bg-primary hover:text-white transition-all shadow-sm"
                                >
                                  Mark Present
                                </button>
                              )}
                           </div>
                        </div>
                      ))}
                      {registrations.length === 0 && (
                        <div className="py-12 border-2 border-dashed border-gray-100 rounded-[2rem] flex flex-col items-center justify-center text-center">
                           <Users size={32} className="text-gray-200 mb-4" />
                           <p className="text-sm font-bold text-gray-400">No students registered yet</p>
                        </div>
                      )}
                   </div>
                </div>

                {/* Feedback Section */}
                {feedbacks.length > 0 && (
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6">Student Feedback</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {feedbacks.map((fb) => (
                        <div key={fb._id} className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
                          <div className="flex items-center justify-between mb-4">
                            <span className="font-bold text-xs">{fb.student?.name}</span>
                            <div className="flex items-center gap-0.5">
                              {[1,2,3,4,5].map((n) => (
                                <Star key={n} size={14} style={{ color: n <= fb.rating ? 'var(--warning)' : 'var(--gray-200)' }} fill={n <= fb.rating ? 'var(--warning)' : 'var(--gray-200)'} />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm font-medium text-gray-500 leading-relaxed italic">"{fb.comment}"</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="px-10 py-8 bg-gray-50/50 border-t border-gray-100 flex justify-end">
              <button 
                onClick={() => setShowManageModal(false)} 
                className="h-12 px-10 rounded-2xl font-black text-sm text-gray-500 hover:text-gray-900 transition-colors"
                style={{ background: 'white', border: '1px solid var(--border)' }}
              >
                Dismiss Panel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Create Event Modal ── */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: modalBg, backdropFilter: modalFilter }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowCreateModal(false); }}
        >
          <div className="w-full rounded-[2.5rem] overflow-hidden flex flex-col bg-white shadow-2xl animate-scale-in" style={{ maxWidth: 680, maxHeight: '92vh' }}>
            {/* Header */}
            <div className="flex items-center justify-between px-10 py-8 border-b border-gray-100 shrink-0">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-[1.25rem] bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200">
                  <Plus size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-black tracking-tight">Launch Masterclass</h3>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-0.5">Standard Proposal Process</p>
                </div>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="w-11 h-11 rounded-xl flex items-center justify-center hover:bg-gray-100 transition-colors text-gray-400"
              >
                <X size={24} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleCreateEvent} className="flex-1 overflow-y-auto">
              <div className="p-10 space-y-8">
                <InputField label="Event Title" type="text" value={formData.title} onChange={set('title')} placeholder="How should we name this?" required />
                
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Context & Description</label>
                  <textarea
                    value={formData.description}
                    onChange={set('description')}
                    required
                    rows={4}
                    placeholder="Tell the campus community what to expect..."
                    style={inputStyle}
                    className="focus:border-primary focus:ring-4 focus:ring-primary/5 placeholder:text-gray-300 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                   <InputField label="Scheduled Date" type="date" value={formData.date} onChange={set('date')} required />
                   <InputField label="Start Time" type="time" value={formData.time} onChange={set('time')} required />
                   <InputField label="Venue / Location" type="text" value={formData.venue} onChange={set('venue')} placeholder="e.g. Main Auditorium" required />
                   
                   <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Experience Type</label>
                    <div className="relative">
                      <select
                        value={formData.category}
                        onChange={set('category')}
                        style={inputStyle}
                        className="appearance-none focus:border-primary focus:ring-4 focus:ring-primary/5 cursor-pointer pr-12"
                      >
                        {['Technical', 'Cultural', 'Sports', 'Workshop', 'Seminar'].map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                      <ChevronDown size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                   <InputField label="Attendee Limit" type="number" value={formData.capacity} onChange={set('capacity')} required />
                   <InputField label="Cover Image URL" type="text" value={formData.image} onChange={set('image')} placeholder="Paste URL here..." />
                </div>
              </div>

              <div className="px-10 pb-10">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary w-full h-[60px] text-lg font-black shadow-2xl shadow-indigo-200"
                >
                  {submitting ? 'Propagating to System...' : 'Launch and Notify Admin'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default OrganizerDashboard;

