# 🚀 Anti Gravity Academy — School Management System

> A premium, enterprise-grade School Management Platform built with React + Firebase + Google Sheets.

---

## 📋 Overview

Anti Gravity Academy is a comprehensive school management system designed to serve **Principals**, **Teachers**, and **Parents** with real-time, accurate, beautifully presented school data. The platform digitizes attendance tracking, exam results, fee management, communications, and more.

### Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 19 + Vite 8 | UI framework and build tool |
| **Animations** | Framer Motion | Smooth page transitions, hover effects, count-up animations |
| **State** | Zustand | Lightweight global state management |
| **Charts** | Recharts | Dashboard analytics and attendance graphs |
| **Routing** | React Router v7 | Role-based navigation and protected routes |
| **Icons** | React Icons | Consistent icon library across all views |
| **Dates** | Day.js | Date formatting and academic year calculations |
| **PDF** | jsPDF + AutoTable | Export to PDF on every page |
| **Auth** | Firebase Auth | Email/password (admin/teacher) + Phone OTP (parent) |
| **Database** | Google Sheets API | Primary data store via Cloud Functions |
| **Cache** | Firebase Firestore | Session data, FCM tokens, performance cache |
| **Notifications** | Firebase Cloud Messaging | Push notifications to parent devices |
| **Storage** | Firebase Storage | PDFs, avatars, branding assets |
| **Functions** | Firebase Cloud Functions | Server-side Sheets access, OTP, notifications |
| **Hosting** | Netlify (primary) + Firebase Hosting (backup) | CDN-delivered, HTTPS, SPA routing |
| **Mobile** | PWA + TWA | Installable on Android, Play Store ready |

---

## 🗂 Project Structure

```
anti-gravity-school-pro/
├── public/                          # Static assets served as-is
│   ├── favicon.svg                  # School favicon
│   ├── robots.txt                   # SEO crawler config
│   ├── _redirects                   # Netlify SPA fallback
│   ├── icons/                       # PWA icons (192x192, 512x512)
│   └── .well-known/
│       └── assetlinks.json          # TWA verification for Play Store
│
├── src/                             # Application source code
│   ├── main.jsx                     # React entry point
│   ├── App.jsx                      # Root component with routing
│   ├── index.css                    # Global design system tokens
│   ├── App.css                      # App-level component styles
│   │
│   ├── animations/                  # Framer Motion animation presets
│   ├── assets/images/               # School logo, illustrations
│   ├── config/                      # Routes, theme tokens, role definitions
│   ├── hooks/                       # Custom hooks (useOnlineStatus, useCountUp, etc.)
│   ├── store/                       # Zustand state stores
│   ├── utils/                       # Utility functions (formatters, matchers)
│   │
│   ├── components/
│   │   ├── auth/                    # Login tabs, OTP input, password field
│   │   ├── charts/                  # Attendance graphs, pie charts, bar charts
│   │   ├── common/                  # MetricBox, SkeletonLoader, Toast, Modal
│   │   ├── layout/                  # MainLayout, Sidebar, TopNavBar
│   │   └── modals/                  # BrochureModal, LogoutModal, ProfileModal
│   │
│   ├── views/
│   │   ├── landing/                 # Landing page + authentication panel
│   │   ├── principal/               # Principal dashboard + all admin tabs
│   │   ├── teacher/                 # Teacher dashboard + class management
│   │   ├── parent/                  # Parent dashboard + child overview
│   │   └── shared/                  # Terms of Service, Privacy Policy, 404
│   │
│   └── services/
│       ├── firebase/                # Firebase init, auth, firestore, FCM, storage
│       ├── sheets/                  # Google Sheets data service (MCP-ready)
│       ├── pdf/                     # PDF generation service
│       └── notifications/           # FCM token management and dispatch
│
├── functions/                       # Firebase Cloud Functions (serverless)
│   ├── package.json                 # Cloud Functions dependencies
│   ├── index.js                     # Functions entry point
│   └── helpers/
│       ├── sheetsHelper.js          # Google Sheets API read/write
│       ├── authHelper.js            # Token verification and role resolution
│       └── notificationHelper.js    # FCM push notification dispatch
│
├── index.html                       # HTML entry with Inter font + PWA meta
├── vite.config.js                   # Vite + React + PWA + code splitting
├── package.json                     # Project dependencies
├── netlify.toml                     # Netlify deployment config
├── firebase.json                    # Firebase services config
├── firestore.rules                  # Firestore security rules
├── firestore.indexes.json           # Firestore query indexes
├── storage.rules                    # Firebase Storage security rules
├── .firebaserc                      # Firebase project alias
├── .env.example                     # Environment variable template
├── .gitignore                       # Git ignore patterns
└── README.md                        # This file
```

---

## 🔧 Environment Variables

Copy `.env.example` to `.env` and fill in your values:

| Variable | Description |
|----------|-------------|
| `VITE_FIREBASE_API_KEY` | Firebase project API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth domain |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase Storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | FCM sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase app ID |
| `VITE_FIREBASE_MEASUREMENT_ID` | Google Analytics measurement ID |
| `VITE_FIREBASE_VAPID_KEY` | FCM VAPID key for web push |
| `VITE_GOOGLE_SHEET_ID` | Google Sheets spreadsheet ID |
| `VITE_CLOUD_FUNCTIONS_URL` | Cloud Functions base URL |
| `VITE_SCHOOL_NAME` | School display name |
| `VITE_SCHOOL_TAGLINE` | School tagline/motto |
| `VITE_SCHOOL_PRIMARY_COLOR` | Primary brand color (hex) |
| `VITE_SCHOOL_SECONDARY_COLOR` | Secondary accent color (hex) |
| `VITE_ACADEMIC_YEAR` | Current academic year (e.g., 2026-2027) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- npm 10+
- Firebase CLI (`npm install -g firebase-tools`)
- A Google Cloud Service Account with Sheets API access

### Local Development

```bash
# 1. Clone the repository
git clone <repo-url>
cd anti-gravity-school-pro

# 2. Install frontend dependencies
npm install

# 3. Install Cloud Functions dependencies
cd functions && npm install && cd ..

# 4. Copy and configure environment variables
cp .env.example .env
# Edit .env with your Firebase and Google Sheets credentials

# 5. Start development server
npm run dev
```

### Netlify Deployment

```bash
# Build for production
npm run build

# The dist/ folder is ready for Netlify
# Set all VITE_* environment variables in Netlify Dashboard → Site Settings → Environment Variables
```

### Firebase Deployment

```bash
# Deploy Cloud Functions
firebase deploy --only functions

# Deploy Firestore rules
firebase deploy --only firestore:rules

# Deploy Storage rules
firebase deploy --only storage
```

---

## 👥 User Roles

| Role | Auth Method | Dashboard Access |
|------|------------|-----------------|
| **Principal** | Email + Password (verified against Google Sheets) | Full access — all data, all tabs |
| **Teacher** | Email + Password (verified against Google Sheets) | Assigned class data, attendance marking, exam entry |
| **Parent** | Phone + OTP (Firebase Phone Auth) | Own child's data — attendance, results, fees |

---

## 📊 Google Sheets Structure

Each academic year uses a separate spreadsheet with these tabs:

| Tab Name | Purpose |
|----------|---------|
| `Students_Master` | Complete student registry |
| `Teachers_Master` | Complete teacher registry |
| `Attendance_Students` | Daily student attendance records |
| `Attendance_Teachers` | Daily teacher attendance records |
| `Exam_Results` | Subject-wise marks and grades |
| `Fee_Management` | Fee records, payments, and balances |
| `Communications_Log` | Sent notifications and messages |
| `Complaints` | Parent complaints and status |
| `Feedback_Ratings` | Parent ratings for teachers |
| `Class_Sections` | Dynamic class and section definitions |

---

## 📱 PWA & Play Store

The app is a Progressive Web App (PWA) installable directly from Chrome on Android. For Play Store publication, wrap the PWA using a Trusted Web Activity (TWA). Update the SHA256 fingerprint in `public/.well-known/assetlinks.json` with your Android signing key.

---

## 📄 License

Proprietary — Anti Gravity Academy. All rights reserved.
