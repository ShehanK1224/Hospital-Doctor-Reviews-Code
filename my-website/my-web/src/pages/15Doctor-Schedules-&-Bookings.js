import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // 👈 1. React Router එකතු කරන ලදී (UI වෙනස් නොවේ)
import {
  LayoutDashboard, User, Link, QrCode, Calendar, Star,
  LogOut, Building, ChevronLeft, ChevronRight, Plus, X,
  CheckCircle2, Clock, UserX, Eye, Menu, Bell, Search,
  ChevronDown, Shield, Stethoscope, Activity
} from "lucide-react";

// ─── MOCK DATA ────────────────────────────────────────────────────────────────

const HOSPITALS = [
  { id: "all", name: "All Affiliated Hospitals" },
  { id: "city", name: "City Central Hospital" },
  { id: "general", name: "General Healthcare Clinic" },
  { id: "apollo", name: "Apollo MediCenter" },
];

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const FULL_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const TIME_SLOTS = ["04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM"];

const ACTIVE_SESSIONS = [
  { day: 0, time: 0, hospital: "City Central", color: "blue", booked: 15, total: 20 },
  { day: 0, time: 1, hospital: "City Central", color: "blue", booked: 8, total: 20 },
  { day: 2, time: 0, hospital: "General HC", color: "teal", booked: 12, total: 15 },
  { day: 2, time: 2, hospital: "General HC", color: "teal", booked: 6, total: 15 },
  { day: 3, time: 1, hospital: "Apollo MC", color: "violet", booked: 18, total: 25 },
  { day: 4, time: 0, hospital: "City Central", color: "blue", booked: 20, total: 20 },
  { day: 4, time: 3, hospital: "Apollo MC", color: "violet", booked: 5, total: 25 },
  { day: 5, time: 0, hospital: "General HC", color: "teal", booked: 9, total: 15 },
  { day: 6, time: 2, hospital: "City Central", color: "blue", booked: 3, total: 20 },
];

const PATIENT_QUEUE = [
  { token: 1, name: "Amara Perera", time: "04:05 PM", status: "checked-in" },
  { token: 2, name: "Ruwan Silva", time: "04:20 PM", status: "waiting" },
  { token: 3, name: "Nithya Fernando", time: "04:35 PM", status: "checked-in" },
  { token: 4, name: "Kamal Bandara", time: "04:50 PM", status: "waiting" },
  { token: 5, name: "Dilani Rajapaksa", time: "05:05 PM", status: "absent" },
  { token: 6, name: "Priya Wijesinghe", time: "05:20 PM", status: "waiting" },
  { token: 7, name: "Sanjay Mendis", time: "05:35 PM", status: "waiting" },
  { token: 8, name: "Achini Gunasekara", time: "05:50 PM", status: "absent" },
];

// Navigation items paths added for linking
const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Overview", active: false, path: "/doctor/overview" },
  { icon: User, label: "Doctor Profile", active: false, path: "/doctor/profile" },
  { icon: Link, label: "Hospital Affiliations", active: false, path: "/doctor/affiliations" },
  { icon: QrCode, label: "Patient Consultation & QR Scan", active: false, path: "/doctor/consultation" },
  { icon: Calendar, label: "Schedules & Bookings", active: true, path: "/doctor/schedules" },
  { icon: Star, label: "My Reviews", active: false, path: "/doctor/reviews" },
];

// ─── HELPER UTILITIES ─────────────────────────────────────────────────────────

function getWeekStart(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  return d;
}

function formatDate(date) {
  return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function getSessionColors(colorKey) {
  const map = {
    blue: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      badge: "bg-[#0052CC]/10 text-[#0052CC]",
      bar: "bg-[#0052CC]",
      barBg: "bg-blue-100",
      dot: "bg-[#0052CC]",
    },
    teal: {
      bg: "bg-cyan-50",
      border: "border-cyan-200",
      badge: "bg-[#00A3C4]/10 text-[#00A3C4]",
      bar: "bg-[#00A3C4]",
      barBg: "bg-cyan-100",
      dot: "bg-[#00A3C4]",
    },
    violet: {
      bg: "bg-violet-50",
      border: "border-violet-200",
      badge: "bg-violet-100 text-violet-700",
      bar: "bg-violet-500",
      barBg: "bg-violet-100",
      dot: "bg-violet-500",
    },
  };
  return map[colorKey] || map.blue;
}

function getStatusConfig(status) {
  const map = {
    "checked-in": {
      label: "Checked-In",
      classes: "bg-emerald-50 text-emerald-700 border border-emerald-200",
      icon: CheckCircle2,
    },
    waiting: {
      label: "Waiting",
      classes: "bg-amber-50 text-amber-700 border border-amber-200",
      icon: Clock,
    },
    absent: {
      label: "Absent",
      classes: "bg-red-50 text-red-600 border border-red-200",
      icon: UserX,
    },
  };
  return map[status] || map.waiting;
}

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────

function AddSlotModal({ dayLabel, timeLabel, onClose }) {
  const [hospital, setHospital] = useState("city");
  const [maxTokens, setMaxTokens] = useState(20);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md border border-slate-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-[#0052CC]/5 to-[#00A3C4]/5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0052CC] flex items-center justify-center">
              <Plus size={18} className="text-white" />
            </div>
            <div>
              <p className="font-semibold text-slate-800 text-sm">New Channeling Slot</p>
              <p className="text-xs text-slate-500">{dayLabel} · {timeLabel}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
          >
            <X size={16} className="text-slate-500" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5 block">
              Select Hospital
            </label>
            <select
              value={hospital}
              onChange={(e) => setHospital(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#0052CC]/30 focus:border-[#0052CC]"
            >
              {HOSPITALS.filter((h) => h.id !== "all").map((h) => (
                <option key={h.id} value={h.id}>{h.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5 block">
              Maximum Tokens
            </label>
            <input
              type="number"
              value={maxTokens}
              min={1}
              max={100}
              onChange={(e) => setMaxTokens(Number(e.target.value))}
              className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#0052CC]/30 focus:border-[#0052CC]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
              <p className="text-xs text-slate-400 mb-1">Start Time</p>
              <p className="text-sm font-semibold text-slate-700">{timeLabel}</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
              <p className="text-xs text-slate-400 mb-1">Duration</p>
              <p className="text-sm font-semibold text-slate-700">60 minutes</p>
            </div>
          </div>
        </div>

        <div className="px-6 pb-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 h-11 rounded-xl border border-slate-200 text-sm text-slate-600 hover:bg-slate-50 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            className="flex-1 h-11 rounded-xl bg-[#0052CC] text-white text-sm font-semibold hover:bg-[#003fa3] transition-colors shadow-md shadow-blue-200"
          >
            Create Slot
          </button>
        </div>
      </div>
    </div>
  );
}

function PatientModal({ patient, onClose }) {
  const status = getStatusConfig(patient.status);
  const StatusIcon = status.icon;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm border border-slate-100" onClick={(e) => e.stopPropagation()}>
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <p className="font-semibold text-slate-800">Patient Details</p>
          <button onClick={onClose} className="w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors">
            <X size={16} className="text-slate-500" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#0052CC]/10 flex items-center justify-center">
              <span className="text-[#0052CC] font-bold text-lg">
                {patient.name.split(" ").map((n) => n[0]).join("")}
              </span>
            </div>
            <div>
              <p className="font-semibold text-slate-800">{patient.name}</p>
              <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full mt-1 ${status.classes}`}>
                <StatusIcon size={11} />
                {status.label}
              </span>
            </div>
          </div>
          <div className="space-y-2.5">
            {[
              ["Token Number", `#${String(patient.token).padStart(2, "0")}`],
              ["Appointment Time", patient.time],
              ["Session", "City Central – 04:00 PM"],
              ["Visit Type", "General Consultation"],
            ].map(([label, val]) => (
              <div key={label} className="flex justify-between items-center py-2.5 border-b border-slate-50">
                <span className="text-xs text-slate-400">{label}</span>
                <span className="text-sm font-medium text-slate-700">{val}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="px-6 pb-6">
          <button onClick={onClose} className="w-full h-11 rounded-xl bg-[#0052CC] text-white text-sm font-semibold hover:bg-[#003fa3] transition-colors">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── SIDEBAR COMPONENT ────────────────────────────────────────────────────────

function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate(); // 👈 useNavigate එකතු කරන ලදී

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/30 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full z-40 w-72 bg-white border-r border-slate-100
          shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex flex-col transition-transform duration-300 ease-in-out
          lg:relative lg:translate-x-0 lg:shadow-none lg:flex-shrink-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Brand Logo Header */}
        <div onClick={() => navigate("/")} className="px-6 pt-7 pb-5 border-b border-slate-50 cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0052CC] flex items-center justify-center shadow-md shadow-blue-200">
              <Activity size={20} className="text-white" />
            </div>
            <span className="text-xl font-semibold text-slate-800 tracking-tight">
              Medi<span className="text-[#0052CC]">Vault</span>
            </span>
          </div>
        </div>

        {/* Doctor Profile Snippet */}
        <div onClick={() => navigate("/doctor/profile")} className="px-5 py-4 mx-4 mt-4 rounded-2xl bg-[#F4F7FE] border border-slate-100 cursor-pointer hover:opacity-90 transition-opacity">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#0052CC] flex items-center justify-center font-bold text-white text-base shadow-md shadow-blue-200 flex-shrink-0">
              KA
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="text-sm font-semibold text-slate-800 truncate">Dr. Kasun Alwis</p>
                <Shield size={13} className="text-[#00A3C4] flex-shrink-0" />
              </div>
              <p className="text-xs text-slate-400 truncate mt-0.5">Cardiologist · MBBS, MD</p>
            </div>
          </div>
        </div>

        {/* Navigation Menu Items */}
        <nav className="flex-1 px-4 pt-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map(({ icon: Icon, label, active, path }) => (
            <button
              key={label}
              onClick={() => navigate(path)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
                transition-all duration-150 text-left min-h-[48px]
                ${active
                  ? "bg-[#0052CC] text-white shadow-md shadow-blue-200"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                }
              `}
            >
              <Icon size={18} className="flex-shrink-0" />
              <span className="leading-snug">{label}</span>
              {active && (
                <span className="ml-auto w-2 h-2 rounded-full bg-white/60 flex-shrink-0" />
              )}
            </button>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="px-4 pb-6 pt-2">
          <button onClick={() => navigate("/login")} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-50 hover:text-red-600 transition-colors min-h-[48px]">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

// ─── CALENDAR GRID SECTION ────────────────────────────────────────────────────

function CalendarGrid({ weekDates, filteredSessions, onAddSlot }) {
  const [hoveredCell, setHoveredCell] = useState(null);

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
      <div className="grid border-b border-slate-100" style={{ gridTemplateColumns: `80px repeat(7, 1fr)` }}>
        <div className="py-3 px-3 border-r border-slate-100 bg-slate-50/50" />

        {WEEK_DAYS.map((day, idx) => {
          const date = weekDates[idx];
          const isToday =
            date &&
            date.toDateString() === new Date().toDateString();

          return (
            <div
              key={day}
              className={`py-3 px-2 text-center border-r border-slate-100 last:border-r-0
                ${isToday ? "bg-[#0052CC]/5" : "bg-slate-50/50"}`}
            >
              <p className={`text-xs font-semibold uppercase tracking-wider
                ${isToday ? "text-[#0052CC]" : "text-slate-400"}`}>
                {day}
              </p>
              {date && (
                <p className={`text-lg font-bold mt-0.5
                  ${isToday ? "text-[#0052CC]" : "text-slate-700"}`}>
                  {date.getDate()}
                </p>
              )}
              {isToday && (
                <div className="mt-1 mx-auto w-5 h-1.5 rounded-full bg-[#0052CC]" />
              )}
            </div>
          );
        })}
      </div>

      <div className="overflow-x-auto">
        {TIME_SLOTS.map((time, timeIdx) => (
          <div
            key={time}
            className="grid border-b border-slate-50 last:border-b-0"
            style={{ gridTemplateColumns: `80px repeat(7, 1fr)` }}
          >
            <div className="py-3 px-3 border-r border-slate-100 flex items-center justify-end">
              <span className="text-[10px] font-semibold text-slate-400 text-right leading-tight">
                {time.split(" ").map((p, i) => (
                  <span key={i} className={i === 0 ? "block text-slate-600 text-xs font-bold" : "block text-slate-400"}>
                    {p}
                  </span>
                ))}
              </span>
            </div>

            {WEEK_DAYS.map((_, dayIdx) => {
              const session = filteredSessions.find(
                (s) => s.day === dayIdx && s.time === timeIdx
              );
              const cellKey = `${dayIdx}-${timeIdx}`;
              const colors = session ? getSessionColors(session.color) : null;
              const fillPct = session ? Math.round((session.booked / session.total) * 100) : 0;

              return (
                <div
                  key={dayIdx}
                  className="border-r border-slate-50 last:border-r-0 p-1.5 min-h-[88px] relative group"
                  onMouseEnter={() => !session && setHoveredCell(cellKey)}
                  onMouseLeave={() => setHoveredCell(null)}
                >
                  {session ? (
                    <div className={`h-full rounded-xl border p-2.5 flex flex-col gap-1.5 cursor-pointer hover:brightness-95 transition-all ${colors.bg} ${colors.border}`}>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-lg self-start ${colors.badge}`}>
                        {session.hospital}
                      </span>
                      <p className="text-xs font-bold text-slate-700 leading-tight">
                        {session.booked}/{session.total} Booked
                      </p>
                      <div className={`h-1.5 rounded-full ${colors.barBg} overflow-hidden mt-auto`}>
                        <div
                          className={`h-full rounded-full transition-all ${colors.bar}`}
                          style={{ width: `${fillPct}%` }}
                        />
                      </div>
                      <p className="text-[10px] text-slate-400">{fillPct}% filled</p>
                    </div>
                  ) : (
                    hoveredCell === cellKey && (
                      <button
                        onClick={() => onAddSlot(dayIdx, timeIdx)}
                        className="absolute inset-1.5 rounded-xl border-2 border-dashed border-[#00A3C4]/40 bg-[#00A3C4]/5 flex items-center justify-center hover:bg-[#00A3C4]/10 transition-colors group/btn"
                      >
                        <div className="w-7 h-7 rounded-lg bg-[#00A3C4] flex items-center justify-center shadow-sm group-hover/btn:scale-110 transition-transform">
                          <Plus size={15} className="text-white" />
                        </div>
                      </button>
                    )
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PATIENT QUEUE PANEL ──────────────────────────────────────────────────────

function PatientQueuePanel({ onViewPatient }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col h-full">
      <div className="px-5 py-4 border-b border-slate-100">
        <div className="flex items-center justify-between mb-1">
          <p className="text-sm font-bold text-slate-800">Today's Patient Queue</p>
          <span className="text-xs font-semibold text-[#00A3C4] bg-[#00A3C4]/10 px-2.5 py-1 rounded-full border border-[#00A3C4]/20">
            {PATIENT_QUEUE.length} patients
          </span>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Chronological check-in timeline for the active session
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2.5">
        {PATIENT_QUEUE.map((patient) => {
          const statusCfg = getStatusConfig(patient.status);
          const StatusIcon = statusCfg.icon;

          return (
            <div
              key={patient.token}
              className="flex items-center gap-3 p-3.5 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-sm hover:border-slate-200 transition-all group cursor-default"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0052CC] flex items-center justify-center flex-shrink-0 shadow-sm shadow-blue-200">
                <span className="text-xs font-bold text-white midnight-none">
                  {String(patient.token).padStart(2, "0")}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-700 truncate">{patient.name}</p>
                <p className="text-xs text-slate-400 mt-0.5">{patient.time}</p>
              </div>

              <span className={`hidden sm:inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${statusCfg.classes}`}>
                <StatusIcon size={10} />
                {statusCfg.label}
              </span>
              <StatusIcon size={14} className={`sm:hidden flex-shrink-0 ${
                patient.status === "checked-in" ? "text-emerald-500" :
                patient.status === "waiting" ? "text-amber-500" : "text-red-400"
              }`} />

              <button
                onClick={() => onViewPatient(patient)}
                className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#0052CC] hover:border-[#0052CC] hover:text-white text-slate-400 flex-shrink-0"
              >
                <Eye size={14} />
              </button>
            </div>
          );
        })}
      </div>

      <div className="px-5 py-4 border-t border-slate-100">
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Checked In", count: PATIENT_QUEUE.filter(p => p.status === "checked-in").length, color: "text-emerald-600 bg-emerald-50 border-emerald-100" },
            { label: "Waiting", count: PATIENT_QUEUE.filter(p => p.status === "waiting").length, color: "text-amber-600 bg-amber-50 border-amber-100" },
            { label: "Absent", count: PATIENT_QUEUE.filter(p => p.status === "absent").length, color: "text-red-500 bg-red-50 border-red-100" },
          ].map(({ label, count, color }) => (
            <div key={label} className={`text-center py-2 rounded-xl border ${color}`}>
              <p className="text-lg font-bold">{count}</p>
              <p className="text-[10px] font-medium opacity-75">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── MAIN PAGE COMPONENT ──────────────────────────────────────────────────────

export default function MediVaultScheduler() {
  const navigate = useNavigate(); // 👈 useNavigate එකතු කරන ලදී

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedHospital, setSelectedHospital] = useState("all");
  const [hospitalDropdownOpen, setHospitalDropdownOpen] = useState(false);
  const [weekOffset, setWeekOffset] = useState(0);
  const [addSlotTarget, setAddSlotTarget] = useState(null);
  const [selectedPatient, setSelectedPatient] = useState(null);

  const weekStart = getWeekStart(new Date());
  weekStart.setDate(weekStart.getDate() + weekOffset * 7);
  const weekDates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart);
    d.setDate(d.getDate() + i);
    return d;
  });

  const weekLabel = `${formatDate(weekDates[0])} – ${formatDate(weekDates[6])}`;

  const filteredSessions =
    selectedHospital === "all"
      ? ACTIVE_SESSIONS
      : ACTIVE_SESSIONS.filter((s) => {
          const hospitalName = HOSPITALS.find((h) => h.id === selectedHospital)?.name || "";
          return s.hospital.toLowerCase().includes(hospitalName.split(" ")[0].toLowerCase());
        });

  useEffect(() => {
    const handler = () => setHospitalDropdownOpen(false);
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  const handleAddSlot = (dayIdx, timeIdx) => {
    setAddSlotTarget({ dayIdx, timeIdx });
  };

  return (
    <div className="flex h-screen bg-[#F4F7FE] overflow-hidden font-sans">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation / Header Bar */}
        <header className="bg-white border-b border-slate-100 px-4 sm:px-6 py-4 flex items-center gap-4 shadow-[0_2px_12px_rgb(0,0,0,0.03)] flex-shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors flex-shrink-0"
          >
            <Menu size={20} />
          </button>

          <div className="flex-1 min-w-0">
            <h1 className="text-lg sm:text-xl font-bold text-slate-800 truncate">
              Schedules &amp; Master Bookings Hub
            </h1>
            <p className="text-xs text-slate-400 mt-0.5 hidden sm:block">
              Manage channeling slots across all affiliated hospitals
            </p>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-colors">
              <Search size={18} />
            </button>
            <button className="relative w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-colors">
              <Bell size={18} />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#00A3C4]" />
            </button>
            {/* Click avatar to go to doctor profile */}
            <div onClick={() => navigate("/doctor/profile")} className="w-10 h-10 rounded-xl bg-[#0052CC] flex items-center justify-center font-bold text-white text-sm shadow-sm shadow-blue-200 cursor-pointer hover:opacity-90 transition-opacity">
              KA
            </div>
          </div>
        </header>

        {/* Global Filtering Controls Row */}
        <div className="px-4 sm:px-6 py-4 bg-white border-b border-slate-100 shadow-[0_2px_8px_rgb(0,0,0,0.02)] flex-shrink-0">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setHospitalDropdownOpen((prev) => !prev)}
                className="flex items-center gap-2.5 h-11 px-4 rounded-2xl border border-slate-200 bg-white text-sm text-slate-700 font-medium hover:border-[#0052CC]/30 hover:bg-[#0052CC]/5 transition-all min-w-[220px] max-w-xs"
              >
                <Building size={16} className="text-[#0052CC] flex-shrink-0" />
                <span className="flex-1 text-left truncate">
                  {HOSPITALS.find((h) => h.id === selectedHospital)?.name}
                </span>
                <ChevronDown
                  size={15}
                  className={`text-slate-400 flex-shrink-0 transition-transform ${hospitalDropdownOpen ? "rotate-180" : ""}`}
                />
              </button>

              {hospitalDropdownOpen && (
                <div className="absolute top-[calc(100%+6px)] left-0 z-20 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden min-w-[240px]">
                  {HOSPITALS.map((h) => (
                    <button
                      key={h.id}
                      onClick={() => { setSelectedHospital(h.id); setHospitalDropdownOpen(false); }}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors text-left
                        ${selectedHospital === h.id
                          ? "bg-[#0052CC]/8 text-[#0052CC] font-semibold"
                          : "text-slate-600 hover:bg-slate-50"
                        }`}
                    >
                      {selectedHospital === h.id && (
                        <span className="w-2 h-2 rounded-full bg-[#0052CC] flex-shrink-0" />
                      )}
                      <span className={selectedHospital !== h.id ? "pl-5" : ""}>{h.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 ml-0 sm:ml-auto">
              <button
                onClick={() => setWeekOffset((w) => w - 1)}
                className="w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:border-[#0052CC]/30 transition-all"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="px-4 h-9 rounded-xl border border-slate-200 bg-white flex items-center text-xs sm:text-sm font-medium text-slate-700 whitespace-nowrap">
                <span className="hidden sm:block">{weekLabel}</span>
                <span className="sm:hidden">
                  {weekDates[0].getDate()} – {weekDates[6].getDate()} {weekDates[6].toLocaleDateString("en-GB", { month: "short" })} {weekDates[6].getFullYear()}
                </span>
              </div>

              <button
                onClick={() => setWeekOffset((w) => w + 1)}
                className="w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:border-[#0052CC]/30 transition-all"
              >
                <ChevronRight size={16} />
              </button>

              {weekOffset !== 0 && (
                <button
                  onClick={() => setWeekOffset(0)}
                  className="h-9 px-3 rounded-xl border border-[#0052CC]/30 bg-[#0052CC]/8 text-[#0052CC] text-xs font-semibold hover:bg-[#0052CC]/15 transition-colors"
                >
                  Today
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5">
          <div className="flex flex-col xl:flex-row gap-5">
            {/* TIMETABLE GRID */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#0052CC]/10 flex items-center justify-center">
                    <Calendar size={16} className="text-[#0052CC]" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-slate-800">Weekly Timetable Grid</h2>
                    <p className="text-xs text-slate-400">{filteredSessions.length} active sessions</p>
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                  {[
                    { label: "City Central", color: "bg-[#0052CC]" },
                    { label: "General HC", color: "bg-[#00A3C4]" },
                    { label: "Apollo MC", color: "bg-violet-500" },
                  ].map(({ label, color }) => (
                    <div key={label} className="flex items-center gap-1.5 text-xs text-slate-500">
                      <span className={`w-2 h-2 rounded-full ${color}`} />
                      {label}
                    </div>
                  ))}
                </div>
              </div>

              <CalendarGrid
                weekDates={weekDates}
                filteredSessions={filteredSessions}
                onAddSlot={handleAddSlot}
              />
            </div>

            {/* PATIENT QUEUE PANEL */}
            <div className="xl:w-[340px] flex-shrink-0">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-8 rounded-xl bg-[#00A3C4]/10 flex items-center justify-center">
                  <Stethoscope size={16} className="text-[#00A3C4]" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-800">Today's Patient Queue Stream</h2>
                  <p className="text-xs text-slate-400">Live check-in timeline</p>
                </div>
              </div>

              <PatientQueuePanel onViewPatient={setSelectedPatient} />
            </div>
          </div>
        </div>
      </main>

      {addSlotTarget && (
        <AddSlotModal
          dayLabel={FULL_DAYS[addSlotTarget.dayIdx]}
          timeLabel={TIME_SLOTS[addSlotTarget.timeIdx]}
          onClose={() => setAddSlotTarget(null)}
        />
      )}

      {selectedPatient && (
        <PatientModal
          patient={selectedPatient}
          onClose={() => setSelectedPatient(null)}
        />
      )}
    </div>
  );
}