import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import useAuthStore from './store/useAuthStore';
import LandingPage from './views/landing/LandingPage';
import PrincipalDashboard from './views/principal/PrincipalDashboard';
import TeacherDashboard from './views/teacher/TeacherDashboard';
import ParentDashboard from './views/parent/ParentDashboard';
import './App.css';

const App = () => {
  const { isAuthenticated, isLoading, userRole, initAuth } = useAuthStore();
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  // Initialize Firebase auth listener
  useEffect(() => {
    const unsubscribe = initAuth();
    return () => unsubscribe();
  }, []);

  // Monitor network
  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  // Offline overlay
  if (!isOnline) {
    return (
      <div className="offline-overlay">
        <div className="offline-card">
          <div className="offline-icon">
            <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="1" y1="1" x2="23" y2="23" />
              <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
              <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
              <path d="M10.71 5.05A16 16 0 0 1 22.56 9" />
              <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
              <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
              <line x1="12" y1="20" x2="12.01" y2="20" />
            </svg>
          </div>
          <h2>No Internet Connection</h2>
          <p>Please check your Wi-Fi or mobile data connection and try again.</p>
          <button className="retry-btn" onClick={() => window.location.reload()}>
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  // Loading state while checking auth
  if (isLoading) {
    return (
      <div className="app-loader">
        <div className="loader-content">
          <div className="loader-logo">AG</div>
          <div className="loader-spinner"></div>
          <p>Loading Anti Gravity Academy...</p>
        </div>
      </div>
    );
  }

  // Route to correct dashboard based on role
  const getDashboardRoute = () => {
    switch (userRole) {
      case 'Principal': return '/principal';
      case 'Teacher': return '/teacher';
      case 'Parent': return '/parent';
      default: return '/principal';
    }
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Public — Landing / Login */}
        <Route
          path="/"
          element={isAuthenticated ? <Navigate to={getDashboardRoute()} replace /> : <LandingPage />}
        />

        {/* Protected — Principal Dashboard */}
        <Route
          path="/principal/*"
          element={isAuthenticated && (userRole === 'Principal') ? <PrincipalDashboard /> : <Navigate to="/" replace />}
        />

        {/* Protected — Teacher Dashboard */}
        <Route
          path="/teacher/*"
          element={isAuthenticated && (userRole === 'Teacher') ? <TeacherDashboard /> : <Navigate to="/" replace />}
        />

        {/* Protected — Parent Dashboard */}
        <Route
          path="/parent/*"
          element={isAuthenticated && (userRole === 'Parent') ? <ParentDashboard /> : <Navigate to="/" replace />}
        />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
