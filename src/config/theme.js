// Theme tokens — single source of truth for the entire design system
const theme = {
  colors: {
    primary: import.meta.env.VITE_SCHOOL_PRIMARY_COLOR || '#1E40AF',
    primaryLight: '#3B82F6',
    primaryDark: '#1E3A8A',
    secondary: import.meta.env.VITE_SCHOOL_SECONDARY_COLOR || '#7C3AED',
    secondaryLight: '#A78BFA',

    success: '#22C55E',
    successLight: '#DCFCE7',
    danger: '#EF4444',
    dangerLight: '#FEE2E2',
    warning: '#F59E0B',
    warningLight: '#FEF3C7',
    info: '#3B82F6',
    infoLight: '#DBEAFE',

    bg: '#F1F5F9',
    bgCard: '#FFFFFF',
    bgSidebar: '#0F172A',
    bgSidebarHover: '#1E293B',

    text: '#1E293B',
    textSecondary: '#64748B',
    textMuted: '#94A3B8',
    textWhite: '#FFFFFF',

    border: '#E2E8F0',
    borderLight: '#F1F5F9',

    shadow: 'rgba(15, 23, 42, 0.08)',
    shadowMd: 'rgba(15, 23, 42, 0.12)',
  },

  font: {
    family: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    sizeXs: '0.75rem',    // 12px
    sizeSm: '0.8125rem',   // 13px
    sizeBase: '0.875rem',  // 14px
    sizeMd: '1rem',        // 16px
    sizeLg: '1.125rem',    // 18px
    sizeXl: '1.25rem',     // 20px
    size2xl: '1.5rem',     // 24px
    size3xl: '1.75rem',    // 28px
    size4xl: '2rem',       // 32px
    sizeMetric: '2.5rem',  // 40px

    weightLight: 300,
    weightRegular: 400,
    weightMedium: 500,
    weightSemibold: 600,
    weightBold: 700,
    weightExtrabold: 800,
  },

  radius: {
    sm: '6px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px',
  },

  transition: {
    fast: '150ms ease',
    base: '200ms ease',
    smooth: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
    page: '400ms cubic-bezier(0.4, 0, 0.2, 1)',
    modal: '250ms cubic-bezier(0.4, 0, 0.2, 1)',
    countUp: '1000ms ease-out',
  },

  shadow: {
    sm: '0 1px 3px rgba(15, 23, 42, 0.06)',
    md: '0 4px 12px rgba(15, 23, 42, 0.08)',
    lg: '0 8px 24px rgba(15, 23, 42, 0.12)',
    xl: '0 16px 48px rgba(15, 23, 42, 0.16)',
    card: '0 1px 3px rgba(15, 23, 42, 0.04), 0 4px 12px rgba(15, 23, 42, 0.06)',
    cardHover: '0 8px 24px rgba(15, 23, 42, 0.12), 0 2px 8px rgba(15, 23, 42, 0.06)',
  },

  breakpoint: {
    mobile: '768px',
    tablet: '1024px',
    desktop: '1025px',
  },

  school: {
    name: import.meta.env.VITE_SCHOOL_NAME || 'Anti Gravity Academy',
    tagline: import.meta.env.VITE_SCHOOL_TAGLINE || 'Igniting Minds, Shaping Futures',
    academicYear: import.meta.env.VITE_ACADEMIC_YEAR || '2026-2027',
    established: import.meta.env.VITE_SCHOOL_ESTABLISHED || '2005',
    quote: '"Education is not the filling of a pail, but the lighting of a fire." — W.B. Yeats',
  }
};

export default theme;
