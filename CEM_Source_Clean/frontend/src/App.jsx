import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import Navbar from './components/common/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import MyRegistrations from './pages/MyRegistrations';
import OrganizerDashboard from './pages/OrganizerDashboard';
import AdminDashboard from './pages/AdminDashboard';

// Layout for pages that only need the Navbar (Login, Register)
const AuthLayout = ({ children }) => (
  <div style={{ minHeight: '100vh' }}>
    <Navbar />
    {children}
  </div>
);

// Layout for the Home/landing page (Navbar only, Home has its own footer)
const PublicLayout = ({ children }) => (
  <div style={{ minHeight: '100vh' }}>
    <Navbar />
    {children}
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing page */}
        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />

        {/* Auth pages */}
        <Route path="/login" element={<AuthLayout><Login /></AuthLayout>} />
        <Route path="/register" element={<AuthLayout><Register /></AuthLayout>} />

        {/* Convenience redirects */}
        <Route path="/events" element={<Navigate to="/student-dashboard" replace />} />
        <Route path="/admin" element={<Navigate to="/admin-dashboard" replace />} />

        {/* Protected dashboard routes */}
        <Route
          path="/student-dashboard"
          element={<ProtectedRoute roles={['student']}><StudentDashboard /></ProtectedRoute>}
        />
        <Route
          path="/student-dashboard/registrations"
          element={<ProtectedRoute roles={['student']}><MyRegistrations /></ProtectedRoute>}
        />
        <Route
          path="/organizer-dashboard"
          element={<ProtectedRoute roles={['organizer']}><OrganizerDashboard /></ProtectedRoute>}
        />
        <Route
          path="/admin-dashboard"
          element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>}
        />
      </Routes>
    </Router>
  );
}

export default App;
