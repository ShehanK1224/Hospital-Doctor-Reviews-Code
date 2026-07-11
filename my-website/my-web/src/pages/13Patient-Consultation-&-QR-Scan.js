/**
 * MediVault - Secure Patient Consultation & QR Scan Gate
 * A premium, fully responsive React component for the MediVault healthcare platform.
 */

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // 👈 React Router එකතු කරන ලදී
import {
  LayoutDashboard,
  User,
  Link as LinkIcon,
  QrCode,
  Calendar,
  Star,
  Building,
  ShieldAlert,
  CheckCircle2,
  ChevronDown,
  ScanLine,
  X,
  Menu,
  Loader2,
  Wifi,
  Activity,
} from "lucide-react";

/* ─────────────────────────────────────────────
   NAV CONFIG
   Added path parameter for proper navigation
   ───────────────────────────────────────────── */
const NAV_ITEMS = [
  { id: "overview",      label: "Overview",                     icon: LayoutDashboard, path: "/doctor/overview" },
  { id: "profile",       label: "Doctor Profile",               icon: User, path: "/doctor/profile" },
  { id: "affiliations",  label: "Hospital Affiliations",        icon: LinkIcon, path: "/doctor/affiliations" },
  { id: "qr",            label: "Patient Consultation & QR",    icon: QrCode, path: "/doctor/consultation" },          // ← ACTIVE PAGE
  { id: "schedules",     label: "Schedules & Bookings",         icon: Calendar, path: "/doctor/schedules" },
  { id: "reviews",       label: "My Reviews",                   icon: Star, path: "/doctor/reviews" },
];

/* ─────────────────────────────────────────────
   HOSPITAL OPTIONS
   ───────────────────────────────────────────── */
const HOSPITALS = [
  { value: "",           label: "Select Hospital..." },
  { value: "city",       label: "City Central Hospital" },
  { value: "general",    label: "General Healthcare Clinic" },
  { value: "apollo",     label: "Apollo Medical Centre" },
  { value: "sunrise",    label: "Sunrise Specialty Hospital" },
];

/* ─────────────────────────────────────────────
   SCAN STATES
   ───────────────────────────────────────────── */
const SCAN_STATES = { IDLE: "idle", SCANNING: "scanning", SUCCESS: "success" };

export default function MediVaultConsultationPage() {
  const navigate = useNavigate(); // 👈 useNavigate සක්‍රීය කරන ලදී

  /* ── STATE ── */
  const [activeNav, setActiveNav]         = useState("qr");
  const [selectedHospital, setSelectedHospital] = useState("");
  const [scanState, setScanState]         = useState(SCAN_STATES.IDLE);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scanProgress, setScanProgress]   = useState(0);

  /* ── Step 2 is gated ── */
  const step2Enabled = selectedHospital !== "";

  /* ── SCAN SIMULATION ── */
  const handleScanClick = () => {
    if (!step2Enabled) return;
    setScanState(SCAN_STATES.SCANNING);
    setScanProgress(0);

    const interval = setInterval(() => {
      setScanProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + 5;
      });
    }, 80);

    setTimeout(() => {
      clearInterval(interval);
      setScanProgress(100);
      setScanState(SCAN_STATES.SUCCESS);

      /* ── 👈 QR Scan එක සාර්ථක වූ පසු ස්වයංක්‍රීයව 14 වෙනි පිටුවට (EHR) රැගෙන යයි ── */
      setTimeout(() => {
        setScanState(SCAN_STATES.IDLE);
        setScanProgress(0);
        navigate("/doctor/patient-ehr"); // 👈 රෝගියාගේ EHR පිටුවට ලින්ක් කර ඇත
      }, 2500);
    }, 2000);
  };

  /* ── Sidebar/BottomNav Navigation Handler ── */
  const handleNavClick = (id) => {
    setActiveNav(id);
    setMobileMenuOpen(false);
    
    // 👈 ලින්ක් එක සොයාගෙන අදාළ පිටුවට ගමන් කිරීම
    const selectedItem = NAV_ITEMS.find(item => item.id === id);
    if (selectedItem && selectedItem.path) {
      navigate(selectedItem.path);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col lg:flex-row font-sans relative"
      style={{ backgroundColor: "#F4F7FE", fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}
    >
      {/* MOBILE HAMBURGER OVERLAY MENU */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex sm:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-72 h-full bg-white shadow-2xl flex flex-col p-6">
            <MediVaultBrand navigate={navigate} />
            <nav className="flex-1 mt-8 space-y-1">
              {NAV_ITEMS.map((item) => (
                <SidebarNavItem
                  key={item.id}
                  item={item}
                  isActive={activeNav === item.id}
                  expanded={true}
                  onClick={() => handleNavClick(item.id)}
                />
              ))}
            </nav>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}

      {/* LEFT SIDEBAR */}
      <aside className="hidden sm:flex flex-col lg:w-72 w-20 min-h-screen bg-white border-r border-slate-100 shadow-[2px_0_20px_rgb(0,0,0,0.03)] shrink-0 sticky top-0 h-screen overflow-y-auto z-40">
        <div className="p-5 lg:p-6 border-b border-slate-100 cursor-pointer" onClick={() => navigate("/")}>
          <MediVaultBrand />
        </div>

        <nav className="flex-1 p-3 lg:p-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <SidebarNavItem
              key={item.id}
              item={item}
              isActive={activeNav === item.id}
              expanded={false}
              onClick={() => handleNavClick(item.id)}
            />
          ))}
        </nav>

        <div className="p-3 lg:p-4 border-t border-slate-100">
          <div 
            onClick={() => navigate("/doctor/profile")} // 👈 Doctor Profile එකට ලින්ක් කර ඇත
            className="flex items-center gap-3 p-2 rounded-2xl hover:bg-slate-50 cursor-pointer transition-colors"
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm font-semibold shrink-0"
              style={{ background: "linear-gradient(135deg, #0052CC, #00A3C4)" }}
            >
              DR
            </div>
            <div className="hidden lg:block min-w-0">
              <p className="text-sm font-semibold text-slate-800 truncate">Dr. Rahul Mehta</p>
              <p className="text-xs text-slate-400 truncate">MD, Cardiologist</p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN WORKSPACE CANVAS */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <button
            className="sm:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100 transition-colors"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={22} />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0" style={{ background: "#0052CC" }}>
              <QrCode size={16} />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-slate-800 leading-tight">Secure Patient Consultation Gate</h1>
              <p className="text-xs text-slate-400 hidden sm:block">Two-step identity verification • MediVault EHR Platform</p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-emerald-600">Session Active</span>
          </div>
        </header>

        <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto w-full">
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 lg:gap-6">
            <div className="xl:col-span-2">
              <VerificationCard
                selectedHospital={selectedHospital}
                setSelectedHospital={setSelectedHospital}
                step2Enabled={step2Enabled}
                scanState={scanState}
                scanProgress={scanProgress}
                handleScanClick={handleScanClick}
              />
            </div>

            <div className="flex flex-col gap-5">
              <ComplianceNoticePanel />
              <AuditStatsPanel />
            </div>
          </div>

          <div className="h-20 sm:h-6" />
        </div>
      </main>

      {/* MOBILE BOTTOM NAVIGATION BAR */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-100 shadow-[0_-4px_20px_rgb(0,0,0,0.06)] px-2 py-2 flex items-center justify-around safe-area-pb">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              className="flex flex-col items-center gap-0.5 px-2 py-1 min-h-[48px] min-w-[48px] rounded-2xl transition-colors"
              style={isActive ? { color: "#0052CC" } : { color: "#94a3b8" }}
              onClick={() => handleNavClick(item.id)}
              aria-label={item.label}
            >
              <div className={`p-1.5 rounded-xl transition-all ${isActive ? "bg-blue-50" : ""}`}>
                <Icon size={20} />
              </div>
              <span className="text-[9px] font-medium leading-none truncate max-w-[52px] text-center">
                {item.label.split(" ")[0]}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

function MediVaultBrand() {
  return (
    <div className="flex items-center gap-3">
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: "linear-gradient(135deg, #0052CC 0%, #00A3C4 100%)" }}
      >
        <Activity size={18} className="text-white" />
      </div>
      <div className="hidden lg:block">
        <p className="font-bold text-slate-800 text-base leading-none">MediVault</p>
        <p className="text-xs text-slate-400 mt-0.5">Clinical Portal v3</p>
      </div>
    </div>
  );
}

function SidebarNavItem({ item, isActive, onClick }) {
  const Icon = item.icon;

  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl transition-all duration-150 text-left group"
      style={
        isActive
          ? { backgroundColor: "#EBF2FF", color: "#0052CC" }
          : { color: "#64748b" }
      }
    >
      <div
        className="w-8 h-8 flex items-center justify-center rounded-xl shrink-0 transition-colors"
        style={isActive ? { backgroundColor: "#0052CC" } : {}}
      >
        <Icon
          size={17}
          className={isActive ? "text-white" : "text-slate-400 group-hover:text-slate-600"}
        />
      </div>
      <span className="hidden lg:block text-sm font-medium truncate">
        {item.label}
      </span>
      {isActive && (
        <div className="hidden lg:block ml-auto w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#0052CC" }} />
      )}
    </button>
  );
}

function VerificationCard({
  selectedHospital, setSelectedHospital,
  step2Enabled, scanState, scanProgress, handleScanClick
}) {
  return (
    <div
      className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden"
    >
      <div className="px-6 sm:px-8 pt-6 sm:pt-8 pb-5 border-b border-slate-50">
        <div className="flex items-start gap-4">
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
            style={{ background: "linear-gradient(135deg, #0052CC15, #00A3C415)", border: "1.5px solid #0052CC25" }}
          >
            <QrCode size={22} style={{ color: "#0052CC" }} />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-800">Patient Verification Workflow</h2>
            <p className="text-sm text-slate-400 mt-0.5">Complete both steps to access protected health records</p>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-5">
          <StepPill number={1} label="Institute" done={!!selectedHospital} active={true} />
          <div className={`flex-1 h-0.5 rounded-full transition-all duration-500 ${selectedHospital ? "bg-blue-200" : "bg-slate-100"}`} />
          <StepPill number={2} label="QR Scan" done={scanState === "success"} active={step2Enabled} />
        </div>
      </div>

      <div className="px-6 sm:px-8 py-6 sm:py-8 space-y-8">

        <section>
          <div className="flex items-center gap-2 mb-3">
            <div
              className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold text-white"
              style={{ backgroundColor: "#0052CC" }}
            >1</div>
            <label className="text-sm font-semibold text-slate-700">
              Select Your Current Practicing Medical Institute
              <span className="ml-1 text-rose-400">*</span>
              <span className="ml-2 text-xs font-normal text-slate-400">(Mandatory)</span>
            </label>
          </div>

          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none z-10">
              <Building size={18} style={{ color: selectedHospital ? "#0052CC" : "#94a3b8" }} />
            </div>
            <select
              value={selectedHospital}
              onChange={(e) => setSelectedHospital(e.target.value)}
              className="w-full min-h-[48px] pl-11 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-700 appearance-none cursor-pointer transition-all duration-200 focus:outline-none focus:ring-2 focus:bg-white"
              style={{
                focusRingColor: "#0052CC",
                "--tw-ring-color": "#0052CC30",
                borderColor: selectedHospital ? "#0052CC40" : "",
                backgroundColor: selectedHospital ? "#F0F5FF" : "",
              }}
            >
              {HOSPITALS.map((h) => (
                <option key={h.value} value={h.value}>{h.label}</option>
              ))}
            </select>
            <ChevronDown
              size={16}
              className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400"
            />
          </div>

          {selectedHospital && (
            <div className="flex items-center gap-2 mt-3 px-3 py-2 rounded-xl" style={{ backgroundColor: "#F0FDF4" }}>
              <CheckCircle2 size={15} style={{ color: "#16a34a" }} />
              <span className="text-xs font-medium" style={{ color: "#15803d" }}>
                Institute confirmed — you may proceed to QR scanning
              </span>
            </div>
          )}
        </section>

        <section
          className="transition-all duration-300"
          style={{
            opacity: step2Enabled ? 1 : 0.45,
            pointerEvents: step2Enabled ? "auto" : "none",
          }}
        >
          <div className="flex items-center gap-2 mb-1">
            <div
              className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold text-white"
              style={{ backgroundColor: step2Enabled ? "#00A3C4" : "#cbd5e1" }}
            >2</div>
            <label className="text-sm font-semibold text-slate-700">Scan Patient Identity QR Code</label>
          </div>
          <p className="text-xs text-slate-400 mb-4 ml-8">
            Once an authorized hospital is selected above, scan the patient's secure digital QR code presented on their mobile app.
          </p>

          <div
            className="relative w-full rounded-2xl overflow-hidden border border-slate-100"
            style={{
              aspectRatio: "16/9",
              maxHeight: "320px",
              background: scanState === "success"
                ? "linear-gradient(135deg, #00A3C410, #00A3C425)" 
                : "linear-gradient(160deg, #0F172A 0%, #1E293B 100%)",
            }}
          >
            {scanState !== "success" && (
              <>
                <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 rounded-tl-sm" style={{ borderColor: "#00A3C4" }} />
                <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 rounded-tr-sm" style={{ borderColor: "#00A3C4" }} />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 rounded-bl-sm" style={{ borderColor: "#00A3C4" }} />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 rounded-br-sm" style={{ borderColor: "#00A3C4" }} />

                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{
                      backgroundColor: "#ffffff08",
                      border: "1px solid #ffffff15",
                    }}
                  >
                    {scanState === "scanning" ? (
                      <Loader2 size={32} className="text-teal-400 animate-spin" />
                    ) : (
                      <QrCode size={32} className="text-slate-400" />
                    )}
                  </div>
                  <p className="text-xs text-slate-400 font-medium">
                    {scanState === "scanning"
                      ? "Verifying patient identity..."
                      : "Position patient QR code here"}
                  </p>
                  {scanState === "scanning" && (
                    <div className="w-32 h-1 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-100"
                        style={{
                          width: `${scanProgress}%`,
                          backgroundColor: "#00A3C4",
                        }}
                      />
                    </div>
                  )}
                </div>

                {scanState === "scanning" && (
                  <div
                    className="absolute left-4 right-4 h-0.5 animate-[scan_1.5s_ease-in-out_infinite]"
                    style={{
                      backgroundColor: "#00A3C4",
                      boxShadow: "0 0 8px 2px #00A3C480",
                      top: "40%",
                    }}
                  />
                )}
              </>
            )}

            {scanState === "success" && (
              <div
                className="absolute inset-0 flex flex-col items-center justify-center gap-3"
                style={{
                  backgroundColor: "#00A3C420",
                  border: "2px solid #00A3C440",
                  borderRadius: "16px",
                }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "#00A3C4" }}
                >
                  <CheckCircle2 size={34} className="text-white" />
                </div>
                <div className="text-center">
                  <p className="font-bold text-lg" style={{ color: "#007A96" }}>Identity Verified!</p>
                  <p className="text-sm" style={{ color: "#00A3C4" }}>Redirecting to Patient EHR…</p>
                </div>
                <div className="flex gap-2 flex-wrap justify-center px-4">
                  {["Patient: J. Sharma", "DOB: 14 Mar 1985", "ID: MV-8821"].map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full font-medium"
                      style={{ backgroundColor: "#00A3C415", color: "#007A96", border: "1px solid #00A3C430" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {scanState !== "success" && (
              <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-lg bg-black/40 backdrop-blur-sm">
                <Wifi size={11} className="text-teal-400" />
                <span className="text-[10px] font-medium text-white/80">
                  {scanState === "scanning" ? "READING" : "LIVE"}
                </span>
                {scanState !== "scanning" && (
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                )}
              </div>
            )}

            {!step2Enabled && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-900/60 backdrop-blur-[2px] rounded-2xl">
                <div className="flex flex-col items-center gap-2 text-center px-6">
                  <div className="w-10 h-10 rounded-xl bg-slate-700 flex items-center justify-center">
                    <ScanLine size={20} className="text-slate-400" />
                  </div>
                  <p className="text-xs text-slate-400 font-medium">Select a hospital above to unlock scanning</p>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleScanClick}
            disabled={!step2Enabled || scanState === "scanning" || scanState === "success"}
            className="mt-4 w-full min-h-[48px] rounded-2xl font-semibold text-sm flex items-center justify-center gap-2.5 transition-all duration-200 shadow-sm"
            style={
              !step2Enabled
                ? { backgroundColor: "#e2e8f0", color: "#94a3b8", cursor: "not-allowed" }
                : scanState === "success"
                ? { backgroundColor: "#00A3C4", color: "white" }
                : { backgroundColor: "#0052CC", color: "white" }
            }
          >
            {scanState === "scanning" ? (
              <><Loader2 size={18} className="animate-spin" /> Scanning in Progress…</>
            ) : scanState === "success" ? (
              <><CheckCircle2 size={18} /> Patient Verified Successfully</>
            ) : (
              <><QrCode size={18} /> Scan Patient QR Code</>
            )}
          </button>
        </section>
      </div>
    </div>
  );
}

function StepPill({ number, label, done, active }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-all duration-300"
        style={
          done
            ? { backgroundColor: "#00A3C4", color: "white" }
            : active
            ? { backgroundColor: "#0052CC", color: "white" }
            : { backgroundColor: "#f1f5f9", color: "#94a3b8" }
        }
      >
        {done ? <CheckCircle2 size={14} /> : number}
      </div>
      <span
        className="text-xs font-medium hidden sm:block transition-colors"
        style={{ color: active ? "#0052CC" : "#94a3b8" }}
      >
        {label}
      </span>
    </div>
  );
}

function ComplianceNoticePanel() {
  return (
    <div
      className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-5 sm:p-6"
    >
      <div className="flex items-start gap-3 mb-4">
        <div
          className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0"
          style={{ backgroundColor: "#FFF7ED", border: "1px solid #FED7AA" }}
        >
          <ShieldAlert size={20} style={{ color: "#EA580C" }} />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-800">Security Protocol Notice</h3>
          <p className="text-xs text-slate-400 mt-0.5">Compliance & Audit System</p>
        </div>
      </div>

      <p className="text-xs text-slate-500 leading-relaxed">
        All electronic health record views are heavily audited under the chosen medical institute's
        practice session. <strong className="text-slate-700">Unauthorized scanning is strictly logged</strong> and
        subject to institutional review under applicable data protection regulations.
      </p>

      <div className="flex flex-wrap gap-2 mt-4">
        {["HIPAA", "ISO 27001", "HL7 FHIR"].map((badge) => (
          <span
            key={badge}
            className="text-[10px] font-semibold px-2.5 py-1 rounded-lg"
            style={{ backgroundColor: "#F0F5FF", color: "#0052CC", border: "1px solid #BFDBFE" }}
          >
            {badge}
          </span>
        ))}
      </div>
    </div>
  );
}

function AuditStatsPanel() {
  const stats = [
    { label: "Today's Scans",    value: "12",   accent: "#0052CC", bg: "#EBF2FF" },
    { label: "Verified",         value: "12",   accent: "#00A3C4", bg: "#E0F7FA" },
    { label: "Session Duration", value: "2h 14m", accent: "#7C3AED", bg: "#F5F3FF" },
    { label: "Audit Events",     value: "48",   accent: "#D97706", bg: "#FFFBEB" },
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-5 sm:p-6">
      <h3 className="text-sm font-bold text-slate-800 mb-4">Today's Session Overview</h3>
      <div className="grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl p-3 flex flex-col gap-1"
            style={{ backgroundColor: s.bg }}
          >
            <p className="text-lg font-bold" style={{ color: s.accent }}>{s.value}</p>
            <p className="text-[10px] font-medium text-slate-500 leading-tight">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap');
    @keyframes scan {
      0%   { top: 20%; opacity: 1; }
      50%  { top: 75%; opacity: 0.8; }
      100% { top: 20%; opacity: 1; }
    }
    select:focus {
      outline: none;
      box-shadow: 0 0 0 3px #0052CC20;
      border-color: #0052CC !important;
    }
  `}</style>
);

export function App() {
  return (
    <>
      <GlobalStyles />
      <MediVaultConsultationPage />
    </>
  );
}