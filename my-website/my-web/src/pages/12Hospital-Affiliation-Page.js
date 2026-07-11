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
  Menu,
  X,
  MapPin,
  Clock,
  CheckCircle2,
  FileUp,
  Search,
  Shield,
  ChevronRight,
  BadgeCheck,
  Building2,
  Stethoscope,
  AlertCircle,
  Hospital,
} from "lucide-react";

// ─────────────────────────────────────────────
// MOCK DATA: Hospital invitations sent to doctor
// ─────────────────────────────────────────────
const INVITATIONS = [
  {
    id: 1,
    name: "Colombo National Hospital",
    location: "Colombo 08, Western Province",
    dateReceived: "2 June 2026",
    specialty: "General Surgery Unit",
    type: "Full-Time Consultant",
    terms: `STAFF APPOINTMENT — TERMS & CONDITIONS\n\nEffective upon acceptance, Dr. Kasun Alwis ("Appointee") shall serve as a Full-Time Consultant within the General Surgery Unit at Colombo National Hospital ("Institution").\n\n1. WORKING HOURS\nThe Appointee shall adhere to assigned shift schedules totalling not less than 40 clinical hours per week, inclusive of ward rounds, outpatient clinics, and emergency on-call duties.\n\n2. COMPENSATION\nA monthly retainer of LKR 350,000 shall be disbursed on the 28th of each month. Performance-linked bonuses are awarded quarterly based on institutional KPIs.\n\n3. CONFIDENTIALITY\nAll patient records, diagnostic findings, and institutional data accessed during tenure are strictly confidential and governed by the Data Protection Act No. 9 of 2022.\n\n4. CODE OF CONDUCT\nThe Appointee agrees to uphold the standards set by the Sri Lanka Medical Council (SLMC) and the institutional ethics charter.\n\n5. TERMINATION\nEither party may terminate this agreement with 60 days written notice. Immediate termination applies in cases of proven malpractice or ethical violations.\n\n6. INTELLECTUAL PROPERTY\nAny clinical research, publications, or innovations developed within institutional facilities remain co-owned by the Institution and the Appointee.\n\nBy clicking 'Accept & Join Staff', the Appointee electronically acknowledges full understanding and agreement to all stated terms.`,
  },
  {
    id: 2,
    name: "Lanka Hospitals Corporation",
    location: "Narahenpita, Colombo 05",
    dateReceived: "31 May 2026",
    specialty: "Cardiac Intensive Care",
    type: "Part-Time Specialist",
    terms: `SPECIALIST ENGAGEMENT AGREEMENT\n\nLanka Hospitals Corporation ("LHC") hereby invites Dr. Kasun Alwis to join as a Part-Time Cardiac Specialist.\n\n1. SCOPE OF DUTIES\nThe Appointee will manage cardiology outpatient clinics (Mon, Wed, Fri), review cardiac ICU patients, and participate in multi-disciplinary team rounds.\n\n2. REMUNERATION\nSession-based billing at LKR 18,000 per clinic session. Emergency call-out rates apply at 1.5× the session rate.\n\n3. FACILITIES ACCESS\nFull access to the cardiac catheterization laboratory, echocardiography suite, and digital PACS imaging platform is granted upon onboarding.\n\n4. INSURANCE\nLHC provides professional indemnity coverage up to LKR 50 million per incident during all sessions conducted on institutional premises.\n\n5. REVIEW CYCLE\nPerformance and terms will be reviewed bi-annually with option for role expansion to full-time engagement.\n\nElectronic acceptance constitutes a binding agreement under Sri Lankan commercial law.`,
  },
  {
    id: 3,
    name: "Asiri Medical Hospital",
    location: "Kirula Road, Colombo 05",
    dateReceived: "28 May 2026",
    specialty: "Neurology Department",
    type: "Visiting Consultant",
    terms: `VISITING CONSULTANT AGREEMENT\n\nAsiri Medical Hospital ("AMH") extends this formal invitation to Dr. Kasun Alwis as a Visiting Neurology Consultant.\n\n1. FREQUENCY OF VISITS\nThe consultant shall conduct neurology clinics every Tuesday and Thursday, from 09:00–13:00 hrs.\n\n2. PATIENT REFERRALS\nAll patient referrals to outside facilities must be coordinated through AMH's case management desk to maintain continuity of care.\n\n3. DIGITAL RECORDS\nThe consultant must maintain digital records through AMH's certified HIS (Hospital Information System). Paper records will not be accepted.\n\n4. BRANDING COMPLIANCE\nThe consultant may list AMH affiliation on professional profiles, subject to prior written approval of any public-facing materials.\n\n5. DISPUTE RESOLUTION\nAny disputes arising shall be resolved via institutional arbitration before escalation to the Sri Lanka Medical Council.\n\nAcceptance of these terms activates your profile in AMH's official consultant directory within 48 hours.`,
  },
];

// ──────────────────────────────────────────────────────
// MOCK DATA: Hospital directory for doctor to browse & apply
// ──────────────────────────────────────────────────────
const HOSPITAL_DIRECTORY = [
  {
    id: 1,
    name: "Durdans Hospital",
    location: "Alfred Place, Colombo 03",
    district: "Colombo",
    rating: 4.8,
    beds: 350,
    specialty: "Multi-Specialty Tertiary",
    openRoles: 3,
    established: 1950,
  },
  {
    id: 2,
    name: "Nawaloka Hospital",
    location: "Deshamanya H.K. Dharmadasa Mw",
    district: "Colombo",
    rating: 4.6,
    beds: 500,
    specialty: "Cardiology & Oncology",
    openRoles: 5,
    established: 1985,
  },
  {
    id: 3,
    name: "Ninewells Hospital",
    location: "Narahenpita, Colombo 05",
    district: "Colombo",
    rating: 4.4,
    beds: 150,
    specialty: "Women's Health & Paediatrics",
    openRoles: 2,
    established: 1997,
  },
  {
    id: 4,
    name: "Kandy Teaching Hospital",
    location: "Kandy, Central Province",
    district: "Kandy",
    rating: 4.5,
    beds: 1200,
    specialty: "General & Trauma Surgery",
    openRoles: 7,
    established: 1878,
  },
  {
    id: 5,
    name: "Jaffna Teaching Hospital",
    location: "Jaffna, Northern Province",
    district: "Jaffna",
    rating: 4.3,
    beds: 900,
    specialty: "General Medicine",
    openRoles: 4,
    established: 1950,
  },
  {
    id: 6,
    name: "Hemas Hospital Wattala",
    location: "Wattala, Gampaha District",
    district: "Gampaha",
    rating: 4.7,
    beds: 200,
    specialty: "Emergency & Critical Care",
    openRoles: 2,
    established: 2003,
  },
];

// ──────────────────────────────
// SIDEBAR NAVIGATION ITEM LIST (Added Routes Mapping)
// ──────────────────────────────
const NAV_ITEMS = [
  { label: "Overview", icon: LayoutDashboard, path: "/doctor/overview" },
  { label: "Doctor Profile", icon: User, path: "/doctor/profile" },
  { label: "Hospital Affiliations", icon: Link, active: true, path: "/doctor/affiliations" },
  { label: "Patient Consultation & QR Scan", icon: QrCode, path: "/doctor/consultation" },
  { label: "Schedules & Bookings", icon: Calendar, path: "/doctor/schedules" },
  { label: "My Reviews", icon: Star, path: "/doctor/reviews" },
];

// ──────────────────────
// STAR RATING COMPONENT
// ──────────────────────
function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={13}
          className={
            s <= Math.floor(rating)
              ? "text-amber-400 fill-amber-400"
              : s - 0.5 <= rating
              ? "text-amber-400 fill-amber-200"
              : "text-slate-200 fill-slate-200"
          }
        />
      ))}
      <span className="text-xs font-semibold text-slate-500 ml-1">
        {rating}
      </span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// TERMS MODAL — Opens when doctor clicks "Review Terms & Confirm"
// ─────────────────────────────────────────────────────────
function TermsModal({ hospital, onClose, onAccept }) {
  const [agreed, setAgreed] = useState(false);
  const [accepting, setAccepting] = useState(false);

  function handleAccept() {
    if (!agreed) return;
    setAccepting(true);
    setTimeout(() => {
      onAccept(hospital.id);
      setAccepting(false);
    }, 1200);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden border border-slate-100">
        <div className="flex items-start justify-between px-7 pt-7 pb-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center"
              style={{ background: "rgba(0,82,204,0.08)" }}
            >
              <Shield size={20} style={{ color: "#0052CC" }} />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-800 leading-tight">
                Terms, Rules &amp; Conditions
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">{hospital.name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-7 py-5">
          <pre
            className="whitespace-pre-wrap text-sm text-slate-600 leading-relaxed font-sans"
            style={{ fontFamily: "inherit" }}
          >
            {hospital.terms}
          </pre>
        </div>

        <div className="px-7 pb-7 pt-5 border-t border-slate-100">
          <label className="flex items-start gap-3 cursor-pointer mb-5 group">
            <div className="relative mt-0.5">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="sr-only"
              />
              <div
                className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                  agreed
                    ? "border-transparent"
                    : "border-slate-300 bg-white group-hover:border-blue-400"
                }`}
                style={agreed ? { background: "#0052CC" } : {}}
              >
                {agreed && <CheckCircle2 size={12} className="text-white" />}
              </div>
            </div>
            <span className="text-sm text-slate-600 leading-relaxed">
              I have read and fully agree to all terms, rules, and conditions
              stated above. I understand this constitutes a legally binding
              agreement.
            </span>
          </label>

          <button
            onClick={handleAccept}
            disabled={!agreed || accepting}
            className="w-full h-12 rounded-2xl text-white font-semibold text-sm tracking-wide transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background: "#00A3C4",
              opacity: !agreed ? 0.4 : 1,
              boxShadow: agreed ? "0 4px 20px rgba(0,163,196,0.35)" : "none",
            }}
          >
            {accepting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Mapping to Active Portfolio…
              </>
            ) : (
              <>
                <BadgeCheck size={17} />
                Accept &amp; Join Staff
              </>
            )}
          </button>
          <p className="text-center text-xs text-slate-400 mt-3">
            On acceptance, this hospital will be auto-mapped to your Active
            Staff portfolio and visible on your doctor profile.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SUCCESS POPUP — Shown after doctor submits CV to a hospital
// ─────────────────────────────────────────────────────────────
function SuccessPopup({ hospital, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 text-center border border-slate-100">
        <div
          className="w-16 h-16 rounded-full mx-auto mb-5 flex items-center justify-center"
          style={{ background: "rgba(0,163,196,0.10)" }}
        >
          <CheckCircle2 size={34} style={{ color: "#00A3C4" }} />
        </div>
        <h2 className="text-lg font-semibold text-slate-800 mb-2">
          Application Submitted!
        </h2>
        <p className="text-sm text-slate-500 leading-relaxed mb-1">
          Your verified CV has been successfully attached and submitted to
        </p>
        <p className="text-sm font-semibold text-slate-700 mb-5">
          {hospital.name}
        </p>
        <div
          className="rounded-2xl px-4 py-3 mb-6 text-left"
          style={{ background: "rgba(0,82,204,0.04)" }}
        >
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
            <AlertCircle size={12} style={{ color: "#0052CC" }} />
            Submission details
          </div>
          <p className="text-xs text-slate-600">
            Your application has been delivered to <strong>{hospital.name}</strong>'s administrative recruitment
            inbox for review. You will be notified of any response via the
            MediVault notification centre.
          </p>
        </div>
        <button
          onClick={onClose}
          className="w-full h-11 rounded-2xl text-white font-semibold text-sm transition-all"
          style={{
            background: "#0052CC",
            boxShadow: "0 4px 16px rgba(0,82,204,0.25)",
          }}
        >
          Back to Directory
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────
// MAIN PAGE COMPONENT — EXPORT
// ─────────────────────────────
export default function MediVaultAffiliation() {
  const navigate = useNavigate(); // 👈 2. useNavigate මෙවලම සක්‍රීය කරන ලදී

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("invitations");
  const [openModalId, setOpenModalId] = useState(null);
  const [acceptedInvitations, setAcceptedInvitations] = useState([]);
  const [appliedHospitals, setAppliedHospitals] = useState([]);
  const [successHospital, setSuccessHospital] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const openInvitation = INVITATIONS.find((inv) => inv.id === openModalId);

  function handleAcceptInvitation(id) {
    setAcceptedInvitations((prev) => [...prev, id]);
    setOpenModalId(null);
  }

  function handleSendCV(hospital) {
    setAppliedHospitals((prev) => [...prev, hospital.id]);
    setSuccessHospital(hospital);
  }

  const filteredHospitals = HOSPITAL_DIRECTORY.filter((h) => {
    const q = searchQuery.toLowerCase();
    return (
      h.name.toLowerCase().includes(q) ||
      h.district.toLowerCase().includes(q) ||
      h.specialty.toLowerCase().includes(q) ||
      String(h.rating).includes(q)
    );
  });

  return (
    <div
      className="min-h-screen flex"
      style={{ background: "#F4F7FE", fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* GOOGLE FONTS INJECTION */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap');
        * { font-family: 'DM Sans', sans-serif; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 99px; }
        .tab-active { background: rgba(0,82,204,0.07); color: #0052CC; }
        .tab-inactive { color: #64748B; }
        .tab-inactive:hover { background: rgba(0,0,0,0.03); }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.35s ease both; }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.97); }
          to { opacity: 1; transform: scale(1); }
        }
        .scale-in { animation: scaleIn 0.25s ease both; }
      `}</style>

      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* LEFT SIDEBAR — FULL NAVIGATION */}
      <aside
        className={`
          fixed top-0 left-0 h-full z-50 flex flex-col
          bg-white border-r border-slate-100
          shadow-[0_8px_30px_rgb(0,0,0,0.04)]
          transition-all duration-300 ease-in-out
          ${mobileSidebarOpen ? "translate-x-0 w-72" : "-translate-x-full w-72"}
          md:translate-x-0 md:w-20
          lg:w-72
        `}
        style={{ borderRadius: "0 24px 24px 0" }}
      >
        {/* Brand Logo Linked */}
        <div 
          onClick={() => navigate('/')}
          className="px-5 pt-7 pb-6 flex items-center gap-3 cursor-pointer"
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: "#0052CC" }}
          >
            <Stethoscope size={18} className="text-white" />
          </div>
          <span className="font-semibold text-slate-800 text-lg tracking-tight hidden lg:block md:hidden block">
            MediVault
          </span>
        </div>

        {/* DOCTOR PROFILE SNIPPET */}
        <div className="px-4 mb-6 hidden lg:block">
          <div
            className="rounded-2xl p-3 flex items-center gap-3"
            style={{ background: "rgba(0,82,204,0.05)" }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-semibold text-sm flex-shrink-0"
              style={{ background: "#0052CC" }}
            >
              KA
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-semibold text-slate-800 truncate">
                  Dr. Kasun Alwis
                </span>
                <BadgeCheck size={14} style={{ color: "#00A3C4" }} className="flex-shrink-0" />
              </div>
              <span className="text-xs text-slate-400">SLMC Certified</span>
            </div>
          </div>
        </div>

        <div className="px-4 mb-6 hidden md:flex lg:hidden justify-center">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-semibold text-sm flex-shrink-0"
            style={{ background: "#0052CC" }}
          >
            KA
          </div>
        </div>

        {/* NAVIGATION MENU ITEMS LINKED */}
        <nav className="flex-1 px-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                onClick={() => { setMobileSidebarOpen(false); navigate(item.path); }} // 👈 මෙනු ක්ලික් කිරීම් සම්බන්ධ කළා
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                  transition-all duration-150 text-left
                  ${item.active
                      ? "text-white shadow-sm"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                  }
                `}
                style={item.active ? { background: "#0052CC" } : {}}
              >
                <Icon size={17} className="flex-shrink-0" />
                <span className="truncate hidden lg:block md:hidden block">
                  {item.label}
                </span>
                {item.active && (
                  <ChevronRight
                    size={14}
                    className="ml-auto opacity-70 hidden lg:block"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* LOGOUT BUTTON LINKED */}
        <div className="p-3 border-t border-slate-100 mt-4">
          <button 
            onClick={() => navigate('/')} // 👈 Home පිටුවට යයි
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all duration-150"
          >
            <LogOut size={17} className="flex-shrink-0" />
            <span className="hidden lg:block md:hidden block">Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 md:ml-20 lg:ml-72 min-h-screen">
        {/* TOP HEADER BAR — Mobile only */}
        <div
          className="sticky top-0 z-30 bg-white border-b border-slate-100 px-4 h-14 flex items-center justify-between md:hidden"
          style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
        >
          <div 
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: "#0052CC" }}
            >
              <Stethoscope size={14} className="text-white" />
            </div>
            <span className="font-semibold text-slate-800 text-base">
              MediVault
            </span>
          </div>
          <button
            onClick={() => setMobileSidebarOpen((p) => !p)}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-all"
          >
            {mobileSidebarOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* PAGE INNER PADDING WRAPPER */}
        <div className="px-4 py-6 md:px-6 lg:px-8 max-w-6xl mx-auto">

          {/* PAGE HEADER */}
          <div className="mb-7 fade-up">
            <div className="flex items-center gap-2 mb-1">
              <Hospital size={18} style={{ color: "#0052CC" }} />
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: "#0052CC" }}
              >
                Affiliations
              </span>
            </div>
            <h1 className="text-2xl font-semibold text-slate-800 leading-tight">
              Hospital Affiliation &amp; Job Center
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Manage your hospital connections, review offers, and apply to
              certified medical institutions.
            </p>
          </div>

          {/* STATS OVERVIEW CHIPS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-7 fade-up">
            {[
              {
                label: "Active Affiliations",
                value: acceptedInvitations.length,
                color: "#0052CC",
                bg: "rgba(0,82,204,0.07)",
              },
              {
                label: "Pending Invitations",
                value: INVITATIONS.filter((i) => !acceptedInvitations.includes(i.id)).length,
                color: "#F59E0B",
                bg: "rgba(245,158,11,0.08)",
              },
              {
                label: "Applications Sent",
                value: appliedHospitals.length,
                color: "#00A3C4",
                bg: "rgba(0,163,196,0.08)",
              },
              {
                label: "Available Roles",
                value: HOSPITAL_DIRECTORY.reduce((a, h) => a + h.openRoles, 0),
                color: "#10B981",
                bg: "rgba(16,185,129,0.08)",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl p-4 border border-slate-100 bg-white"
                style={{ boxShadow: "0 8px 30px rgb(0,0,0,0.04)" }}
              >
                <div
                  className="text-2xl font-semibold mb-1"
                  style={{ color: stat.color }}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-slate-400 font-medium leading-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* TAB SWITCHER */}
          <div
            className="bg-white rounded-2xl p-1.5 flex gap-1 mb-6 border border-slate-100 w-full max-w-md fade-up"
            style={{ boxShadow: "0 8px 30px rgb(0,0,0,0.04)" }}
          >
            {[
              { id: "invitations", label: "Received Invitations" },
              { id: "apply", label: "Apply to Hospitals" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 h-10 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-white text-slate-800 shadow-sm border border-slate-100"
                    : "text-slate-400 hover:text-slate-600"
                }`}
                style={
                  activeTab === tab.id
                    ? { background: "rgba(0,82,204,0.06)", color: "#0052CC" }
                    : {}
                }
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* SECTION A: RECEIVED INVITATIONS */}
          {activeTab === "invitations" && (
            <div className="space-y-4 fade-up">
              {INVITATIONS.map((inv, index) => {
                const isAccepted = acceptedInvitations.includes(inv.id);
                return (
                  <div
                    key={inv.id}
                    className="bg-white rounded-2xl border border-slate-100 overflow-hidden transition-all"
                    style={{
                      boxShadow: "0 8px 30px rgb(0,0,0,0.04)",
                      animationDelay: `${index * 60}ms`,
                    }}
                  >
                    <div className="p-5 md:p-6">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div
                            className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                            style={{
                              background: isAccepted
                                ? "rgba(16,185,129,0.08)"
                                : "rgba(0,82,204,0.07)",
                            }}
                          >
                            <Building2
                              size={22}
                              style={{
                                color: isAccepted ? "#10B981" : "#0052CC",
                              }}
                            />
                          </div>

                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="text-base font-semibold text-slate-800">
                                {inv.name}
                              </h3>
                              {isAccepted && (
                                <span
                                  className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                                  style={{
                                    background: "rgba(16,185,129,0.10)",
                                    color: "#059669",
                                  }}
                                >
                                  ✓ Active Staff
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 mt-1 text-slate-400 text-xs">
                              <MapPin size={11} />
                              <span>{inv.location}</span>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-2.5">
                              <span
                                className="text-xs font-medium px-2.5 py-1 rounded-lg"
                                style={{
                                  background: "rgba(0,82,204,0.06)",
                                  color: "#0052CC",
                                }}
                              >
                                {inv.specialty}
                              </span>
                              <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-50 text-slate-500">
                                {inv.type}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col items-start sm:items-end gap-3 sm:flex-shrink-0">
                          <div className="flex items-center gap-1.5 text-xs text-slate-400">
                            <Clock size={11} />
                            <span>Received {inv.dateReceived}</span>
                          </div>
                          {isAccepted ? (
                            <div className="flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                              <CheckCircle2 size={15} />
                              Joined Staff Successfully
                            </div>
                          ) : (
                            <button
                              onClick={() => setOpenModalId(inv.id)}
                              className="h-11 px-5 rounded-2xl text-sm font-semibold text-white transition-all whitespace-nowrap hover:opacity-90 active:scale-95"
                              style={{
                                background: "#00A3C4",
                                boxShadow: "0 4px 16px rgba(0,163,196,0.30)",
                              }}
                            >
                              Review Terms &amp; Confirm
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {acceptedInvitations.length === INVITATIONS.length && (
                <div className="text-center py-12">
                  <CheckCircle2
                    size={40}
                    className="mx-auto mb-3"
                    style={{ color: "#00A3C4" }}
                  />
                  <p className="text-slate-500 font-medium">
                    All invitations have been accepted!
                  </p>
                  <p className="text-slate-400 text-sm mt-1">
                    Switch to "Apply to Hospitals" to explore more opportunities.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* SECTION B: APPLY TO HOSPITALS */}
          {activeTab === "apply" && (
            <div className="fade-up">
              <div
                className="bg-white rounded-2xl border border-slate-100 mb-6"
                style={{ boxShadow: "0 8px_30px rgb(0,0,0,0.04)" }}
              >
                <div className="relative">
                  <Search
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by hospital name, district, or specialty…"
                    className="w-full h-12 pl-11 pr-4 rounded-2xl text-sm text-slate-700 placeholder-slate-300 bg-transparent outline-none border-0 focus:ring-2 ring-blue-100 transition-all"
                  />
                </div>
              </div>

              <p className="text-xs text-slate-400 font-medium mb-4 px-1">
                {filteredHospitals.length} certified institution{filteredHospitals.length !== 1 ? "s" : ""} found
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {filteredHospitals.map((h, index) => {
                  const hasApplied = appliedHospitals.includes(h.id);
                  return (
                    <div
                      key={h.id}
                      className="bg-white rounded-2xl border border-slate-100 p-5 flex flex-col transition-all hover:border-blue-100 scale-in"
                      style={{
                        boxShadow: "0 8px 30px rgb(0,0,0,0.04)",
                        animationDelay: `${index * 50}ms`,
                      }}
                    >
                      <div className="flex items-start gap-3 mb-4">
                        <div
                          className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
                          style={{
                            background: hasApplied
                              ? "rgba(0,163,196,0.08)"
                              : "rgba(0,82,204,0.07)",
                          }}
                        >
                          <Building2
                            size={20}
                            style={{
                              color: hasApplied ? "#00A3C4" : "#0052CC",
                            }}
                          />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-slate-800 leading-snug truncate">
                            {h.name}
                          </h3>
                          <div className="flex items-center gap-1 mt-0.5 text-slate-400 text-xs">
                            <MapPin size={10} />
                            <span className="truncate">{h.location}</span>
                          </div>
                        </div>
                      </div>

                      <StarRating rating={h.rating} />

                      <div className="flex flex-wrap gap-2 mt-3">
                        <span
                          className="text-xs font-medium px-2 py-0.5 rounded-lg"
                          style={{
                            background: "rgba(0,82,204,0.06)",
                            color: "#0052CC",
                          }}
                        >
                          {h.specialty}
                        </span>
                        <span className="text-xs font-medium px-2 py-0.5 rounded-lg bg-slate-50 text-slate-500">
                          {h.openRoles} open roles
                        </span>
                      </div>

                      <div className="flex items-center gap-4 mt-3 mb-4 text-xs text-slate-400">
                        <span>Est. {h.established}</span>
                        <span>·</span>
                        <span>{h.beds} beds</span>
                        <span>·</span>
                        <span>{h.district}</span>
                      </div>

                      {hasApplied ? (
                        <div
                          className="mt-auto h-11 rounded-2xl flex items-center justify-center gap-2 text-sm font-semibold"
                          style={{
                            background: "rgba(0,163,196,0.08)",
                            color: "#00A3C4",
                          }}
                        >
                          <CheckCircle2 size={15} />
                          CV Submitted
                        </div>
                      ) : (
                        <button
                          onClick={() => handleSendCV(h)}
                          className="mt-auto h-11 w-full rounded-2xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 active:scale-95"
                          style={{
                            background: "#00A3C4",
                            boxShadow: "0 4px 16px rgba(0,163,196,0.28)",
                          }}
                        >
                          <FileUp size={15} />
                          Send CV &amp; Request to Join
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {filteredHospitals.length === 0 && (
                <div className="text-center py-16">
                  <Search
                    size={36}
                    className="mx-auto mb-3 text-slate-200"
                  />
                  <p className="text-slate-400 font-medium">
                    No hospitals match your search
                  </p>
                  <p className="text-slate-400 text-sm mt-1">
                    Try a different name, district, or specialty.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* TERMS MODAL LAYER */}
      {openInvitation && (
        <TermsModal
          hospital={openInvitation}
          onClose={() => setOpenModalId(null)}
          onAccept={handleAcceptInvitation}
        />
      )}

      {/* SUCCESS POPUP LAYER */}
      {successHospital && (
        <SuccessPopup
          hospital={successHospital}
          onClose={() => setSuccessHospital(null)}
        />
      )}
    </div>
  );
}