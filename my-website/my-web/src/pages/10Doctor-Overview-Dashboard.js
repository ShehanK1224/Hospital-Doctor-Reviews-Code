/**
 * MediVault — Doctor Overview Dashboard
 * ======================================
 * A premium, fully responsive React dashboard for medical practitioners.
 *
 * Design System:
 * Primary Blue   : #0052CC  → active nav, primary buttons, focus rings
 * Accent Teal    : #00A3C4  → positive metrics, CTAs, booked slots
 * Background     : #F4F7FE  → soft gray-blue canvas
 * Card Surface   : #FFFFFF  → pure white cards
 * Geometry       : rounded-2xl (16px) inner modules · rounded-3xl (24px) layout blocks
 * Shadows        : shadow-[0_8px_30px_rgb(0,0,0,0.04)] + border border-slate-100
 *
 * Responsive Breakpoints (Tailwind):
 * Mobile   < 640px   → single-column, sidebar hidden, bottom nav shown
 * Tablet   641–1024px → icon-only sidebar (w-20), 2-col metric grid
 * Desktop  > 1024px  → full sidebar (w-64), 3-col metrics, split ops center
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 1. React Router එකතු කරන ලදී (UI වෙනස් නොවේ)
import {
  LayoutDashboard,
  User,
  Link,
  QrCode,
  Calendar,
  Star,
  LogOut,
  Bell,
  ArrowRight,
  Users,
  Building,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  RefreshCw,
} from "lucide-react";

// ─────────────────────────────────────────────
// DATA CONSTANTS
// ─────────────────────────────────────────────

/** Navigation items with icon components and slugs */
const NAV_ITEMS = [
  { id: "overview",     label: "Overview",                        Icon: LayoutDashboard, path: "/doctor/overview" },
  { id: "profile",      label: "Doctor Profile",                  Icon: User,            path: "/doctor/profile" },
  { id: "affiliations", label: "Hospital Affiliations",           Icon: Link,            path: "/doctor/affiliations" },
  { id: "qrscan",       label: "Patient Consultation & QR Scan",  Icon: QrCode,          path: "/doctor/consultation" },
  { id: "schedules",    label: "Schedules & Bookings",            Icon: Calendar,        path: "/doctor/schedules" },
  { id: "reviews",      label: "My Reviews",                      Icon: Star,            path: "/doctor/reviews" },
];

/** Today's appointment queue rows */
const APPOINTMENTS = [
  {
    token: "#11", name: "Dilrukshi Jayawardena", hospital: "City Central",
    time: "08:00 AM", status: "completed",
  },
  {
    token: "#12", name: "Roshan Silva",          hospital: "Lanka Medical",
    time: "08:45 AM", status: "completed",
  },
  {
    token: "#13", name: "Nimal Perera",           hospital: "City Central",
    time: "09:15 AM", status: "active",
  },
  {
    token: "#14", name: "Amali Fernando",         hospital: "General Hospital",
    time: "09:45 AM", status: "waiting",
  },
  {
    token: "#15", name: "Kamal Dissanayake",      hospital: "Apollo Medical",
    time: "10:15 AM", status: "waiting",
  },
];

/** Live booking alert feed items */
const ALERTS = [
  {
    type: "new",
    text: "New booking: Saman Wickramasinghe registered for token #18 at City Central",
    time: "2 min ago",
  },
  {
    type: "update",
    text: "Session update: General Hospital extended your PM session by 30 min",
    time: "18 min ago",
  },
  {
    type: "new",
    text: "New booking: Priya Mudalige registered for token #17 at Apollo Medical",
    time: "34 min ago",
  },
  {
    type: "info",
    text: "Reminder: Lanka Medical afternoon session starts at 2:00 PM",
    time: "1 hr ago",
  },
];

/** Calendar data for June 2026 */
const CALENDAR = {
  month: "June 2026",
  offset: 1, 
  days: 30,
  today: 6,
  booked: new Set([2, 3, 5, 9, 10, 12, 16, 17, 19, 23, 24, 26, 30]),
};

/** Today's time slot availability blocks */
const TIME_SLOTS = [
  { label: "8 AM – 10 AM",  booked: true  },
  { label: "10 AM – 12 PM", booked: true  },
  { label: "12 PM – 2 PM",  booked: false },
  { label: "2 PM – 4 PM",   booked: true  },
  { label: "4 PM – 6 PM",   booked: false },
];

// ─────────────────────────────────────────────
// SMALL HELPER COMPONENTS
// ─────────────────────────────────────────────
function StatusBadge({ status }) {
  const styles = {
    waiting:   "bg-yellow-100 text-yellow-800",
    active:    "bg-green-100  text-green-800",
    completed: "bg-slate-100  text-slate-500",
  };
  const labels = {
    waiting:   "Waiting",
    active:    "In Consultation",
    completed: "Completed",
  };
  return (
    <span
      className={`text-[11px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}

function AlertDot({ type }) {
  const colors = {
    new:    "bg-[#00A3C4]",
    update: "bg-amber-400",
    info:   "bg-[#0052CC]",
  };
  return (
    <span
      className={`w-2 h-2 rounded-full flex-shrink-0 mt-1 ${colors[type]}`}
    />
  );
}

function QRCodeSVG({ size = 44 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Doctor QR code"
    >
      <rect x="2"  y="2"  width="14" height="14" rx="1.5" fill="#0052CC" opacity="0.15" />
      <rect x="4"  y="4"  width="10" height="10" rx="1"   fill="#0052CC" />
      <rect x="6"  y="6"  width="6"  height="6"  rx="0.5" fill="#fff" />

      <rect x="24" y="2"  width="14" height="14" rx="1.5" fill="#0052CC" opacity="0.15" />
      <rect x="26" y="4"  width="10" height="10" rx="1"   fill="#0052CC" />
      <rect x="28" y="6"  width="6"  height="6"  rx="0.5" fill="#fff" />

      <rect x="2"  y="24" width="14" height="14" rx="1.5" fill="#0052CC" opacity="0.15" />
      <rect x="4"  y="26" width="10" height="10" rx="1"   fill="#0052CC" />
      <rect x="6"  y="28" width="6"  height="6"  rx="0.5" fill="#fff" />

      <rect x="18" y="2"  width="4" height="4" rx="0.5" fill="#0052CC" />
      <rect x="18" y="8"  width="4" height="2" rx="0.5" fill="#0052CC" />
      <rect x="18" y="12" width="2" height="4" rx="0.5" fill="#0052CC" />
      <rect x="22" y="18" width="4" height="4" rx="0.5" fill="#0052CC" />
      <rect x="18" y="18" width="2" height="2" rx="0.5" fill="#0052CC" />
      <rect x="2"  y="18" width="4" height="4" rx="0.5" fill="#0052CC" />
      <rect x="8"  y="18" width="6" height="2" rx="0.5" fill="#0052CC" />
      <rect x="18" y="24" width="2" height="4" rx="0.5" fill="#0052CC" />
      <rect x="22" y="26" width="4" height="2" rx="0.5" fill="#0052CC" />
      <rect x="28" y="20" width="10" height="2" rx="0.5" fill="#0052CC" />
      <rect x="30" y="24" width="4" height="4" rx="0.5" fill="#0052CC" />
      <rect x="26" y="28" width="2" height="8" rx="0.5" fill="#0052CC" />
      <rect x="30" y="30" width="8" height="2" rx="0.5" fill="#0052CC" />
      <rect x="36" y="26" width="2" height="6" rx="0.5" fill="#0052CC" />
      <rect x="2"  y="22" width="2" height="2" rx="0.5" fill="#0052CC" />
      <rect x="6"  y="24" width="4" height="2" rx="0.5" fill="#0052CC" />
      <rect x="8"  y="28" width="2" height="4" rx="0.5" fill="#0052CC" />
      <rect x="12" y="22" width="4" height="4" rx="0.5" fill="#0052CC" />
    </svg>
  );
}

// ─────────────────────────────────────────────
// SIDEBAR COMPONENT (Linked via React Router)
// ─────────────────────────────────────────────
function Sidebar({ activeNav, setActiveNav }) {
  const navigate = useNavigate(); // 👈 2. useNavigate සක්‍රීය කරන ලදී

  const handleNavClick = (id, path) => {
    setActiveNav(id);
    navigate(path); // 👈 අදාළ පිටුවට යොමු කිරීම
  };

  return (
    <aside
      className="
        hidden md:flex flex-col
        md:w-20 lg:w-64
        bg-white border-r border-slate-100
        shadow-[0_8px_30px_rgb(0,0,0,0.04)]
        rounded-r-3xl
        py-6 md:px-3 lg:px-4
        gap-0 flex-shrink-0
        transition-all duration-300
        z-10
      "
    >
      {/* ── Brand Logo Linked ── */}
      <div 
        onClick={() => navigate('/')}
        className="flex items-center gap-3 px-1 pb-6 border-b border-slate-100 mb-5 cursor-pointer"
      >
        <div className="w-9 h-9 bg-[#0052CC] rounded-xl flex items-center justify-center flex-shrink-0">
          <span className="text-white text-base">✚</span>
        </div>
        <span className="hidden lg:block text-[18px] font-semibold text-slate-900 whitespace-nowrap">
          MediVault
        </span>
      </div>

      {/* ── Doctor Profile Snippet ── */}
      <div className="flex items-center gap-3 bg-slate-50 rounded-2xl p-3 mb-5 md:justify-center lg:justify-start">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0"
          style={{ background: "linear-gradient(135deg, #0052CC, #00A3C4)" }}
        >
          KA
        </div>
        <div className="hidden lg:block overflow-hidden">
          <p className="text-[13px] font-medium text-slate-900 truncate">
            Dr. Kasun Alwis
          </p>
          <span className="text-[10px] text-green-700 bg-green-100 rounded-full px-2 py-0.5 inline-block mt-0.5 whitespace-nowrap">
            ✓ Verified Practitioner
          </span>
        </div>
      </div>

      <p className="hidden lg:block text-[10px] uppercase tracking-widest text-slate-400 px-2 mb-2">
        Main Menu
      </p>

      {/* ── Navigation Items Linked ── */}
      <nav className="flex flex-col gap-1 flex-1">
        {NAV_ITEMS.map(({ id, label, Icon, path }) => {
          const isActive = activeNav === id;
          return (
            <button
              key={id}
              onClick={() => handleNavClick(id, path)} // 👈 ක්ලික් කිරීම් සක්‍රීය කරන ලදී
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200
                md:justify-center lg:justify-start
                text-left w-full
                ${
                  isActive
                    ? "bg-[#0052CC]/10 text-[#0052CC] font-medium"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                }
              `}
              aria-current={isActive ? "page" : undefined}
              title={label}
            >
              <Icon size={18} className="flex-shrink-0" aria-hidden="true" />
              <span className="hidden lg:block text-[13px] truncate">{label}</span>
            </button>
          );
        })}
      </nav>

      {/* ── Logout Button Linked ── */}
      <div className="border-t border-slate-100 pt-4 mt-2">
        <button
          onClick={() => navigate('/')} // 👈 Logout වූ විට මුල් පිටුවට යයි
          className="
            flex items-center gap-3 px-3 py-2.5 rounded-xl
            text-red-500 hover:bg-red-50 transition-all duration-200
            md:justify-center lg:justify-start w-full
          "
          title="Logout"
        >
          <LogOut size={18} aria-hidden="true" />
          <span className="hidden lg:block text-[13px]">Logout</span>
        </button>
      </div>
    </aside>
  );
}

// ─────────────────────────────────────────────
// MOBILE DRAWER OVERLAY (Linked via React Router)
// ─────────────────────────────────────────────
function MobileDrawer({ open, onClose, activeNav, setActiveNav }) {
  const navigate = useNavigate(); // 👈 useNavigate සක්‍රීය කරන ලදී

  if (!open) return null;

  const handleMobileNavClick = (id, path) => {
    setActiveNav(id);
    navigate(path);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 md:hidden"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-2xl rounded-r-3xl p-6 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <div onClick={() => { navigate('/'); onClose(); }} className="flex items-center gap-3 cursor-pointer">
            <div className="w-9 h-9 bg-[#0052CC] rounded-xl flex items-center justify-center">
              <span className="text-white">✚</span>
            </div>
            <span className="text-lg font-semibold text-slate-900">MediVault</span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-500"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex items-center gap-3 bg-slate-50 rounded-2xl p-3 mb-6">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium flex-shrink-0"
            style={{ background: "gradient(135deg, #0052CC, #00A3C4)" }}
          >
            KA
          </div>
          <div>
            <p className="text-[13px] font-medium text-slate-900">Dr. Kasun Alwis</p>
            <span className="text-[10px] text-green-700 bg-green-100 rounded-full px-2 py-0.5 inline-block mt-0.5">
              ✓ Verified Practitioner
            </span>
          </div>
        </div>

        <nav className="flex flex-col gap-1 flex-1">
          {NAV_ITEMS.map(({ id, label, Icon, path }) => {
            const isActive = activeNav === id;
            return (
              <button
                key={id}
                onClick={() => handleMobileNavClick(id, path)} // 👈 මොබයිල් මෙනු බටන්ස් ලින්ක් කිරීම
                className={`
                  flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 text-left w-full
                  ${isActive
                    ? "bg-[#0052CC]/10 text-[#0052CC] font-medium"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                  }
                `}
              >
                <Icon size={18} aria-hidden="true" />
                <span className="text-[13px]">{label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 pt-4 mt-2">
          <button 
            onClick={() => { navigate('/'); onClose(); }} // 👈 මොබයිල් Logout ලින්ක් කිරීම
            className="flex items-center gap-3 px-3 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all w-full"
          >
            <LogOut size={18} />
            <span className="text-[13px]">Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// MOBILE BOTTOM NAV (Linked via React Router)
// ─────────────────────────────────────────────
function MobileBottomNav({ activeNav, setActiveNav }) {
  const navigate = useNavigate(); // 👈 useNavigate සක්‍රීය කරන ලදී

  const items = [
    { id: "overview",   label: "Overview",   Icon: LayoutDashboard, path: "/doctor/overview" },
    { id: "profile",    label: "Profile",    Icon: User,            path: "/doctor/profile" },
    { id: "qrscan",     label: "QR",         Icon: QrCode,          path: "/doctor/consultation" },
    { id: "schedules",  label: "Schedule",   Icon: Calendar,        path: "/doctor/schedules" },
    { id: "reviews",    label: "Reviews",    Icon: Star,            path: "/doctor/reviews" },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 z-40 pb-safe"
      aria-label="Mobile navigation"
    >
      <div className="flex justify-around py-2">
        {items.map(({ id, label, Icon, path }) => {
          const isActive = activeNav === id;
          return (
            <button
              key={id}
              onClick={() => { setActiveNav(id); navigate(path); }} // 👈 මොබයිල් Bottom Nav එක ලින්ක් කිරීම
              className={`flex flex-col items-center gap-0.5 px-3 py-2 min-h-[48px] justify-center transition-colors ${
                isActive ? "text-[#0052CC]" : "text-slate-400"
              }`}
              aria-label={label}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon size={20} aria-hidden="true" />
              <span className="text-[10px] font-medium">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

// ─────────────────────────────────────────────
// TOP HEADER BAR
// ─────────────────────────────────────────────
function TopBar({ onHamburger }) {
  const navigate = useNavigate(); // 👈 useNavigate සක්‍රීය කරන ලදී

  return (
    <header className="bg-white border-b border-slate-100 px-4 md:px-6 lg:px-8 py-4 flex items-center gap-4 flex-wrap">
      <button
        onClick={onHamburger}
        className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl hover:bg-slate-50 text-slate-500 min-h-[48px] min-w-[48px]"
        aria-label="Open navigation menu"
      >
        <Menu size={22} />
      </button>

      <div className="flex-1 min-w-0">
        <h1 className="text-[17px] md:text-[18px] font-semibold text-slate-900 truncate">
          Doctor Dashboard Overview
        </h1>
        <p className="text-[12px] text-slate-400 mt-0.5">
          Saturday, 6 June 2026
        </p>
      </div>

      <div className="hidden sm:flex items-center gap-3 bg-[#f8faff] border border-[#0052CC]/15 rounded-2xl px-4 py-2.5">
        <div className="w-12 h-12 bg-white rounded-xl border border-slate-100 flex items-center justify-center">
          <QRCodeSVG size={40} />
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-[11px] text-slate-400">Doctor QR Identity</span>
          <span className="text-[12px] font-medium text-slate-800">MV-KA-2024-0391</span>
          <div className="flex gap-1.5 mt-1">
            <button 
              onClick={() => navigate('/doctor/consultation')} // 👈 QR බටන් එක ලින්ක් කරන ලදී
              className="flex items-center gap-1 text-[11px] text-[#0052CC] bg-white border border-slate-200 rounded-lg px-2 py-1 hover:bg-slate-50 transition-colors min-h-[28px]"
            >
              <Eye size={11} aria-hidden="true" />
              Show Full QR
            </button>
            <button className="flex items-center gap-1 text-[11px] text-white bg-[#0052CC] border border-[#0052CC] rounded-lg px-2 py-1 hover:bg-[#003fa3] transition-colors min-h-[28px]">
              <Download size={11} aria-hidden="true" />
              Download
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          className="relative w-10 h-10 rounded-full bg-[#f8faff] border border-slate-100 flex items-center justify-center hover:bg-slate-50 transition-colors min-h-[48px] min-w-[48px]"
          aria-label="Notifications"
        >
          <Bell size={18} className="text-slate-500" aria-hidden="true" />
          <span
            className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white animate-pulse"
            aria-label="New notifications"
          />
        </button>

        <button
          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-[13px] font-medium min-h-[48px] min-w-[48px]"
          style={{ background: "linear-gradient(135deg, #0052CC, #00A3C4)" }}
          aria-label="User account menu"
        >
          KA
        </button>
      </div>
    </header>
  );
}

// ─────────────────────────────────────────────
// METRICS GRID
// ─────────────────────────────────────────────
function MetricsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-5 flex flex-col gap-3">
        <div className="flex items-start justify-between">
          <div className="w-11 h-11 bg-[#0052CC]/10 rounded-xl flex items-center justify-center">
            <Users size={22} className="text-[#0052CC]" aria-hidden="true" />
          </div>
          <span className="text-[11px] font-medium text-green-700 bg-green-100 rounded-full px-2.5 py-1">
            +3 vs yesterday
          </span>
        </div>
        <div>
          <p className="text-[28px] font-semibold text-slate-900 leading-none">18</p>
          <p className="text-[13px] text-slate-500 mt-1">Today's Total Patients</p>
          <p className="text-[11px] text-[#00A3C4] mt-0.5">12 seen · 6 remaining</p>
        </div>
        <div className="h-1 bg-slate-100 rounded-full overflow-hidden mt-1">
          <div
            className="h-full bg-[#0052CC] rounded-full"
            style={{ width: "67%" }}
            role="progressbar"
            aria-valuenow={67}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="67% of patients seen today"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-5 flex flex-col gap-3">
        <div className="flex items-start justify-between">
          <div className="w-11 h-11 bg-[#00A3C4]/10 rounded-xl flex items-center justify-center">
            <Building size={22} className="text-[#00A3C4]" aria-hidden="true" />
          </div>
          <span className="text-[11px] font-medium text-slate-600 bg-slate-100 rounded-full px-2.5 py-1">
            All active
          </span>
        </div>
        <div>
          <p className="text-[28px] font-semibold text-slate-900 leading-none">4</p>
          <p className="text-[13px] text-slate-500 mt-1">Affiliated Hospitals</p>
          <p className="text-[11px] text-[#00A3C4] mt-0.5">City Central · General · Apollo · Lanka</p>
        </div>
        <div className="flex gap-1.5 mt-1">
          {["A", "B", "C", "D"].map((letter) => (
            <span
              key={letter}
              className="text-[10px] px-2 py-1 rounded-full bg-[#00A3C4]/10 text-[#006e85] font-medium"
            >
              {letter}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-5 flex flex-col gap-3">
        <div className="flex items-start justify-between">
          <div className="w-11 h-11 bg-amber-400/10 rounded-xl flex items-center justify-center">
            <Star size={22} className="text-amber-500" aria-hidden="true" />
          </div>
          <span className="text-[11px] font-medium text-green-700 bg-green-100 rounded-full px-2.5 py-1">
            Top 5%
          </span>
        </div>
        <div>
          <p className="text-[28px] font-semibold text-slate-900 leading-none">4.9 ★</p>
          <p className="text-[13px] text-slate-500 mt-1">Global Professional Rating</p>
          <p className="text-[11px] text-[#00A3C4] mt-0.5">Top 5% Practitioner · 284 reviews</p>
        </div>
        <div className="flex gap-1 mt-1" aria-label="4.9 out of 5 stars">
          {[1, 2, 3, 4].map((i) => (
            <Star key={i} size={14} className="text-amber-500 fill-amber-500" aria-hidden="true" />
          ))}
          <Star size={14} className="text-amber-500 fill-amber-200" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// APPOINTMENT QUEUE (Contextually Linked)
// ─────────────────────────────────────────────
function AppointmentQueue() {
  const navigate = useNavigate(); // 👈 useNavigate සක්‍රීය කරන ලදී

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-4 md:p-5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-[15px] font-medium text-slate-900">Today's Appointment Queue</h2>
          <p className="text-[12px] text-slate-400 mt-0.5">Chronological patient order — 6 remaining</p>
        </div>
        <button 
          onClick={() => navigate('/doctor/schedules')} // 👈 View All ක්ලික් කළ විට Schedules පිටුවට යයි
          className="text-[12px] text-[#0052CC] border border-[#0052CC]/20 rounded-lg px-3 py-1.5 hover:bg-[#0052CC]/5 transition-colors whitespace-nowrap min-h-[36px]"
        >
          View all
        </button>
      </div>

      {/* Desktop/Tablet Table View */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full" style={{ tableLayout: "fixed" }}>
          <thead>
            <tr className="border-b border-slate-100">
              <th className="text-[11px] uppercase tracking-wide text-slate-400 text-left pb-3 pr-2 w-[10%]">Token</th>
              <th className="text-[11px] uppercase tracking-wide text-slate-400 text-left pb-3 pr-2 w-[28%]">Patient</th>
              <th className="text-[11px] uppercase tracking-wide text-slate-400 text-left pb-3 pr-2 w-[22%]">Hospital</th>
              <th className="text-[11px] uppercase tracking-wide text-slate-400 text-left pb-3 pr-2 w-[16%]">Time</th>
              <th className="text-[11px] uppercase tracking-wide text-slate-400 text-left pb-3 pr-2 w-[16%]">Status</th>
              <th className="text-[11px] uppercase tracking-wide text-slate-400 text-left pb-3 w-[8%]">Action</th>
            </tr>
          </thead>
          <tbody>
            {APPOINTMENTS.map((appt) => (
              <tr
                key={appt.token}
                className="border-b border-slate-50 last:border-b-0 hover:bg-slate-50/50 transition-colors"
              >
                <td className="py-3 pr-2">
                  <span
                    className={`text-[12px] font-medium px-2 py-1 rounded-lg ${
                      appt.status === "completed"
                        ? "bg-slate-100 text-slate-500"
                        : "bg-[#0052CC]/8 text-[#0052CC]"
                    }`}
                  >
                    {appt.token}
                  </span>
                </td>

                <td className="py-3 pr-2">
                  <p
                    className={`text-[13px] font-medium ${
                      appt.status === "completed" ? "text-slate-400" : "text-slate-900"
                    }`}
                  >
                    {appt.name}
                  </p>
                </td>

                <td className="py-3 pr-2">
                  <p className="text-[12px] text-slate-400 truncate">{appt.hospital}</p>
                </td>

                <td className="py-3 pr-2">
                  <p className="text-[12px] text-slate-400 whitespace-nowrap">{appt.time}</p>
                </td>

                <td className="py-3 pr-2">
                  <StatusBadge status={appt.status} />
                </td>

                <td className="py-3">
                  {appt.status === "waiting" ? (
                    <button 
                      onClick={() => navigate('/doctor/consultation')} // 👈 Start ක්ලික් කළ විට Consultation & QR පේජ් එකට යයි
                      className="flex items-center gap-1.5 text-[12px] text-white bg-[#0052CC] rounded-lg px-3 py-1.5 hover:bg-[#003fa3] transition-colors whitespace-nowrap min-h-[36px]"
                    >
                      Start
                      <ArrowRight size={13} aria-hidden="true" />
                    </button>
                  ) : (
                    <span className="text-[12px] text-slate-300">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List View */}
      <div className="sm:hidden flex flex-col divide-y divide-slate-50">
        {APPOINTMENTS.map((appt) => (
          <div key={appt.token} className="py-3 flex items-center gap-3">
            <span
              className={`text-[11px] font-medium px-2 py-1 rounded-lg flex-shrink-0 ${
                appt.status === "completed"
                  ? "bg-slate-100 text-slate-500"
                  : "bg-[#0052CC]/8 text-[#0052CC]"
              }`}
            >
              {appt.token}
            </span>

            <div className="flex-1 min-w-0">
              <p
                className={`text-[13px] font-medium truncate ${
                  appt.status === "completed" ? "text-slate-400" : "text-slate-900"
                }`}
              >
                {appt.name}
              </p>
              <p className="text-[11px] text-slate-400 truncate">
                {appt.hospital} · {appt.time}
              </p>
            </div>

            {appt.status === "waiting" ? (
              <button 
                onClick={() => navigate('/doctor/consultation')} // 👈 මොබයිල් Start බටන් එක ලින්ක් කරන ලදී
                className="flex items-center gap-1 text-[11px] text-white bg-[#0052CC] rounded-lg px-2.5 py-1.5 flex-shrink-0 min-h-[36px]"
              >
                Start <ArrowRight size={12} />
              </button>
            ) : (
              <StatusBadge status={appt.status} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// BOOKING ALERTS PANEL
// ─────────────────────────────────────────────
function BookingAlerts() {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-4 md:p-5">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-[15px] font-medium text-slate-900">Live Booking Alerts</h2>
          <p className="text-[12px] text-slate-400 mt-0.5">Real-time sync · Just now</p>
        </div>
        <span className="flex items-center gap-1.5 text-[11px] text-green-700 bg-green-100 rounded-full px-2.5 py-1 font-medium flex-shrink-0">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full inline-block animate-pulse" />
          Live
        </span>
      </div>

      <div className="flex flex-col">
        {ALERTS.map((alert, i) => (
          <div
            key={i}
            className="flex items-start gap-2.5 py-2.5 border-b border-slate-50 last:border-b-0"
          >
            <AlertDot type={alert.type} />
            <div>
              <p className="text-[12px] text-slate-800 leading-snug">
                {alert.text}
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">{alert.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// MINI CALENDAR WIDGET
// ─────────────────────────────────────────────
function CalendarWidget() {
  const DAY_HEADS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  const cells = [
    ...Array(CALENDAR.offset).fill(null),
    ...Array.from({ length: CALENDAR.days }, (_, i) => i + 1),
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-4 md:p-5">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[15px] font-medium text-slate-900">{CALENDAR.month}</h2>
        <div className="flex gap-1">
          <button
            className="w-7 h-7 rounded-lg bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-500 transition-colors"
            aria-label="Previous month"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            className="w-7 h-7 rounded-lg bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-500 transition-colors"
            aria-label="Next month"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-0.5 mb-1">
        {DAY_HEADS.map((d) => (
          <div key={d} className="text-[10px] text-slate-400 text-center py-1">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-0.5">
        {cells.map((day, idx) => {
          if (day === null) return <div key={`empty-${idx}`} />;

          const isToday  = day === CALENDAR.today;
          const isBooked = CALENDAR.booked.has(day);

          const cellStyle = isToday
            ? "bg-[#0052CC] text-white font-medium rounded-lg"
            : isBooked
            ? "bg-[#00A3C4]/12 text-[#006e85] font-medium rounded-lg hover:bg-[#00A3C4]/20"
            : "text-slate-400 hover:bg-slate-50 rounded-lg";

          return (
            <div
              key={day}
              className={`text-[12px] text-center py-1.5 cursor-pointer transition-colors ${cellStyle}`}
              aria-label={`June ${day}${isToday ? ", today" : ""}${isBooked ? ", booked" : ""}`}
            >
              {day}
            </div>
          );
        })}
      </div>

      <div className="flex gap-3 mt-3">
        {[
          { color: "bg-[#00A3C4]/12", label: "Booked" },
          { color: "bg-slate-100",    label: "Free"   },
          { color: "bg-[#0052CC]",    label: "Today"  },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <span className={`w-2.5 h-2.5 rounded-sm ${color} inline-block`} />
            <span className="text-[11px] text-slate-400">{label}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-slate-50">
        <p className="text-[12px] font-medium text-slate-800 mb-3">Today's Schedule</p>
        <div className="flex flex-col gap-2">
          {TIME_SLOTS.map(({ label, booked }) => (
            <div key={label} className="flex items-center gap-2">
              <span className="text-[11px] text-slate-400 w-[90px] flex-shrink-0">{label}</span>
              <div
                className={`flex-1 h-1.5 rounded-full ${booked ? "bg-[#00A3C4]" : "bg-slate-100"}`}
                aria-label={booked ? "Booked" : "Free"}
              />
              <span
                className={`text-[11px] w-10 flex-shrink-0 ${
                  booked ? "text-[#006e85]" : "text-slate-400"
                }`}
              >
                {booked ? "Booked" : "Free"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// ROOT DASHBOARD COMPONENT
// ─────────────────────────────────────────────
export default function MediVaultDashboard() {
  const [activeNav,  setActiveNav]  = useState("overview");
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#F4F7FE]">
      {/* Sidebar Component */}
      <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />

      <main className="flex-1 flex flex-col min-w-0">
        {/* Sticky top header bar */}
        <TopBar onHamburger={() => setDrawerOpen(true)} />

        {/* Scrollable Canvas */}
        <div className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto flex flex-col gap-5 pb-24 md:pb-6">
          <MetricsGrid />

          <div className="grid grid-cols-1 lg:grid-cols-[65fr_35fr] gap-5 items-start">
            <AppointmentQueue />

            <div className="flex flex-col gap-5">
              <BookingAlerts />
              <CalendarWidget />
            </div>
          </div>
        </div>
      </main>

      {/* Mobile components overlay */}
      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activeNav={activeNav}
        setActiveNav={setActiveNav}
      />

      <MobileBottomNav activeNav={activeNav} setActiveNav={setActiveNav} />
    </div>
  );
}