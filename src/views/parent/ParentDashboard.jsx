import React from 'react';
import { motion } from 'framer-motion';
import { FiHome, FiCalendar, FiBarChart2, FiDollarSign, FiLogOut } from 'react-icons/fi';
import { HiAcademicCap } from 'react-icons/hi2';
import useAuthStore from '../../store/useAuthStore';
import './Dashboard.css';

const ParentDashboard = () => {
  const { userName, logout } = useAuthStore();
  const [showLogoutModal, setShowLogoutModal] = React.useState(false);

  const handleLogout = async () => {
    await logout();
  };

  const navItems = [
    { icon: FiHome, label: 'Overview', active: true },
    { icon: FiCalendar, label: 'Attendance' },
    { icon: FiBarChart2, label: 'Exam Results' },
    { icon: FiDollarSign, label: 'Fee Status' },
  ];

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo"><HiAcademicCap size={24} /></div>
          <div className="sidebar-school">
            <span className="sidebar-school-name">Anti Gravity</span>
            <span className="sidebar-year">2026 — 2027</span>
          </div>
        </div>
        <nav className="sidebar-nav">
          {navItems.map((item, i) => (
            <motion.button
              key={item.label}
              className={`nav-item ${item.active ? 'active' : ''}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </motion.button>
          ))}
        </nav>
        <button className="logout-btn" onClick={() => setShowLogoutModal(true)}>
          <FiLogOut size={20} /><span>Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <motion.div
          className="welcome-section"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ marginTop: 32 }}
        >
          <h1>Welcome, <span className="welcome-name">{userName || 'Parent'}</span></h1>
          <p>View your child's attendance, results, and fee status.</p>
        </motion.div>

        <div className="metrics-grid">
          {[
            { label: "Attendance This Month", value: "92%", icon: "📅", color: "var(--color-success)", accent: "var(--color-success-light)" },
            { label: "Last Exam Score", value: "87%", icon: "📊", color: "var(--color-primary)", accent: "var(--color-primary-50)" },
            { label: "Fee Status", value: "Paid", icon: "✅", color: "var(--color-success)", accent: "var(--color-success-light)" },
          ].map((metric, i) => (
            <motion.div
              key={metric.label}
              className="metric-box"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              whileHover={{ y: -3 }}
              style={{ borderLeftColor: metric.color }}
            >
              <div className="metric-icon" style={{ background: metric.accent }}>{metric.icon}</div>
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
            </motion.div>
          ))}
        </div>
      </main>

      {showLogoutModal && (
        <div className="modal-overlay" onClick={() => setShowLogoutModal(false)}>
          <motion.div className="modal-card" onClick={(e) => e.stopPropagation()} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <h3>Are you sure you want to logout?</h3>
            <p>You will need to login again to access your dashboard.</p>
            <div className="modal-actions">
              <button className="modal-btn cancel" onClick={() => setShowLogoutModal(false)}>Cancel</button>
              <button className="modal-btn confirm" onClick={handleLogout}>Yes, Logout</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default ParentDashboard;
