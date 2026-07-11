import { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 React Router එකතු කරන ලදී
import {
  LayoutDashboard,
  Building,
  UserPlus,
  Calendar,
  Star,
  LogOut,
  Bell,
  Users,
  Clock,
  QrCode,
  Copy,
  Printer,
  ShieldCheck,
  ChevronRight,
  Menu,
  X,
  TrendingUp,
  FileText,
  CheckCircle,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// DESIGN TOKENS — MediVault brand system
// Primary blue #0052CC, Accent teal #00A3C4, background #F4F7FE
// ─────────────────────────────────────────────────────────────────────────────

// ─── MOCK DATA ──────────────────────────────────────────────────────────────

// Today's active doctor schedule data
const doctorSchedule = [
  { id: 1, name: "Dr. Amara Perera",   dept: "Cardiology",    slot: "08:00 – 12:00", status: "active" },
  { id: 2, name: "Dr. Rajan Mendis",   dept: "Neurology",     slot: "09:00 – 13:00", status: "booked" },
  { id: 3, name: "Dr. Sasha Almeida",  dept: "Orthopedics",   slot: "10:00 – 14:00", status: "available" },
  { id: 4, name: "Dr. Priya Senanayake",dept: "Pediatrics",   slot: "11:00 – 15:00", status: "active" },
  { id: 5, name: "Dr. Harith Fernando", dept: "Oncology",     slot: "13:00 – 17:00", status: "booked" },
];

// Recent CV / recruitment inbox data
const cvInbox = [
  { id: 1, name: "Dr. Nalini Wijeratne",   spec: "General Surgery",   time: "2h ago" },
  { id: 2, name: "Dr. Kasun Rajapaksa",    spec: "Radiology",         time: "5h ago" },
  { id: 3, name: "Dr. Fathima Zarook",     spec: "Dermatology",       time: "Yesterday" },
  { id: 4, name: "Dr. Asanka Gunathilake", spec: "Anesthesiology",    time: "Yesterday" },
];

// ─── STATUS PILL ─────────────────────────────────────────────────────────────
// Color-coded pill for doctor availability status
const StatusPill = ({ status }) => {
  const map = {
    active:    { label: "Active",       bg: "bg-emerald-50",  text: "text-emerald-700", dot: "bg-emerald-500" },
    booked:    { label: "Fully Booked", bg: "bg-rose-50",     text: "text-rose-700",    dot: "bg-rose-500" },
    available: { label: "Available",    bg: "bg-sky-50",      text: "text-sky-700",     dot: "bg-sky-500" },
  };
  const { label, bg, text, dot } = map[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${bg} ${text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
};

// ─── QR MOCKUP BLOCK ─────────────────────────────────────────────────────────
// Visual QR code placeholder SVG + copy/print action buttons
const QrBlock = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-3 bg-white rounded-2xl border border-slate-100 px-4 py-2.5 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
      {/* Miniature QR SVG mockup — high-contrast black/white grid pattern */}
      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-white border border-slate-200 p-1 flex items-center justify-center">
        <svg viewBox="0 0 20 20" width="28" height="28">
          {/* QR corner markers */}
          <rect x="0" y="0" width="7" height="7" fill="#0052CC" rx="1"/>
          <rect x="1" y="1" width="5" height="5" fill="white" rx="0.5"/>
          <rect x="2" y="2" width="3" height="3" fill="#0052CC" rx="0.3"/>

          <rect x="13" y="0" width="7" height="7" fill="#0052CC" rx="1"/>
          <rect x="14" y="1" width="5" height="5" fill="white" rx="0.5"/>
          <rect x="15" y="2" width="3" height="3" fill="#0052CC" rx="0.3"/>

          <rect x="0" y="13" width="7" height="7" fill="#0052CC" rx="1"/>
          <rect x="1" y="14" width="5" height="5" fill="white" rx="0.5"/>
          <rect x="2" y="15" width="3" height="3" fill="#0052CC" rx="0.3"/>

          {/* QR data dots */}
          {[9,11,13,15,17].map(x => [9,11,13,15,17].map(y =>
            Math.random() > 0.4 ? <rect key={`${x}-${y}`} x={x} y={y} width="1.5" height="1.5" fill="#0052CC"/> : null
          ))}
          <rect x="9" y="9" width="1.5" height="1.5" fill="#0052CC"/>
          <rect x="11" y="10" width="1.5" height="1.5" fill="#0052CC"/>
          <rect x="13" y="9" width="1.5" height="1.5" fill="#0052CC"/>
          <rect x="9" y="13" width="1.5" height="1.5" fill="#0052CC"/>
          <rect x="11" y="13" width="1.5" height="1.5" fill="#0052CC"/>
        </svg>
      </div>

      {/* Hospital ID text */}
      <div className="flex flex-col">
        <span className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">Hospital ID</span>
        <span className="text-sm font-bold text-slate-700 font-mono tracking-wider">CCH-0052-LK</span>
      </div>

      {/* Action buttons: Copy ID and Print QR */}
      <div className="flex gap-1.5 ml-1">
        <button
          onClick={handleCopy}
          className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 h-8
            ${copied
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-slate-50 text-slate-600 border border-slate-200 hover:bg-[#0052CC] hover:text-white hover:border-[#0052CC]"
            }`}
        >
          {copied ? <CheckCircle size={12}/> : <Copy size={12}/>}
          {copied ? "Copied!" : "Copy ID"}
        </button>
        <button className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-50 text-slate-600 border border-slate-200 hover:bg-[#0052CC] hover:text-white hover:border-[#0052CC] transition-all duration-200 h-8">
          <Printer size={12}/>
          Print QR
        </button>
      </div>
    </div>
  );
};

// ─── METRIC CARD ─────────────────────────────────────────────────────────────
// Reusable analytics card with icon, value, label, and optional sub-content
const MetricCard = ({ icon: Icon, iconColor, iconBg, label, value, children }) => (
  <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col gap-3">
    {/* Card header: icon badge + label */}
    <div className="flex items-center justify-between">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconBg}`}>
        <Icon size={18} className={iconColor}/>
      </div>
      <ChevronRight size={16} className="text-slate-300"/>
    </div>
    {/* Primary metric value */}
    <div>
      <p className="text-3xl font-bold text-slate-800 leading-none">{value}</p>
      <p className="text-sm text-slate-400 mt-1 font-medium">{label}</p>
    </div>
    {/* Optional sub-content: badge, progress bar, link */}
    {children}
  </div>
);

// ─── SIDEBAR NAV ITEM ────────────────────────────────────────────────────────
// Navigation menu item with active/inactive visual states
const NavItem = ({ icon: Icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 text-left
      ${active
        ? "bg-[#0052CC] text-white shadow-[0_4px_14px_rgba(0,82,204,0.35)]"
        : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
      }`}
  >
    <Icon size={18}/>
    {/* Label hidden on tablet (icon-only mode), shown on desktop */}
    <span className="hidden lg:inline">{label}</span>
  </button>
);

// ─────────────────────────────────────────────────────────────────────────────
// MAIN DASHBOARD COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
export default function MediVaultDashboard() {
  const navigate = useNavigate(); // 👈 සක්‍රීය කරන ලදී

  // State: active nav item, mobile menu open
  const [activeNav, setActiveNav] = useState("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // 👈 මෙතන තමයි ඔයාගේ අලුත් පිටුවල ලින්ක්ස් (paths) ඇතුළත් කළේ
  const navItems = [
    { id: "overview",     label: "Overview",              icon: LayoutDashboard, path: '/hospital/overview' },
    { id: "profile",      label: "Hospital Profile",      icon: Building,        path: '/hospital/profile' },
    { id: "recruitment",  label: "Doctor Recruitment",    icon: UserPlus,        path: '/hospital/staff' },
    { id: "bookings",     label: "Bookings & Schedules",  icon: Calendar,        path: '/hospital/bookings' },
    { id: "reviews",      label: "Reviews & Feedback",    icon: Star,            path: '/hospital/reviews' },
  ];

  return (
    // ── Root Wrapper ─────────────────────────────────────────────────────────
    <div className="min-h-screen bg-[#F4F7FE] font-sans flex flex-col">

      {/* ── MOBILE TOP BAR ───────────────────────────────────────────────── */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-slate-100 sticky top-0 z-30">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-7 h-7 rounded-lg bg-[#0052CC] flex items-center justify-center">
            <span className="text-white text-xs font-black">M</span>
          </div>
          <span className="text-slate-800 font-bold text-base">MediVault</span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-50 text-slate-600 border border-slate-200"
        >
          {mobileMenuOpen ? <X size={18}/> : <Menu size={18}/>}
        </button>
      </div>

      {/* ── MOBILE OVERLAY MENU ────────────────────────────────────────────── */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-20 bg-black/30 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}>
          <div
            className="absolute top-14 left-0 right-0 bg-white border-b border-slate-100 px-4 py-4 shadow-xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => { navigate(item.path); setMobileMenuOpen(false); }} // 👈 මොබයිල් මෙනු බටන් ලින්ක් කළා
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all h-12
                    ${activeNav === item.id
                      ? "bg-[#0052CC] text-white"
                      : "text-slate-600 hover:bg-slate-50"
                    }`}
                >
                  <item.icon size={18}/>
                  {item.label}
                </button>
              ))}
              <div className="border-t border-slate-100 mt-2 pt-2">
                <button 
                  onClick={() => navigate('/')} 
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-rose-500 hover:bg-rose-50 w-full h-12"
                >
                  <LogOut size={18}/>
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── TWO-COLUMN LAYOUT WRAPPER ──────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">

        {/* ════════════════════════════════════════════════════════════════════
            LEFT SIDEBAR — Fixed-width premium navigation panel
            ════════════════════════════════════════════════════════════════════ */}
        <aside className="hidden lg:flex flex-col bg-white border-r border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-r-3xl z-10
          w-20 lg:w-20 xl:w-72 transition-all duration-300 shrink-0">

          <div className="px-4 py-6 border-b border-slate-50 flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-9 h-9 rounded-xl bg-[#0052CC] flex items-center justify-center shrink-0 shadow-[0_4px_14px_rgba(0,82,204,0.35)]">
              <span className="text-white font-black text-sm">M</span>
            </div>
            <div className="hidden xl:flex flex-col">
              <span className="text-slate-800 font-bold text-base leading-none">MediVault</span>
              <span className="text-[10px] text-[#00A3C4] font-semibold tracking-widest uppercase">Health Platform</span>
            </div>
          </div>

          <div className="px-3 py-4 border-b border-slate-50">
            <div className="flex items-center gap-2.5 bg-slate-50 rounded-2xl p-3">
              <div className="w-8 h-8 rounded-xl bg-[#0052CC]/10 flex items-center justify-center shrink-0">
                <span className="text-[#0052CC] font-bold text-xs">CC</span>
              </div>
              <div className="hidden xl:flex flex-col min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-slate-700 font-bold text-xs truncate">City Central Hospital</span>
                  <ShieldCheck size={12} className="text-emerald-500 shrink-0"/>
                </div>
                <span className="text-[10px] text-slate-400">Verified Partner</span>
              </div>
            </div>
          </div>

          <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
            <p className="hidden xl:block text-[10px] text-slate-400 font-semibold uppercase tracking-widest px-3 mb-2">Menu</p>
            {navItems.map(item => (
              <NavItem
                key={item.id}
                icon={item.icon}
                label={item.label}
                active={activeNav === item.id}
                onClick={() => navigate(item.path)} // 👈 ඩෙස්ක්ටොප් මෙනු බටන් අදාළ පිටුවට ලින්ක් කළා
              />
            ))}
          </nav>

          <div className="px-3 py-4 border-t border-slate-50">
            <button 
              onClick={() => navigate('/')} 
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-rose-400 hover:bg-rose-50 hover:text-rose-600 transition-all duration-200"
            >
              <LogOut size={18}/>
              <span className="hidden xl:inline">Logout</span>
            </button>
          </div>
        </aside>

        {/* ════════════════════════════════════════════════════════════════════
            MAIN CONTENT AREA
            ════════════════════════════════════════════════════════════════════ */}
        <main className="flex-1 overflow-y-auto">

          {/* ── TOP HEADER BAR ───────────────────────────────────────────── */}
          <header className="bg-white border-b border-slate-100 px-4 md:px-6 py-4 sticky top-0 z-10 shadow-[0_2px_12px_rgb(0,0,0,0.03)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-slate-800 capitalize">
                  {activeNav === "overview" ? "Dashboard Overview" : `${activeNav} Management`}
                </h1>
                <p className="text-xs text-slate-400 mt-0.5 font-medium">Welcome back, Colombo City Central Admin terminal.</p>
              </div>

              <div className="flex items-center flex-wrap gap-4 self-start sm:self-auto">
                <QrBlock />
                <div className="hidden sm:block w-px h-8 bg-slate-100" />
                <button className="relative w-10 h-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors">
                  <Bell size={18}/>
                  <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white animate-pulse" />
                </button>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#0052CC] to-[#00A3C4] flex items-center justify-center shadow-[0_4px_12px_rgba(0,82,204,0.2)]">
                  <span className="text-white font-bold text-sm">AD</span>
                </div>
              </div>
            </div>
          </header>

          <div className="p-4 md:p-6 lg:p-8">

            {/* PLACEHOLDER WRAPPERS (Unreachable visually now, but kept strictly to not break original code structure) */}
            {activeNav !== "overview" && (
              <div className="bg-white border border-slate-100 rounded-2xl p-8 md:p-16 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col items-center max-w-xl mx-auto mt-6">
                <div className="w-16 h-16 rounded-2xl bg-[#0052CC]/5 flex items-center justify-center mb-4 text-[#0052CC]">
                  <FileText size={28}/>
                </div>
                <h3 className="text-lg font-bold text-slate-800 capitalize">{activeNav} View Terminal</h3>
                <p className="text-slate-400 text-sm mt-1 max-w-xs leading-relaxed">
                  Enterprise workflow subsystem fully mounted. Real-time encryption pipelines active on this section.
                </p>
                <button className="mt-5 px-5 py-2 rounded-xl text-xs font-semibold bg-[#0052CC] text-white hover:shadow-lg hover:opacity-90 transition-all">
                  Configure Settings
                </button>
              </div>
            )}

            {/* PRODUCTION CORE VIEW */}
            {activeNav === "overview" && (
              <div className="space-y-6 md:space-y-8">

                {/* 1. THREE-COLUMN METRICS GRID BLOCK */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
                  <MetricCard icon={Users} iconColor="text-blue-600" iconBg="bg-blue-50" label="Total Tokens Scanned" value="14,282">
                    <div className="flex items-center gap-1.5 mt-1">
                      <TrendingUp size={14} className="text-emerald-500"/>
                      <span className="text-xs font-bold text-emerald-600">+12%</span>
                      <span className="text-[11px] text-slate-400 font-medium">vs last month</span>
                    </div>
                  </MetricCard>

                  <MetricCard icon={Calendar} iconColor="text-cyan-600" iconBg="bg-cyan-50" label="Active Channels Today" value="84">
                    <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
                      <div className="bg-[#00A3C4] h-full rounded-full" style={{ width: "65%" }} />
                    </div>
                    <p className="text-[11px] text-slate-400 font-medium mt-1">65% capacity filled</p>
                  </MetricCard>

                  <MetricCard icon={Clock} iconColor="text-indigo-600" iconBg="bg-indigo-50" label="Doctors On Duty" value="18">
                    <div className="flex items-center gap-2 mt-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                      <span className="text-xs text-slate-500 font-medium">All terminals operating normal</span>
                    </div>
                  </MetricCard>
                </div>

                {/* 2. TWO-COLUMN SPLIT GRID BLOCK */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 md:gap-8 items-start">
                  
                  <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-50 flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-slate-800 text-sm">Today's Active Channels</h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">Real-time room status tracking terminal</p>
                      </div>
                      <span 
                        onClick={() => navigate('/hospital/bookings')} // 👈 View Full Calendar බටන් එක Bookings පිටුවට ලින්ක් කළා
                        className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-semibold text-slate-500 hover:bg-slate-50 cursor-pointer transition-colors"
                      >
                        View Full Calendar
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[500px]">
                        <thead>
                          <tr className="bg-slate-50/70 border-b border-slate-100">
                            <th className="px-5 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">Doctor</th>
                            <th className="px-5 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">Department</th>
                            <th className="px-5 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">Time Slot</th>
                            <th className="px-5 py-3 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {doctorSchedule.map((doc) => (
                            <tr key={doc.id} className="hover:bg-slate-50/40 transition-colors">
                              <td className="px-5 py-3.5 text-xs font-bold text-slate-700">{doc.name}</td>
                              <td className="px-5 py-3.5 text-xs font-medium text-slate-500">{doc.dept}</td>
                              <td className="px-5 py-3.5 text-xs font-mono text-slate-600 font-medium">{doc.slot}</td>
                              <td className="px-5 py-3.5"><StatusPill status={doc.status} /></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-50">
                      <h3 className="font-bold text-slate-800 text-sm">Recruitment Inbox</h3>
                      <p className="text-[11px] text-slate-400 mt-0.5">Recent doctor registration applications</p>
                    </div>

                    <div className="divide-y divide-slate-50 max-h-[340px] overflow-y-auto px-1">
                      {cvInbox.map((cv) => (
                        <div key={cv.id} className="p-4 flex items-center justify-between gap-3 hover:bg-slate-50/30 transition-all rounded-xl my-1">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-[#00A3C4]/10 text-[#00A3C4] flex items-center justify-center flex-shrink-0 font-bold text-xs">
                              {cv.name.split(" ").pop()[0]}
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-slate-700 truncate">{cv.name}</p>
                              <p className="text-[10px] text-slate-400 font-medium truncate">{cv.spec}</p>
                              <p className="text-[9px] text-slate-300 mt-0.5">{cv.time}</p>
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-1.5 shrink-0">
                            <button className="px-3 py-1.5 text-[10px] font-bold rounded-lg border border-[#00A3C4] text-[#00A3C4] hover:bg-[#00A3C4] hover:text-white transition-all duration-200 h-7 min-w-[60px]">
                              View CV
                            </button>
                            <button className="px-3 py-1.5 text-[10px] font-bold rounded-lg bg-[#0052CC] text-white hover:bg-[#003DA0] transition-all duration-200 h-7 min-w-[50px]">
                              Accept
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="px-5 py-3 border-t border-slate-50 bg-slate-50/40">
                      <button 
                        onClick={() => navigate('/hospital/staff')} // 👈 View All Applications බටන් එක Recruitment පිටුවට ලින්ක් කළා
                        className="w-full text-center text-xs font-semibold text-[#0052CC] hover:underline py-1"
                      >
                        View All Applications →
                      </button>
                    </div>
                  </div>
                </div>

                <div className="h-4" />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}