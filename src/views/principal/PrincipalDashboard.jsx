import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHome, FiUsers, FiBookOpen, FiCheckSquare, FiBarChart2, FiMessageSquare, FiLogOut, FiRefreshCw, FiSearch, FiDownload, FiX } from 'react-icons/fi';
import { HiAcademicCap } from 'react-icons/hi2';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import useAuthStore from '../../store/useAuthStore';
import { STUDENTS_DATA, getSchoolStats, getTopStudentsByAttendance, getLowestAttendanceStudents, fetchFreshDataFromSheet } from '../../services/sheets/dataService';
import './Dashboard.css';

const CHART_COLORS = ['#3B82F6', '#22C55E', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

// Animated counter hook
const useCountUp = (target, duration = 1000) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target]);
  return count;
};

const PrincipalDashboard = () => {
  const { userName, logout } = useAuthStore();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [students, setStudents] = useState(STUDENTS_DATA);
  const [refreshing, setRefreshing] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  const stats = getSchoolStats();

  // Animated counters
  const presentCount = useCountUp(stats.presentToday);
  const totalCount = useCountUp(stats.totalStudents);
  const attendPct = useCountUp(stats.attendancePercentage);
  const teacherCount = useCountUp(stats.teachersPresent);

  // Refresh data from Google Sheet
  const handleRefresh = async () => {
    setRefreshing(true);
    const result = await fetchFreshDataFromSheet();
    if (result.success) {
      setStudents(result.data);
      showToast('Data refreshed successfully ✓');
    } else {
      showToast('Refresh failed — using cached data');
    }
    setRefreshing(false);
  };

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  // Search
  useEffect(() => {
    if (!searchQuery.trim()) { setSearchResults([]); return; }
    const q = searchQuery.toLowerCase();
    const results = students.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.id.includes(q) ||
      s.parentPhone.includes(q) ||
      s.address.toLowerCase().includes(q)
    ).slice(0, 8);
    setSearchResults(results);
  }, [searchQuery, students]);

  // Chart data
  const attendanceChartData = students.map(s => ({
    name: s.name.split(' ')[0],
    attendance: s.attendancePercent,
    absents: s.totalAbsents,
  }));

  const pieData = [
    { name: 'Present (100%)', value: students.filter(s => s.attendancePercent === 100).length },
    { name: 'Above 90%', value: students.filter(s => s.attendancePercent >= 90 && s.attendancePercent < 100).length },
    { name: 'Below 90%', value: students.filter(s => s.attendancePercent < 90).length },
  ];

  const topStudents = getTopStudentsByAttendance(5);
  const lowStudents = getLowestAttendanceStudents(5);

  const navItems = [
    { icon: FiHome, label: 'Dashboard', active: true },
    { icon: FiUsers, label: 'Classes' },
    { icon: FiBookOpen, label: 'Faculty' },
    { icon: FiCheckSquare, label: 'Student Attendance' },
    { icon: FiCheckSquare, label: 'Teacher Attendance' },
    { icon: FiBarChart2, label: 'Exams' },
    { icon: FiMessageSquare, label: 'Communications' },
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
            <motion.button key={item.label} className={`nav-item ${item.active ? 'active' : ''}`}
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
              <item.icon size={20} /><span>{item.label}</span>
            </motion.button>
          ))}
        </nav>
        <button className="logout-btn" onClick={() => setShowLogoutModal(true)}>
          <FiLogOut size={20} /><span>Logout</span>
        </button>
      </aside>

      {/* Main */}
      <main className="main-content">
        {/* Top Bar */}
        <header className="topbar">
          <div className="topbar-search">
            <FiSearch size={18} />
            <input type="text" placeholder="Search students, ID, phone..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
            {searchQuery && <button className="search-clear" onClick={() => setSearchQuery('')}><FiX size={16} /></button>}
          </div>
          {/* Search Results Dropdown */}
          {searchResults.length > 0 && (
            <div className="search-dropdown">
              {searchResults.map(s => (
                <div key={s.id} className="search-result" onClick={() => setSearchQuery('')}>
                  <span className="search-name">{s.name}</span>
                  <span className="search-meta">ID: {s.id} · {s.class} · {s.address}</span>
                </div>
              ))}
            </div>
          )}
          <div className="topbar-actions">
            <button className={`topbar-btn refresh-btn ${refreshing ? 'spinning' : ''}`} onClick={handleRefresh} title="Refresh Data" disabled={refreshing}>
              <FiRefreshCw size={18} />
            </button>
            <button className="topbar-btn export-btn" title="Export to PDF">
              <FiDownload size={18} /><span>Export PDF</span>
            </button>
          </div>
        </header>

        {/* Welcome */}
        <motion.div className="welcome-section" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <h1>Welcome Sir, <span className="welcome-name">{userName || 'Dr. Verma'}</span></h1>
          <p>Here is what's happening across your school today.</p>
        </motion.div>

        {/* Metric Boxes */}
        <div className="metrics-grid">
          <motion.div className="metric-box" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            whileHover={{ y: -3, boxShadow: '0 8px 24px rgba(15,23,42,0.12)' }} style={{ borderLeftColor: '#22C55E' }}>
            <div className="metric-icon" style={{ background: '#DCFCE7' }}>👨‍🎓</div>
            <div className="metric-value">{presentCount} <span className="metric-total">/ {totalCount}</span></div>
            <div className="metric-label">Students Present Today</div>
          </motion.div>

          <motion.div className="metric-box" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            whileHover={{ y: -3 }} style={{ borderLeftColor: attendPct >= 85 ? '#22C55E' : attendPct >= 70 ? '#F59E0B' : '#EF4444' }}>
            <div className="metric-icon" style={{ background: '#DBEAFE' }}>📊</div>
            <div className="metric-value">{attendPct}%</div>
            <div className="metric-label">Today's Attendance Rate</div>
          </motion.div>

          <motion.div className="metric-box" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            whileHover={{ y: -3 }} style={{ borderLeftColor: '#1E40AF' }}>
            <div className="metric-icon" style={{ background: '#EFF6FF' }}>👩‍🏫</div>
            <div className="metric-value">{teacherCount} <span className="metric-total">/ 2</span></div>
            <div className="metric-label">Teachers Present Today</div>
          </motion.div>

          <motion.div className="metric-box" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            whileHover={{ y: -3 }} style={{ borderLeftColor: '#3B82F6' }}>
            <div className="metric-icon" style={{ background: '#DBEAFE' }}>📈</div>
            <div className="metric-value">94%</div>
            <div className="metric-label">Yesterday's Attendance Rate</div>
          </motion.div>
        </div>

        {/* Charts Row */}
        <div className="charts-row">
          <motion.div className="chart-card chart-large" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
            <h3 className="chart-title">Student Attendance Overview</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={attendanceChartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#64748B' }} />
                <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  formatter={(value, name) => [name === 'attendance' ? `${value}%` : value, name === 'attendance' ? 'Attendance' : 'Absents']} />
                <Bar dataKey="attendance" fill="#3B82F6" radius={[6, 6, 0, 0]} animationDuration={800} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div className="chart-card chart-small" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
            <h3 className="chart-title">Attendance Distribution</h3>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={4} dataKey="value"
                  animationBegin={200} animationDuration={800}>
                  {pieData.map((_, i) => <Cell key={i} fill={CHART_COLORS[i]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Bottom Analysis Boxes */}
        <div className="analysis-row">
          {/* Top Performers */}
          <motion.div className="analysis-box" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} whileHover={{ y: -2 }}>
            <div className="analysis-header" style={{ borderBottomColor: '#22C55E' }}><span>🏆</span><h4>Top Attendance — All Students</h4></div>
            <div className="analysis-body">
              <div className="analysis-list">
                {topStudents.map((s, i) => (
                  <div key={s.id} className="analysis-item">
                    <span className="rank" style={{ background: i === 0 ? '#DCFCE7' : '#F1F5F9', color: i === 0 ? '#16A34A' : '#64748B' }}>#{i + 1}</span>
                    <div className="item-info"><span className="item-name">{s.name}</span><span className="item-meta">ID: {s.id} · {s.class}</span></div>
                    <span className="item-score" style={{ color: '#22C55E' }}>{s.attendancePercent}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Needs Attention */}
          <motion.div className="analysis-box" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} whileHover={{ y: -2 }}>
            <div className="analysis-header" style={{ borderBottomColor: '#F59E0B' }}><span>⚠️</span><h4>Needs Attention — Low Attendance</h4></div>
            <div className="analysis-body">
              <div className="analysis-list">
                {lowStudents.map((s, i) => (
                  <div key={s.id} className="analysis-item">
                    <span className="rank" style={{ background: '#FEF3C7', color: '#D97706' }}>#{i + 1}</span>
                    <div className="item-info"><span className="item-name">{s.name}</span><span className="item-meta">ID: {s.id} · {s.totalAbsents} absents</span></div>
                    <span className="item-score" style={{ color: s.attendancePercent < 85 ? '#EF4444' : '#F59E0B' }}>{s.attendancePercent}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Fee Status */}
          <motion.div className="analysis-box" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0 }} whileHover={{ y: -2 }}>
            <div className="analysis-header" style={{ borderBottomColor: '#3B82F6' }}><span>💰</span><h4>Fee Status Overview</h4></div>
            <div className="analysis-body">
              <div className="analysis-list">
                {students.slice(0, 5).map((s, i) => (
                  <div key={s.id} className="analysis-item">
                    <span className="rank" style={{ background: '#DBEAFE', color: '#1E40AF' }}>#{i + 1}</span>
                    <div className="item-info"><span className="item-name">{s.name}</span><span className="item-meta">ID: {s.id} · {s.class}</span></div>
                    <span className="item-score" style={{ color: '#1E40AF' }}>₹{s.fee.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Students Table */}
        <motion.div className="table-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}>
          <h3 className="chart-title">All Students — Class 1st</h3>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th><th>Name</th><th>Father</th><th>Phone</th><th>Attendance</th><th>Absents</th><th>Fee</th><th>City</th>
                </tr>
              </thead>
              <tbody>
                {students.map(s => (
                  <tr key={s.id}>
                    <td className="cell-id">{s.id}</td>
                    <td className="cell-name">{s.name}</td>
                    <td>{s.fatherName}</td>
                    <td className="cell-phone">{s.parentPhone}</td>
                    <td>
                      <span className={`badge ${s.attendancePercent >= 95 ? 'badge-success' : s.attendancePercent >= 85 ? 'badge-warning' : 'badge-danger'}`}>
                        {s.attendancePercent}%
                      </span>
                    </td>
                    <td>{s.totalAbsents}</td>
                    <td>₹{s.fee.toLocaleString()}</td>
                    <td>{s.address}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </main>

      {/* Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div className="toast" initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}>
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="modal-overlay" onClick={() => setShowLogoutModal(false)}>
          <motion.div className="modal-card" onClick={e => e.stopPropagation()} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <h3>Are you sure you want to logout?</h3>
            <p>You will need to login again to access your dashboard.</p>
            <div className="modal-actions">
              <button className="modal-btn cancel" onClick={() => setShowLogoutModal(false)}>Cancel</button>
              <button className="modal-btn confirm" onClick={() => logout()}>Yes, Logout</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default PrincipalDashboard;
