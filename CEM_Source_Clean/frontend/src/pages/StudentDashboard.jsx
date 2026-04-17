import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import EmptyState from '../components/common/EmptyState';
import { Calendar, Search, MapPin, Tag, ChevronLeft, ChevronRight, Users, Sparkles, Filter } from 'lucide-react';
import axios from 'axios';

const categoryColors = {
  'Technical': { bg: 'var(--primary-xlight)', text: 'var(--primary)' },
  'Cultural':  { bg: 'var(--violet-light)', text: 'var(--violet)' },
  'Sports':    { bg: 'var(--success-light)', text: 'var(--success)' },
  'Workshop':  { bg: 'var(--warning-light)', text: 'var(--warning)' },
  'Seminar':   { bg: 'var(--info-light)', text: 'var(--info)' },
};

const getCategoryStyle = (cat) => categoryColors[cat] || { bg: 'var(--gray-100)', text: 'var(--gray-600)' };

const EventCard = ({ event, onRegister }) => {
  const cs = getCategoryStyle(event.category);
  const seatsLeft = (event.capacity ?? 0) - (event.registeredCount ?? 0);
  const isFull = seatsLeft <= 0;

  return (
    <div className="card group flex flex-col p-0 overflow-hidden border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500">
      {/* Image */}
      <div className="relative overflow-hidden aspect-[16/10]">
        <img
          src={event.image || `https://images.unsplash.com/photo-1540575861501-7c00117fcb9a?auto=format&fit=crop&q=80&w=600`}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        
        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span
            className="badge backdrop-blur-md border border-white/20 px-3 py-1 font-bold text-[10px]"
            style={{ background: cs.bg, color: cs.text }}
          >
            {event.category}
          </span>
        </div>
        
        {isFull && (
          <div className="absolute top-4 right-4">
            <span className="badge bg-amber-500 text-white border-none px-3 py-1 font-bold text-[10px] animate-pulse">
              Waitlist
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-6">
        <h3 className="text-lg font-black tracking-tight mb-4 group-hover:text-primary transition-colors line-clamp-2 leading-tight">
          {event.title}
        </h3>

        <div className="grid grid-cols-1 gap-3 mb-6">
          <div className="flex items-center gap-3 text-sm font-medium text-gray-500">
            <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center border border-gray-100">
              <Calendar size={14} className="text-primary" />
            </div>
            <span>{new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · {event.time}</span>
          </div>
          <div className="flex items-center gap-3 text-sm font-medium text-gray-500">
             <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center border border-gray-100">
              <MapPin size={14} className="text-primary" />
            </div>
            <span className="line-clamp-1">{event.venue}</span>
          </div>
          <div className="flex items-center gap-3 text-sm font-bold">
            <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center border border-gray-100">
              <Users size={14} className={isFull ? 'text-amber-500' : 'text-emerald-500'} />
            </div>
            <span className={isFull ? 'text-amber-600' : 'text-emerald-600'}>
              {isFull ? 'Waitlist active' : `${seatsLeft} spots available`}
            </span>
          </div>
        </div>

        <button
          onClick={() => onRegister(event._id)}
          className={`btn w-full mt-auto font-black shadow-lg shadow-indigo-100 transition-all duration-300 ${isFull ? 'btn-dark' : 'btn-primary'}`}
          style={{ minHeight: 48, borderRadius: 'var(--radius-xl)' }}
        >
          {isFull ? 'Join Waitlist' : 'Reserve Spot'}
        </button>
      </div>
    </div>
  );
};

const StudentDashboard = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => { fetchEvents(); }, [page]);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`http://localhost:5000/api/events?page=${page}&limit=6`);
      setEvents(data.events);
      setTotalPages(data.pages);
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (eventId) => {
    try {
      const { data } = await axios.post(`http://localhost:5000/api/registrations/${eventId}`, {});
      alert(data.message);
      fetchEvents();
    } catch (error) {
      alert(error.response?.data?.message || 'Registration failed');
    }
  };

  const filtered = events.filter(e =>
    e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout role="student">
      <div className="flex flex-col gap-10">

        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-[10px] font-black uppercase tracking-widest text-primary">
              <Sparkles size={10} />
              Featured Opportunities
            </div>
            <h1 className="text-4xl font-black tracking-tighter" style={{ fontFamily: 'var(--font-display)' }}>
              Discover Events
            </h1>
            <p className="text-gray-500 font-medium text-lg">
              Level up your campus life. Explore upcoming activities.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative group">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-primary" />
              <input
                type="text"
                placeholder="Search events, tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field shadow-sm hover:shadow-md transition-all h-14"
                style={{ paddingLeft: '3rem', width: '100%', minWidth: 280, borderRadius: 'var(--radius-xl)' }}
              />
            </div>
            <button className="w-14 h-14 rounded-2xl border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-all shadow-sm">
              <Filter size={20} className="text-gray-400" />
            </button>
          </div>
        </div>

        {/* Events grid */}
        {loading ? (
          <div className="flex flex-col justify-center items-center py-40 gap-4">
            <div
              className="w-12 h-12 rounded-2xl border-4 animate-spin"
              style={{ borderColor: 'var(--primary-xlight)', borderTopColor: 'var(--primary)' }}
            />
            <span className="text-xs font-black uppercase tracking-widest text-gray-400">Syncing database...</span>
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filtered.map((event) => (
              <EventCard key={event._id} event={event} onRegister={handleRegister} />
            ))}
          </div>
        ) : (
          <EmptyState 
            icon={Search}
            title={searchTerm ? "No matches found" : "It's quiet here..."}
            description={searchTerm ? "Try broadening your search or checking spelling." : "There are no active events available for registration at the moment."}
            actionLabel={searchTerm ? "Clear Search" : "Explore All"}
            onAction={searchTerm ? () => setSearchTerm('') : fetchEvents}
          />
        )}

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <div className="flex justify-center items-center gap-6 pt-10 border-t border-gray-100">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="flex items-center gap-2 font-bold text-sm text-gray-500 hover:text-primary transition-colors disabled:opacity-30 disabled:pointer-events-none"
            >
              <ChevronLeft size={20} /> Previous
            </button>
            
            <div className="flex items-center gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`w-10 h-10 rounded-xl font-bold text-sm transition-all ${
                    page === i + 1 ? 'bg-primary text-white shadow-lg' : 'hover:bg-gray-100 text-gray-500'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="flex items-center gap-2 font-bold text-sm text-gray-500 hover:text-primary transition-colors disabled:opacity-30 disabled:pointer-events-none"
            >
              Next <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;

