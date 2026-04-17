import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Calendar, Download, MessageSquare, Star, X, CheckCircle, Clock } from 'lucide-react';
import axios from 'axios';

const statusStyles = {
  registered: { bg: 'var(--success-light)', color: 'var(--success)' },
  waitlisted:  { bg: 'var(--warning-light)', color: 'var(--warning)' },
  cancelled:   { bg: 'var(--gray-100)',      color: 'var(--gray-500)' },
};

const MyRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [selectedReg, setSelectedReg] = useState(null);
  const [feedback, setFeedback] = useState({ rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { fetchRegistrations(); }, []);

  const fetchRegistrations = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/registrations/my');
      setRegistrations(data);
    } catch (error) {
      console.error('Error fetching registrations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitFeedback = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post(`http://localhost:5000/api/feedback/${selectedReg._id}`, feedback);
      setShowFeedbackModal(false);
      setFeedback({ rating: 5, comment: '' });
      alert('Feedback submitted! Thank you.');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to submit feedback');
    } finally {
      setSubmitting(false);
    }
  };

  const downloadCertificate = async (reg) => {
    try {
      const response = await axios.get(`http://localhost:5000/api/certificates/${reg._id}`, { responseType: 'blob' });
      const fileURL = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = fileURL;
      link.setAttribute('download', `Certificate_${reg.event.title}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      alert('Certificate not available yet. Ensure the organizer has marked your attendance.');
    }
  };

  const isPast = (date) => new Date(date) < new Date();

  return (
    <DashboardLayout role="student">
      <div className="flex flex-col gap-8">

        {/* Header */}
        <div>
          <h1 style={{ fontSize: '1.75rem', letterSpacing: '-0.035em', fontFamily: 'var(--font-display)' }}>
            My Registrations
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 4 }}>
            Track your event status and download certificates
          </p>
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex justify-center items-center py-32">
            <div className="w-12 h-12 rounded-full border-4 animate-spin" style={{ borderColor: 'var(--primary-xlight)', borderTopColor: 'var(--primary)' }} />
          </div>
        ) : registrations.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-24 rounded-3xl text-center"
            style={{ border: '2px dashed var(--border)', background: 'white' }}
          >
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: 'var(--gray-100)' }}>
              <Calendar size={28} style={{ color: 'var(--text-muted)' }} />
            </div>
            <h3 style={{ fontWeight: 700, marginBottom: 8 }}>No registrations yet</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Visit the Discover tab to find events to join
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {registrations.map((reg) => {
              const ss = statusStyles[reg.status] || statusStyles.cancelled;
              return (
                <div
                  key={reg._id}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-5 p-5 transition-all duration-200"
                  style={{
                    background: 'white',
                    borderRadius: 'var(--radius-2xl)',
                    border: '1px solid var(--border)',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.boxShadow = 'var(--shadow-md)'; e.currentTarget.style.borderColor = 'var(--border-strong)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
                >
                  {/* Event thumbnail */}
                  <div className="w-full sm:w-24 h-20 rounded-xl overflow-hidden shrink-0">
                    <img
                      src={reg.event?.image || 'https://images.unsplash.com/photo-1540575861501-7c00117fcb9a?auto=format&fit=crop&q=80&w=200'}
                      alt={reg.event?.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-grow min-w-0">
                    <h3 className="font-bold truncate" style={{ fontSize: '1rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                      {reg.event?.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 mt-2">
                      <span className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                        <Calendar size={12} style={{ color: 'var(--primary)' }} />
                        {new Date(reg.event?.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      <span className="badge capitalize" style={ss}>{reg.status}</span>
                      {reg.attendance && (
                        <span className="badge" style={{ background: 'var(--success-light)', color: 'var(--success)' }}>
                          <CheckCircle size={11} /> Attended
                        </span>
                      )}
                      {!reg.attendance && (
                        <span className="badge" style={{ background: 'var(--gray-100)', color: 'var(--text-muted)' }}>
                          <Clock size={11} /> Pending Attendance
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    {reg.attendance ? (
                      <button
                        onClick={() => downloadCertificate(reg)}
                        className="btn btn-primary text-sm"
                        style={{ minHeight: 40, padding: '0.5rem 1rem', borderRadius: 'var(--radius-xl)', gap: '0.4rem' }}
                      >
                        <Download size={15} />
                        Certificate
                      </button>
                    ) : null}

                    {isPast(reg.event?.date) && (
                      <button
                        onClick={() => { setSelectedReg(reg); setShowFeedbackModal(true); }}
                        className="btn btn-outline text-sm"
                        style={{ minHeight: 40, padding: '0.5rem 1rem', borderRadius: 'var(--radius-xl)', gap: '0.4rem' }}
                      >
                        <MessageSquare size={15} />
                        Feedback
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Feedback Modal */}
      {showFeedbackModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)' }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowFeedbackModal(false); }}
        >
          <div
            className="w-full rounded-3xl overflow-hidden"
            style={{ maxWidth: 420, background: 'white', boxShadow: 'var(--shadow-2xl)' }}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: '1px solid var(--border)' }}>
              <div>
                <h3 style={{ fontWeight: 700, letterSpacing: '-0.02em' }}>Leave Feedback</h3>
                <p className="text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>{selectedReg?.event?.title}</p>
              </div>
              <button
                onClick={() => setShowFeedbackModal(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                style={{ color: 'var(--text-muted)' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--danger-light)'; e.currentTarget.style.color = 'var(--danger)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)'; }}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmitFeedback} className="p-6 flex flex-col gap-5">
              {/* Star rating */}
              <div className="flex flex-col items-center gap-3">
                <label className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>Overall Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setFeedback({ ...feedback, rating: num })}
                      className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-150"
                      style={{
                        background: feedback.rating >= num ? 'var(--warning-light)' : 'var(--gray-100)',
                        transform: feedback.rating >= num ? 'scale(1.1)' : 'scale(1)',
                      }}
                    >
                      <Star
                        size={20}
                        style={{ color: feedback.rating >= num ? 'var(--warning)' : 'var(--gray-300)' }}
                        fill={feedback.rating >= num ? 'var(--warning)' : 'none'}
                      />
                    </button>
                  ))}
                </div>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent!'][feedback.rating]}
                </p>
              </div>

              {/* Comment */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>Comments</label>
                <textarea
                  value={feedback.comment}
                  onChange={(e) => setFeedback({ ...feedback, comment: e.target.value })}
                  required
                  rows={4}
                  placeholder="What did you like? What could be improved?"
                  className="w-full px-4 py-3 text-sm rounded-xl resize-none outline-none transition-all"
                  style={{
                    background: 'var(--gray-50)',
                    border: '1.5px solid var(--border)',
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-primary)',
                  }}
                  onFocus={(e) => { e.target.style.borderColor = 'var(--primary)'; e.target.style.boxShadow = '0 0 0 3px rgba(79,70,229,0.12)'; e.target.style.background = 'white'; }}
                  onBlur={(e) => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none'; e.target.style.background = 'var(--gray-50)'; }}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary w-full"
                style={{ opacity: submitting ? 0.7 : 1 }}
              >
                {submitting ? 'Submitting…' : 'Submit Feedback'}
              </button>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};

export default MyRegistrations;
