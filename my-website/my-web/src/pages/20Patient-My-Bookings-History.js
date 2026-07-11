import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // 👈 React Router එකතු කරන ලදී (UI වෙනස් නොවේ)
import {
  Home, Search, Calendar, FileHeart, User, QrCode, X,
  Clock, MapPin, ChevronRight, AlertTriangle, CheckCircle2,
  Wifi, Building2, Stethoscope, ArrowRight, Shield, Phone
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// DESIGN TOKEN CONSTANTS  — all MediVault brand values in one place
// ─────────────────────────────────────────────────────────────────────────────
const BRAND = {
  primary: "#0052CC",       // Primary theme blue — nav active, CTAs
  teal: "#00A3C4",          // Accent teal — live token indicator, pulse
  red: "#E53E3E",           // Destructive red — cancel actions
  bg: "#F4F7FE",            // Page background soft gray-blue
  white: "#FFFFFF",
};

// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA — Active upcoming appointments queue
// ─────────────────────────────────────────────────────────────────────────────
const ACTIVE_BOOKINGS = [
  {
    id: "bk-001",
    doctorName: "Dr. Ananya Perera",
    specialization: "Cardiologist",
    hospital: "City Central Hospital",
    hospitalRoom: "Cardiology Wing — Room 3B",
    date: "Thursday, 12 June 2026",
    timeWindow: "9:00 AM – 11:30 AM",
    myToken: 12,
    currentToken: 9,
    avatar: "AP",
    avatarColor: "#0052CC",
    patientId: "MV-2026-00412",
    refNo: "CCH-2026-CR-0041",
  },
  {
    id: "bk-002",
    doctorName: "Dr. Rajan Mendis",
    specialization: "Neurologist",
    hospital: "Nawaloka Medical Centre",
    hospitalRoom: "Neurology OPD — Level 2, Suite 7",
    date: "Monday, 16 June 2026",
    timeWindow: "2:00 PM – 5:00 PM",
    myToken: 5,
    currentToken: 1,
    avatar: "RM",
    avatarColor: "#00A3C4",
    patientId: "MV-2026-00412",
    refNo: "NMC-2026-NR-0019",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA — Past completed / cancelled appointments history
// ─────────────────────────────────────────────────────────────────────────────
const PAST_HISTORY = [
  {
    id: "ph-001",
    doctorName: "Dr. Sameera Wijesinghe",
    specialization: "Dermatologist",
    hospital: "Lanka Hospitals",
    date: "22 April 2026",
    status: "Completed",
  },
  {
    id: "ph-002",
    doctorName: "Dr. Fathima Najim",
    specialization: "General Physician",
    hospital: "Asiri Medical Hospital",
    date: "08 March 2026",
    status: "Completed",
  },
  {
    id: "ph-003",
    doctorName: "Dr. Tharaka Silva",
    specialization: "Orthopedic Surgeon",
    hospital: "Durdans Hospital",
    date: "14 January 2026",
    status: "Cancelled",
  },
  {
    id: "ph-004",
    doctorName: "Dr. Kumari Jayawardena",
    specialization: "Ophthalmologist",
    hospital: "Eye Care Centre Colombo",
    date: "02 November 2025",
    status: "Completed",
  },
];

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "find", label: "Find Doctor", icon: Search },
  { id: "bookings", label: "My Bookings", icon: Calendar },
  { id: "records", label: "Medical Records", icon: FileHeart },
  { id: "profile", label: "Profile", icon: User },
];

function PulsingDot() {
  return (
    <span className="relative flex h-2.5 w-2.5">
      <span
        className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
        style={{ backgroundColor: BRAND.teal }}
      />
      <span
        className="relative inline-flex rounded-full h-2.5 w-2.5"
        style={{ backgroundColor: BRAND.teal }}
      />
    </span>
  );
}

function QRStubPattern() {
  const bars = [3,1,4,1,5,2,3,1,2,4,1,3,2,5,1,2,3,4,1,5,3,1,2];
  return (
    <div className="flex items-end gap-[2px] h-14 justify-center mt-4">
      {bars.map((h, i) => (
        <div
          key={i}
          className="rounded-sm"
          style={{
            width: i % 3 === 0 ? 3 : 2,
            height: `${h * 8}px`,
            backgroundColor: i % 7 === 0 ? BRAND.primary : "#1A202C",
          }}
        />
      ))}
    </div>
  );
}

function DigitalPassModal({ booking, onClose }) {
  if (!booking) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,18,51,0.65)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm rounded-3xl overflow-hidden"
        style={{
          backgroundColor: BRAND.white,
          boxShadow: "0 32px 80px rgba(0,82,204,0.25)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-6 pt-6 pb-5"
          style={{ background: `linear-gradient(135deg, ${BRAND.primary}, #0066FF)` }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 rounded-full p-1.5"
            style={{ backgroundColor: "rgba(255,255,255,0.2)" }}
            aria-label="Close digital pass"
          >
            <X size={16} color="white" />
          </button>

          <div className="flex items-center gap-2 mb-1">
            <Shield size={14} color="rgba(255,255,255,0.8)" />
            <p className="text-xs font-semibold tracking-widest" style={{ color: "rgba(255,255,255,0.8)" }}>
              MEDIVAULT DIGITAL PASS
            </p>
          </div>
          <p className="text-white text-lg font-bold leading-tight">{booking.hospital}</p>
          <p className="text-sm mt-0.5" style={{ color: "rgba(255,255,255,0.75)" }}>
            {booking.hospitalRoom}
          </p>
        </div>

        <div className="flex">
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 h-2.5"
              style={{
                borderRadius: i % 2 === 0 ? "0 0 999px 999px" : "999px 999px 0 0",
                backgroundColor: i % 2 === 0 ? BRAND.bg : BRAND.white,
              }}
            />
          ))}
        </div>

        <div className="px-6 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-[10px] font-semibold tracking-widest text-slate-400 uppercase">Patient ID</p>
              <p className="text-sm font-bold text-slate-800 mt-0.5">{booking.patientId}</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold tracking-widest text-slate-400 uppercase">Ref No.</p>
              <p className="text-sm font-bold text-slate-800 mt-0.5">{booking.refNo}</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold tracking-widest text-slate-400 uppercase">Doctor</p>
              <p className="text-sm font-bold text-slate-800 mt-0.5">{booking.doctorName}</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold tracking-widest text-slate-400 uppercase">Token</p>
              <p className="text-2xl font-black mt-0.5" style={{ color: BRAND.teal }}>
                #{String(booking.myToken).padStart(2, "0")}
              </p>
            </div>
          </div>

          <div className="rounded-xl p-3" style={{ backgroundColor: BRAND.bg }}>
            <p className="text-[10px] font-semibold tracking-widest text-slate-400 uppercase mb-1">Appointment Window</p>
            <p className="text-sm font-semibold text-slate-700">{booking.date}</p>
            <p className="text-sm text-slate-500">{booking.timeWindow}</p>
          </div>
        </div>

        <div className="px-6 pb-2">
          <QRStubPattern />
          <p className="text-center text-[10px] tracking-widest text-slate-400 mt-2 font-mono">
            {booking.refNo.replace(/-/g, " ")}
          </p>
        </div>

        <div className="mx-6 mb-6 mt-3 rounded-2xl p-3 flex items-center gap-2"
          style={{ backgroundColor: "#EBF8FF", border: `1px solid #BEE3F8` }}>
          <Wifi size={14} style={{ color: BRAND.teal }} />
          <p className="text-xs font-medium" style={{ color: "#0987A0" }}>
            Present this pass at the reception counter for scanning
          </p>
        </div>
      </div>
    </div>
  );
}

function CancelModal({ booking, onClose, onConfirm }) {
  if (!booking) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,18,51,0.65)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-3xl p-6"
        style={{
          backgroundColor: BRAND.white,
          boxShadow: "0 32px 80px rgba(229,62,62,0.20)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="rounded-2xl p-3" style={{ backgroundColor: "#FFF5F5" }}>
            <AlertTriangle size={22} style={{ color: BRAND.red }} />
          </div>
          <div>
            <p className="font-bold text-slate-800 text-base">Cancel Appointment?</p>
            <p className="text-xs text-slate-400">This action cannot be undone</p>
          </div>
        </div>

        <div className="rounded-2xl p-4 mb-5" style={{ backgroundColor: BRAND.bg }}>
          <p className="text-sm font-semibold text-slate-700">{booking.doctorName}</p>
          <p className="text-xs text-slate-500 mt-0.5">{booking.specialization} · {booking.hospital}</p>
          <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
            <Clock size={11} />
            {booking.date} · {booking.timeWindow}
          </p>
        </div>

        <p className="text-sm text-slate-500 mb-5 leading-relaxed">
          Are you sure you want to cancel this appointment? Cancellation fees may apply
          based on the hospital's policy.
        </p>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 h-12 rounded-2xl text-sm font-semibold border transition-all"
            style={{ borderColor: "#E2E8F0", color: "#4A5568" }}
          >
            Keep It
          </button>

          <button
            onClick={() => { onConfirm(booking.id); onClose(); }}
            className="flex-1 h-12 rounded-2xl text-sm font-bold text-white transition-all active:scale-95"
            style={{ backgroundColor: BRAND.red }}
          >
            Confirm Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

function ActiveBookingCard({ booking, onViewPass, onCancelRequest }) {
  const tokensAhead = booking.myToken - booking.currentToken;
  const progressPct = Math.min(100, Math.round((booking.currentToken / booking.myToken) * 100));

  return (
    <div
      className="rounded-2xl overflow-hidden border border-slate-100"
      style={{
        backgroundColor: BRAND.white,
        boxShadow: "0 8px 30px rgb(0,0,0,0.03)",
      }}
    >
      <div className="p-5 pb-4">
        <div className="flex items-start gap-3">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
            style={{ backgroundColor: booking.avatarColor }}
          >
            {booking.avatar}
          </div>

          <div className="flex-1 min-w-0">
            <p className="font-bold text-slate-800 text-base leading-tight truncate">
              {booking.doctorName}
            </p>
            <div className="flex items-center gap-1.5 mt-1">
              <Stethoscope size={12} className="text-slate-400" />
              <p className="text-xs text-slate-500">{booking.specialization}</p>
            </div>
            <div className="flex items-center gap-1.5 mt-2">
              <div
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
                style={{ backgroundColor: "#EBF4FF", color: BRAND.primary }}
              >
                <Building2 size={10} />
                {booking.hospital}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-50">
          <div className="flex items-center gap-1.5">
            <Calendar size={13} style={{ color: BRAND.primary }} />
            <p className="text-xs font-medium text-slate-600">{booking.date}</p>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={13} className="text-slate-400" />
            <p className="text-xs text-slate-500">{booking.timeWindow}</p>
          </div>
        </div>
      </div>

      <div
        className="mx-4 mb-4 rounded-2xl p-4"
        style={{ backgroundColor: "#F0FAFB", border: `1.5px solid #B2EBF2` }}
      >
        <div className="flex items-center gap-2 mb-3">
          <PulsingDot />
          <p className="text-xs font-bold tracking-wide" style={{ color: BRAND.teal }}>
            LIVE TOKEN TRACKER
          </p>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div className="text-center">
            <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Your Token</p>
            <p className="text-3xl font-black mt-1" style={{ color: BRAND.primary }}>
              #{String(booking.myToken).padStart(2, "0")}
            </p>
          </div>

          <ArrowRight size={18} className="text-slate-300" />

          <div className="text-center">
            <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Now Serving</p>
            <p className="text-3xl font-black mt-1" style={{ color: BRAND.teal }}>
              #{String(booking.currentToken).padStart(2, "0")}
            </p>
          </div>

          <div className="text-center">
            <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Ahead of You</p>
            <p className="text-3xl font-black mt-1 text-slate-700">{tokensAhead}</p>
          </div>
        </div>

        <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${progressPct}%`,
              background: `linear-gradient(90deg, ${BRAND.teal}, ${BRAND.primary})`,
            }}
          />
        </div>
        <p className="text-[10px] text-slate-400 mt-1.5 text-right">
          {progressPct}% through the queue
        </p>
      </div>

      <div className="px-4 pb-4 flex gap-3">
        <button
          onClick={() => onViewPass(booking)}
          className="flex-1 h-12 rounded-2xl flex items-center justify-center gap-2 text-sm font-bold text-white transition-all active:scale-95"
          style={{ backgroundColor: BRAND.primary }}
        >
          <QrCode size={16} />
          View Digital Pass
        </button>

        <button
          onClick={() => onCancelRequest(booking)}
          className="h-12 px-4 rounded-2xl flex items-center justify-center text-sm font-semibold border transition-all active:scale-95"
          style={{ borderColor: "#FED7D7", color: BRAND.red, backgroundColor: "#FFF5F5" }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

function PastHistoryCard({ entry }) {
  const navigate = useNavigate(); // 👈 useNavigate එකතු කරන ලදී
  const isCompleted = entry.status === "Completed";
  const chipStyle = isCompleted
    ? { color: "#276749", backgroundColor: "#F0FFF4" }
    : { color: BRAND.red, backgroundColor: "#FFF5F5" };

  return (
    <div
      className="rounded-2xl p-4 border border-slate-100"
      style={{
        backgroundColor: BRAND.white,
        boxShadow: "0 8px 30px rgb(0,0,0,0.03)",
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: isCompleted ? "#F0FFF4" : "#FFF5F5" }}
        >
          {isCompleted
            ? <CheckCircle2 size={18} style={{ color: "#38A169" }} />
            : <X size={18} style={{ color: BRAND.red }} />
          }
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className="font-bold text-slate-700 text-sm leading-tight">{entry.doctorName}</p>
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full flex-shrink-0"
              style={chipStyle}
            >
              {entry.status}
            </span>
          </div>

          <p className="text-xs text-slate-400 mt-0.5">{entry.specialization}</p>
          <div className="flex items-center gap-1.5 mt-2">
            <MapPin size={11} className="text-slate-300" />
            <p className="text-xs text-slate-500">{entry.hospital}</p>
          </div>
          <div className="flex items-center gap-1.5 mt-1">
            <Calendar size={11} className="text-slate-300" />
            <p className="text-xs text-slate-500">{entry.date}</p>
          </div>

          {isCompleted && (
            <button
              className="mt-3 flex items-center gap-1.5 text-xs font-semibold transition-all"
              style={{ color: BRAND.primary }}
              onClick={() => navigate("/patient/records")} // 👈 Medical Records ඉතිහාසයට යොමු කරයි
            >
              <FileHeart size={12} />
              View Associated Medical Record
              <ChevronRight size={12} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// DESKTOP SIDEBAR
// ─────────────────────────────────────────────
function DesktopSidebar({ activeNav, setActiveNav }) {
  const navigate = useNavigate();

  const navPaths = {
    home: "/patient/overview",
    find: "/patient/search",
    bookings: "/patient/bookings",
    records: "/patient/records",
    profile: "/patient/profile"
  };

  return (
    <aside
      className="hidden md:flex flex-col w-72 min-h-screen rounded-3xl m-4 mr-0 overflow-hidden flex-shrink-0"
      style={{
        backgroundColor: BRAND.white,
        boxShadow: "0 8px 30px rgb(0,0,0,0.04)",
        border: "1px solid #F1F5F9",
      }}
    >
      {/* Brand Logo Header (Linked to Home) */}
      <div className="px-6 py-6 border-b border-slate-50">
        <div onClick={() => navigate("/")} className="flex items-center gap-3 cursor-pointer">
          <div
            className="w-10 h-10 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: BRAND.primary }}
          >
            <Shield size={18} color="white" />
          </div>
          <div>
            <p className="font-black text-slate-800 text-lg tracking-tight">MediVault</p>
            <p className="text-xs text-slate-400">Patient Portal</p>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === "bookings";

          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveNav(item.id);
                navigate(navPaths[item.id]);
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all text-left"
              style={
                isActive
                  ? {
                      backgroundColor: "#EBF4FF",
                      color: BRAND.primary,
                    }
                  : { color: "#64748B" }
              }
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                style={isActive ? { backgroundColor: BRAND.primary } : { backgroundColor: "#F8FAFC" }}
              >
                <Icon
                  size={16}
                  color={isActive ? "#FFFFFF" : "#94A3B8"}
                />
              </div>
              {item.label}
              {isActive && (
                <div
                  className="ml-auto w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: BRAND.primary }}
                />
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4">
        <div
          className="rounded-2xl p-4"
          style={{ backgroundColor: BRAND.bg }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
              style={{ backgroundColor: BRAND.primary }}
            >
              KP
            </div>
            <div>
              <p className="text-sm font-bold text-slate-700">Kavindi Perera</p>
              <p className="text-xs text-slate-400">MV-2026-00412</p>
            </div>
            <button className="ml-auto p-1.5 rounded-lg" style={{ backgroundColor: "white" }}>
              <Phone size={13} className="text-slate-400" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

// ─────────────────────────────────────────────
// MOBILE BOTTOM NAV BAR
// ─────────────────────────────────────────────
function MobileBottomNav({ activeNav, setActiveNav }) {
  const navigate = useNavigate();

  const navPaths = {
    home: "/patient/overview",
    find: "/patient/search",
    bookings: "/patient/bookings",
    records: "/patient/records",
    profile: "/patient/profile"
  };

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 h-16 z-50 flex justify-around items-center border-t border-slate-100"
      style={{ backgroundColor: BRAND.white }}
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = item.id === "bookings";

        return (
          <button
            key={item.id}
            onClick={() => {
              setActiveNav(item.id);
              navigate(navPaths[item.id]);
            }}
            className="flex flex-col items-center justify-center gap-0.5 flex-1 h-full transition-all"
            aria-label={item.label}
          >
            <div
              className="rounded-xl p-1.5"
              style={isActive ? { backgroundColor: "#EBF4FF" } : {}}
            >
              <Icon
                size={20}
                color={isActive ? BRAND.primary : "#94A3B8"}
                strokeWidth={isActive ? 2.5 : 1.8}
              />
            </div>
            <p
              className="text-[9px] font-bold transition-all"
              style={{ color: BRAND.primary }}
            >
              {item.id === "bookings" ? "Bookings" : ""}
            </p>
          </button>
        );
      })}
    </nav>
  );
}

// ─────────────────────────────────────────────
// MAIN APP COMPONENT
// ─────────────────────────────────────────────
export default function MediVaultBookings() {
  const navigate = useNavigate(); // 👈 useNavigate සක්‍රීය කරන ලදී
  const [activeTab, setActiveTab] = useState("active");
  const [activeNav, setActiveNav] = useState("bookings");
  const [passModalBooking, setPassModalBooking] = useState(null);
  const [cancelModalBooking, setCancelModalBooking] = useState(null);
  const [bookings, setBookings] = useState(ACTIVE_BOOKINGS);

  const handleCancelConfirm = (bookingId) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  };

  useEffect(() => {
    if (passModalBooking || cancelModalBooking) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [passModalBooking, cancelModalBooking]);

  return (
    <>
      <div
        className="min-h-screen flex"
        style={{ backgroundColor: BRAND.bg }}
      >
        <DesktopSidebar activeNav={activeNav} setActiveNav={setActiveNav} />

        <main className="flex-1 overflow-auto pb-20 md:pb-0">
          <div className="max-w-2xl mx-auto px-4 md:px-6 py-6 md:py-8">

            {/* Page Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-black text-slate-800 tracking-tight">
                My Channeling Bookings
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Track your upcoming appointments and browse past visits
              </p>
            </div>

            {/* Tab Switcher */}
            <div
              className="flex p-1 rounded-2xl mb-6"
              style={{ backgroundColor: "#E8EDF8" }}
            >
              <button
                onClick={() => setActiveTab("active")}
                className="flex-1 py-2.5 rounded-xl text-sm font-bold transition-all"
                style={
                  activeTab === "active"
                    ? {
                        backgroundColor: BRAND.white,
                        color: BRAND.primary,
                        boxShadow: "0 2px 8px rgba(0,82,204,0.12)",
                      }
                    : { color: "#64748B" }
                }
              >
                Active Bookings
                {bookings.length > 0 && (
                  <span
                    className="ml-2 text-[10px] font-black px-2 py-0.5 rounded-full"
                    style={
                      activeTab === "active"
                        ? { backgroundColor: BRAND.primary, color: "white" }
                        : { backgroundColor: "#CBD5E0", color: "#4A5568" }
                    }
                  >
                    {bookings.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab("past")}
                className="flex-1 py-2.5 rounded-xl text-sm font-bold transition-all"
                style={
                  activeTab === "past"
                    ? {
                        backgroundColor: BRAND.white,
                        color: BRAND.primary,
                        boxShadow: "0 2px 8px rgba(0,82,204,0.12)",
                      }
                    : { color: "#64748B" }
                }
              >
                Past History
              </button>
            </div>

            {/* ACTIVE BOOKINGS VIEW */}
            {activeTab === "active" && (
              <div className="space-y-4">
                {bookings.length === 0 ? (
                  <div
                    className="rounded-2xl p-10 flex flex-col items-center text-center"
                    style={{ backgroundColor: BRAND.white, border: "1px dashed #CBD5E0" }}
                  >
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: BRAND.bg }}
                    >
                      <Calendar size={28} style={{ color: BRAND.primary }} />
                    </div>
                    <p className="font-bold text-slate-600 mb-1">No Active Bookings</p>
                    <p className="text-sm text-slate-400">
                      You have no upcoming appointments. Book a consultation to get started.
                    </p>
                    <button
                      onClick={() => navigate("/patient/search")} // 👈 Find Doctor පිටුවට යොමු කරයි
                      className="mt-5 h-11 px-6 rounded-2xl text-sm font-bold text-white"
                      style={{ backgroundColor: BRAND.primary }}
                    >
                      Find a Doctor
                    </button>
                  </div>
                ) : (
                  bookings.map((booking) => (
                    <ActiveBookingCard
                      key={booking.id}
                      booking={booking}
                      onViewPass={(b) => setPassModalBooking(b)}
                      onCancelRequest={(b) => setCancelModalBooking(b)}
                    />
                  ))
                )}
              </div>
            )}

            {/* PAST HISTORY VIEW */}
            {activeTab === "past" && (
              <div className="space-y-3">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
                  {PAST_HISTORY.length} Past Consultations
                </p>
                {PAST_HISTORY.map((entry) => (
                  <PastHistoryCard key={entry.id} entry={entry} />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      <MobileBottomNav activeNav={activeNav} setActiveNav={setActiveNav} />

      {passModalBooking && (
        <DigitalPassModal
          booking={passModalBooking}
          onClose={() => setPassModalBooking(null)}
        />
      )}

      {cancelModalBooking && (
        <CancelModal
          booking={cancelModalBooking}
          onClose={() => setCancelModalBooking(null)}
          onConfirm={handleCancelConfirm}
        />
      )}
    </>
  );
}