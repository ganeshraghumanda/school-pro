import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiLock, FiEye, FiEyeOff, FiPhone, FiArrowLeft, FiLogIn } from 'react-icons/fi';
import { HiAcademicCap } from 'react-icons/hi2';
import useAuthStore from '../../store/useAuthStore';
import './LandingPage.css';

const LandingPage = () => {
  const [activeTab, setActiveTab] = useState('Principal');
  const tabs = ['Principal', 'Teacher', 'Parent'];

  return (
    <div className="landing-page">
      {/* Left — School Identity Panel */}
      <motion.div
        className="landing-left"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Floating background shapes */}
        <div className="bg-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>

        <div className="landing-left-content">
          {/* Logo */}
          <motion.div
            className="school-logo"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="logo-icon">
              <HiAcademicCap size={42} />
            </div>
          </motion.div>

          {/* School Name */}
          <motion.h1
            className="school-name"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Anti Gravity Academy
          </motion.h1>

          <motion.p
            className="school-tagline"
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            Igniting Minds, Shaping Futures
          </motion.p>

          {/* Quote */}
          <motion.blockquote
            className="school-quote"
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            "Education is not the filling of a pail, but the lighting of a fire."
            <cite>— W.B. Yeats</cite>
          </motion.blockquote>

          {/* Info Cards */}
          <motion.div
            className="info-cards"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <div className="info-card">
              <span className="info-value">2026-27</span>
              <span className="info-label">Academic Year</span>
            </div>
            <div className="info-card">
              <span className="info-value">500+</span>
              <span className="info-label">Students</span>
            </div>
            <div className="info-card">
              <span className="info-value">30+</span>
              <span className="info-label">Faculty</span>
            </div>
            <div className="info-card">
              <span className="info-value">Est. 2005</span>
              <span className="info-label">Founded</span>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Right — Login Panel */}
      <motion.div
        className="landing-right"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
      >
        <div className="login-panel">
          <h2 className="login-title">Welcome Back</h2>
          <p className="login-subtitle">Sign in to access your dashboard</p>

          {/* Tabs */}
          <div className="login-tabs">
            {tabs.map((tab, i) => (
              <motion.button
                key={tab}
                className={`login-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div className="tab-indicator" layoutId="tabIndicator" />
                )}
              </motion.button>
            ))}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === 'Principal' && <EmailLoginForm key="principal" role="Principal" />}
            {activeTab === 'Teacher' && <EmailLoginForm key="teacher" role="Teacher" />}
            {activeTab === 'Parent' && <PhoneLoginForm key="parent" />}
          </AnimatePresence>

          {/* Terms */}
          <p className="login-terms">
            By continuing, you agree to our{' '}
            <a href="#terms">Terms of Service</a> and{' '}
            <a href="#privacy">Privacy Policy</a>
          </p>
        </div>

        {/* Recaptcha container for phone auth */}
        <div id="recaptcha-container"></div>
      </motion.div>
    </div>
  );
};

/* ==========================================
   Email + Password Login (Principal/Teacher)
   ========================================== */
const EmailLoginForm = ({ role }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const { loginWithCredentials, loginLoading, loginError, clearError } = useAuthStore();

  useEffect(() => {
    clearError();
    setErrors({});
  }, [role]);

  const validate = () => {
    const errs = {};
    if (!email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Please enter a valid email address';
    if (!password) errs.password = 'Password cannot be empty';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    await loginWithCredentials(email, password, role);
  };

  return (
    <motion.form
      className="login-form"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      {/* Email */}
      <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
        <label htmlFor={`email-${role}`}>Email Address</label>
        <div className="input-wrapper">
          <FiMail className="input-icon" />
          <input
            id={`email-${role}`}
            type="email"
            placeholder={`Enter ${role.toLowerCase()} email`}
            value={email}
            onChange={(e) => { setEmail(e.target.value); setErrors(p => ({ ...p, email: '' })); clearError(); }}
            autoComplete="email"
          />
        </div>
        {errors.email && <motion.span className="field-error" initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}>{errors.email}</motion.span>}
      </div>

      {/* Password */}
      <div className={`form-group ${errors.password ? 'has-error' : ''}`}>
        <label htmlFor={`password-${role}`}>Password</label>
        <div className="input-wrapper">
          <FiLock className="input-icon" />
          <input
            id={`password-${role}`}
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setErrors(p => ({ ...p, password: '' })); clearError(); }}
            autoComplete="current-password"
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            tabIndex={-1}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
          </button>
        </div>
        {errors.password && <motion.span className="field-error" initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}>{errors.password}</motion.span>}
      </div>

      {/* Firebase Auth Error */}
      {loginError && (
        <motion.div
          className="auth-error"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          {loginError}
        </motion.div>
      )}

      {/* Submit */}
      <motion.button
        type="submit"
        className="login-btn"
        disabled={loginLoading}
        whileHover={{ scale: loginLoading ? 1 : 1.02 }}
        whileTap={{ scale: loginLoading ? 1 : 0.98 }}
      >
        {loginLoading ? (
          <span className="btn-loading">
            <span className="btn-spinner"></span>
            Verifying...
          </span>
        ) : (
          <span className="btn-content">
            <FiLogIn size={18} />
            Continue to Dashboard
          </span>
        )}
      </motion.button>
    </motion.form>
  );
};

/* ==========================================
   Phone + OTP Login (Parent)
   ========================================== */
const PhoneLoginForm = () => {
  const [step, setStep] = useState('phone'); // 'phone' | 'otp'
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [phoneError, setPhoneError] = useState('');
  const [otpError, setOtpError] = useState('');
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const { setParentUser } = useAuthStore();

  // Countdown timer
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => setCountdown(c => c - 1), 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length !== 10) {
      setPhoneError('Please enter a valid 10-digit mobile number');
      return;
    }
    setSendingOtp(true);
    setPhoneError('');

    try {
      // Import dynamically to avoid issues if Firebase Phone Auth not configured
      const { sendOTP } = await import('../../services/firebase/authService');
      const result = await sendOTP(`+91${cleaned}`);
      if (result.success) {
        setStep('otp');
        setCountdown(60);
      } else {
        setPhoneError(result.message);
      }
    } catch (err) {
      setPhoneError('OTP service is not configured yet. Please contact the school.');
    }
    setSendingOtp(false);
  };

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setOtpError('');

    // Auto-advance
    if (value && index < 5) {
      const next = document.getElementById(`otp-${index + 1}`);
      if (next) next.focus();
    }
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prev = document.getElementById(`otp-${index - 1}`);
      if (prev) prev.focus();
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length !== 6) {
      setOtpError('Please enter all 6 digits');
      return;
    }
    setVerifyingOtp(true);
    setOtpError('');

    try {
      const { verifyOTP } = await import('../../services/firebase/authService');
      const result = await verifyOTP(code);
      if (result.success) {
        setParentUser(result.user, 'Parent');
      } else {
        setOtpError(result.message);
      }
    } catch (err) {
      setOtpError('Verification failed. Please try again.');
    }
    setVerifyingOtp(false);
  };

  const maskedPhone = phone ? `****${phone.slice(-4)}` : '';

  return (
    <AnimatePresence mode="wait">
      {step === 'phone' ? (
        <motion.form
          key="phone-step"
          className="login-form"
          onSubmit={handleSendOtp}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <div className={`form-group ${phoneError ? 'has-error' : ''}`}>
            <label htmlFor="parent-phone">Registered Mobile Number</label>
            <div className="input-wrapper">
              <FiPhone className="input-icon" />
              <span className="country-code">+91</span>
              <input
                id="parent-phone"
                type="tel"
                placeholder="Enter 10-digit mobile number"
                value={phone}
                onChange={(e) => { setPhone(e.target.value.replace(/\D/g, '').slice(0, 10)); setPhoneError(''); }}
                inputMode="numeric"
                maxLength={10}
                className="phone-input"
              />
            </div>
            {phoneError && <motion.span className="field-error" initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}>{phoneError}</motion.span>}
          </div>

          <motion.button
            type="submit"
            className="login-btn"
            disabled={sendingOtp}
            whileHover={{ scale: sendingOtp ? 1 : 1.02 }}
            whileTap={{ scale: sendingOtp ? 1 : 0.98 }}
          >
            {sendingOtp ? (
              <span className="btn-loading"><span className="btn-spinner"></span>Sending OTP...</span>
            ) : (
              <span className="btn-content"><FiPhone size={18} />Send OTP</span>
            )}
          </motion.button>
        </motion.form>
      ) : (
        <motion.form
          key="otp-step"
          className="login-form"
          onSubmit={handleVerifyOtp}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <button type="button" className="back-btn" onClick={() => { setStep('phone'); setOtp(['','','','','','']); }}>
            <FiArrowLeft size={16} /> Back
          </button>

          <p className="otp-message">
            A 6-digit verification code has been sent to <strong>{maskedPhone}</strong>
          </p>

          <div className="otp-inputs">
            {otp.map((digit, i) => (
              <motion.input
                key={i}
                id={`otp-${i}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(i, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(i, e)}
                className="otp-box"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.05 }}
              />
            ))}
          </div>

          {otpError && <motion.div className="auth-error" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{otpError}</motion.div>}

          {countdown > 0 && (
            <p className="otp-countdown">Resend OTP in <strong>{countdown}s</strong></p>
          )}
          {countdown <= 0 && step === 'otp' && (
            <button type="button" className="resend-btn" onClick={() => { setStep('phone'); setOtp(['','','','','','']); }}>
              Resend OTP
            </button>
          )}

          <motion.button
            type="submit"
            className="login-btn"
            disabled={verifyingOtp}
            whileHover={{ scale: verifyingOtp ? 1 : 1.02 }}
            whileTap={{ scale: verifyingOtp ? 1 : 0.98 }}
          >
            {verifyingOtp ? (
              <span className="btn-loading"><span className="btn-spinner"></span>Verifying...</span>
            ) : (
              <span className="btn-content"><FiLogIn size={18} />Verify OTP</span>
            )}
          </motion.button>
        </motion.form>
      )}
    </AnimatePresence>
  );
};

export default LandingPage;
