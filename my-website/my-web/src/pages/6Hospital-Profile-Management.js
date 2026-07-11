import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom"; // 👈 1. React Router එකතු කරන ලදී
import {
  LayoutDashboard,
  Building2,
  UserSearch,
  CalendarClock,
  MessageSquare,
  ShieldCheck,
  Camera,
  MapPin,
  Navigation,
  Phone,
  Mail,
  Hash,
  User,
  Briefcase,
  AlertCircle,
  Users,
  Plus,
  X,
  Save,
  Pencil,
  CheckCircle2,
  Menu,
  ChevronRight,
  Stethoscope,
  Syringe,
  ScanLine,
  Pill,
  Baby,
  HeartPulse,
  BedDouble,
  FlaskConical,
  Radio,
  Cross,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// STATIC DATA: Pre-populated hospital profile used for read-only "view" mode
// and as default form values when entering edit mode.
// ─────────────────────────────────────────────────────────────────────────────
const DEFAULT_PROFILE = {
  hospitalName: "Colombo National Teaching Hospital",
  email: "admin@cnth.health.lk",
  licenseNumber: "MOH-LK-2008-00142",
  hotlines: "+94 11 269 1111, +94 11 269 3232",
  address: "Regent Street, Colombo 08",
  district: "Colombo",
  province: "Western Province",
  governingBody: "Ministry of Health – Sri Lanka",
  managingDirector: "Dr. Pradeep Senaratne, MBBS, MD (Administration)",
  emergencyContact: "+94 11 269 1234 (Admin), emergency@cnth.health.lk",
  nursingStaff: 620,
  clinicalAssistants: 310,
  supportCrew: 185,
  facilities: [
    "ICU",
    "Emergency24",
    "MRI_CT",
    "Pharmacy",
    "NICU",
  ],
  customFacilityTags: ["Robotic Surgery Suite", "Dialysis Center"],
};

// ─────────────────────────────────────────────────────────────────────────────
// FACILITIES MASTER LIST: Used to render the checkbox grid in Section 4.
// Each entry has a key (stored in state), a label (shown in UI), and an icon.
// ─────────────────────────────────────────────────────────────────────────────
const FACILITY_OPTIONS = [
  { key: "ICU",        label: "Intensive Care Unit (ICU)",    Icon: HeartPulse   },
  { key: "Emergency24",label: "24/7 Emergency & Trauma",      Icon: Cross        },
  { key: "MRI_CT",     label: "Advanced MRI / CT Scanning",   Icon: ScanLine     },
  { key: "Pharmacy",   label: "In-house Automated Pharmacy",  Icon: Pill         },
  { key: "NICU",       label: "Neo-natal Care (NICU)",        Icon: Baby         },
  { key: "BloodBank",  label: "Blood Bank & Transfusion",     Icon: FlaskConical },
  { key: "Oncology",   label: "Oncology & Chemotherapy",      Icon: Syringe      },
  { key: "Radiology",  label: "Interventional Radiology",     Icon: Radio        },
  { key: "Orthopedics",label: "Orthopedics & Joint Clinic",   Icon: Stethoscope  },
  { key: "WardBeds",   label: "Dedicated Ward Beds (500+)",   Icon: BedDouble    },
];

// ─────────────────────────────────────────────────────────────────────────────
// SIDEBAR NAV ITEMS: Rendered in the left sidebar. "profile" is the active page.
// 👈 2. මෙතන තමයි ඔයාගේ අලුත් පිටුවල ලින්ක්ස් (paths) ඇතුළත් කළේ
// ─────────────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: "overview",    label: "Overview",              Icon: LayoutDashboard,   path: '/hospital/overview' },
  { id: "profile",     label: "Hospital Profile",      Icon: Building2,         path: '/hospital/profile'  },
  { id: "doctors",     label: "Doctor Recruitment",    Icon: UserSearch,        path: '/hospital/staff'    },
  { id: "bookings",    label: "Bookings & Schedules",  Icon: CalendarClock,     path: '/hospital/bookings' },
  { id: "reviews",     label: "Reviews & Feedback",    Icon: MessageSquare,     path: '/hospital/reviews'  },
];

// ─────────────────────────────────────────────────────────────────────────────
// INPUT COMPONENT: Reusable styled form input with optional leading icon.
// Conditionally renders as a plain <p> (view mode) or <input> (edit mode).
// ─────────────────────────────────────────────────────────────────────────────
function Field({ label, value, onChange, icon: Icon, placeholder, type = "text", readOnly, required }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-slate-500 tracking-wide uppercase">
        {label}{required && <span className="text-red-400 ml-0.5">*</span>}
      </label>

      {readOnly ? (
        <div className="flex items-center gap-2 px-4 py-3 rounded-2xl border border-slate-100 bg-slate-50 min-h-[48px]">
          {Icon && <Icon size={15} className="text-slate-400 shrink-0" />}
          <span className="text-sm text-slate-700 font-medium leading-relaxed">{value || <span className="text-slate-300 italic">—</span>}</span>
        </div>
      ) : (
        <div className="relative flex items-center">
          {Icon && (
            <span className="absolute left-3.5 text-slate-400 pointer-events-none">
              <Icon size={15} />
            </span>
          )}
          <input
            type={type}
            value={value}
            onChange={e => onChange(e.target.value)}
            placeholder={placeholder || label}
            className={`
              w-full text-sm text-slate-700 bg-white border border-slate-200 rounded-2xl
              py-3 pr-4 min-h-[48px] transition-all duration-150 outline-none
              hover:border-slate-300
              focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/10
              placeholder:text-slate-300
              ${Icon ? "pl-10" : "pl-4"}
            `}
          />
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION CARD WRAPPER
// ─────────────────────────────────────────────────────────────────────────────
function SectionCard({ title, subtitle, children, className = "" }) {
  return (
    <div
      className={`
        bg-white rounded-3xl border border-slate-100
        shadow-[0_8px_30px_rgb(0,0,0,0.04)]
        overflow-hidden ${className}
      `}
    >
      <div className="px-6 pt-6 pb-0">
        <h2 className="text-base font-bold text-slate-800 tracking-tight">{title}</h2>
        {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// TOAST NOTIFICATION
// ─────────────────────────────────────────────────────────────────────────────
function Toast({ show }) {
  return (
    <div
      className={`
        fixed bottom-8 left-1/2 -translate-x-1/2 z-50
        flex items-center gap-3 px-5 py-3.5 rounded-2xl
        bg-[#00A3C4] text-white shadow-xl
        transition-all duration-500 ease-out
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}
      `}
    >
      <CheckCircle2 size={18} />
      <span className="text-sm font-semibold">Hospital profile saved successfully!</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAP MOCKUP
// ─────────────────────────────────────────────────────────────────────────────
function MapMockup({ isEditing }) {
  return (
    <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white">
      <div className="relative h-44 bg-slate-50 overflow-hidden">
        {[20, 40, 60, 80].map(pct => (
          <div key={pct} className="absolute w-full h-px bg-slate-200" style={{ top: `${pct}%` }} />
        ))}
        {[15, 35, 55, 75, 90].map(pct => (
          <div key={pct} className="absolute h-full w-px bg-slate-200" style={{ left: `${pct}%` }} />
        ))}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center gap-2">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-[#0052CC]/10 flex items-center justify-center ring-4 ring-[#0052CC]/20 animate-pulse">
                <MapPin size={18} className="text-[#0052CC]" />
              </div>
            </div>
            <span className="text-xs font-semibold text-slate-600 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">
              Colombo 08, Sri Lanka
            </span>
          </div>
        </div>
        <span className="absolute bottom-2 right-3 text-[9px] text-slate-300 font-medium">
          Map Integration Preview
        </span>
      </div>

      <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Navigation size={13} className="text-[#00A3C4]" />
          <span>GPS coordinates will be auto-resolved from address fields</span>
        </div>
        {isEditing && (
          <button className="flex items-center gap-1.5 text-xs font-semibold text-[#0052CC] bg-[#0052CC]/8 hover:bg-[#0052CC]/15 transition-colors px-3 py-1.5 rounded-xl border border-[#0052CC]/20">
            <Navigation size={12} />
            Set Location
          </button>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STAFF COUNTER FIELD
// ─────────────────────────────────────────────────────────────────────────────
function StaffCounter({ label, value, onChange, readOnly }) {
  return (
    <div className="flex flex-col gap-1.5 flex-1 min-w-[100px]">
      <label className="text-xs font-semibold text-slate-500 tracking-wide uppercase">{label}</label>
      {readOnly ? (
        <div className="flex items-center justify-center px-4 py-3 rounded-2xl border border-slate-100 bg-slate-50 min-h-[56px]">
          <span className="text-2xl font-bold text-[#0052CC]">{value}</span>
        </div>
      ) : (
        <input
          type="number"
          min={0}
          value={value}
          onChange={e => onChange(Number(e.target.value))}
          className="
            w-full text-2xl font-bold text-center text-[#0052CC]
            bg-white border border-slate-200 rounded-2xl
            py-3 min-h-[56px] transition-all outline-none
            hover:border-slate-300
            focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/10
          "
        />
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN COMPONENT: MediVaultProfilePage
// ─────────────────────────────────────────────────────────────────────────────
export default function MediVaultProfilePage() {
  const navigate = useNavigate(); // 👈 3. useNavigate සක්‍රීය කරන ලදී

  const [isEditing, setIsEditing]       = useState(false);
  const [showToast, setShowToast]       = useState(false);
  const [mobileMenuOpen, setMobileMenu] = useState(false);
  const [profile, setProfile]           = useState({ ...DEFAULT_PROFILE, customFacilityTags: [...DEFAULT_PROFILE.customFacilityTags] });
  const [draft, setDraft]               = useState(null);
  const [customTagInput, setCustomTagInput] = useState("");
  const toastTimer = useRef(null);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const updateField = (key) => (val) => setProfile(prev => ({ ...prev, [key]: val }));

  const toggleFacility = (key) => {
    setProfile(prev => {
      const has = prev.facilities.includes(key);
      return {
        ...prev,
        facilities: has
          ? prev.facilities.filter(k => k !== key)
          : [...prev.facilities, key],
      };
    });
  };

  const addCustomTag = () => {
    const trimmed = customTagInput.trim();
    if (!trimmed || profile.customFacilityTags.includes(trimmed)) return;
    setProfile(prev => ({ ...prev, customFacilityTags: [...prev.customFacilityTags, trimmed] }));
    setCustomTagInput("");
  };

  const removeCustomTag = (idx) => {
    setProfile(prev => ({ ...prev, customFacilityTags: prev.customFacilityTags.filter((_, i) => i !== idx) }));
  };

  const handleEditToggle = () => {
    setDraft({ ...profile, facilities: [...profile.facilities], customFacilityTags: [...profile.customFacilityTags] });
    setIsEditing(true);
    setMobileMenu(false);
  };

  const handleCancel = () => {
    if (draft) setProfile(draft);
    setIsEditing(false);
    setDraft(null);
  };

  const handleSave = () => {
    setIsEditing(false);
    setDraft(null);
    setShowToast(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setShowToast(false), 3200);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">

      {/* ── MOBILE HAMBURGER HEADER ───────── */}
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-white border-b border-slate-100 shadow-sm">
        <div 
          className="flex items-center gap-3 cursor-pointer" 
          onClick={() => navigate('/')} // 👈 ලෝගෝ එක Home එකට ලින්ක් කළා
        >
          <div className="w-8 h-8 rounded-xl bg-[#0052CC] flex items-center justify-center">
            <Cross size={16} className="text-white" />
          </div>
          <span className="text-sm font-bold text-slate-800">MediVault</span>
        </div>
        <button
          onClick={() => setMobileMenu(v => !v)}
          className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
          aria-label="Open navigation menu"
        >
          <Menu size={18} />
        </button>
      </header>

      {/* ── MOBILE OVERLAY MENU ───────── */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm"
          onClick={() => setMobileMenu(false)}
        >
          <div
            className="absolute top-0 left-0 right-0 bg-white rounded-b-3xl shadow-2xl p-5"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div 
                className="flex items-center gap-2 cursor-pointer" 
                onClick={() => { navigate('/'); setMobileMenu(false); }} // 👈 ලෝගෝ එක Home එකට ලින්ක් කළා
              >
                <div className="w-8 h-8 rounded-xl bg-[#0052CC] flex items-center justify-center">
                  <Cross size={15} className="text-white" />
                </div>
                <span className="font-bold text-slate-800">MediVault</span>
              </div>
              <button onClick={() => setMobileMenu(false)} className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700">
                <X size={18} />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              {NAV_ITEMS.map(({ id, label, Icon, path }) => (
                <button
                  key={id}
                  onClick={() => { navigate(path); setMobileMenu(false); }} // 👈 මොබයිල් මෙනු බටන්ස් ලින්ක් කළා
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium text-left
                    transition-colors duration-150 min-h-[48px]
                    ${id === "profile"
                      ? "bg-[#0052CC] text-white"
                      : "text-slate-600 hover:bg-slate-100"
                    }
                  `}
                >
                  <Icon size={18} />
                  {label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* ── TWO-COLUMN DESKTOP LAYOUT ───────── */}
      <div className="flex h-full lg:min-h-screen">

        {/* ── LEFT SIDEBAR NAVIGATION ───────── */}
        <aside
          className={`
            hidden lg:flex flex-col
            lg:w-72 xl:w-72
            bg-white border-r border-slate-100
            shadow-[0_8px_30px_rgb(0,0,0,0.04)]
            sticky top-0 h-screen overflow-y-auto
            rounded-r-3xl
            transition-all duration-300
          `}
        >
          <div 
            className="px-6 pt-7 pb-5 border-b border-slate-100 cursor-pointer" 
            onClick={() => navigate('/')} // 👈 ඩෙස්ක්ටොප් ලෝගෝ එක Home එකට ලින්ක් කළා
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#0052CC] flex items-center justify-center shadow-md">
                <Cross size={20} className="text-white" />
              </div>
              <div>
                <p className="text-base font-extrabold text-slate-900 tracking-tight">MediVault</p>
                <p className="text-[10px] text-slate-400 font-medium tracking-widest uppercase">Admin Portal</p>
              </div>
            </div>
          </div>

          <div className="px-5 py-4 mx-4 mt-4 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0052CC] to-[#00A3C4] flex items-center justify-center text-white text-xs font-bold shrink-0 shadow">
                CN
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-bold text-slate-800 truncate leading-tight">
                  Colombo National
                </p>
                <div className="flex items-center gap-1 mt-0.5">
                  <ShieldCheck size={11} className="text-emerald-500 shrink-0" />
                  <span className="text-[10px] text-emerald-600 font-semibold">Verified Institution</span>
                </div>
              </div>
            </div>
          </div>

          <nav className="flex-1 px-4 mt-5 flex flex-col gap-1">
            {NAV_ITEMS.map(({ id, label, Icon, path }) => (
              <button
                key={id}
                onClick={() => navigate(path)} // 👈 ඩෙස්ක්ටොප් මෙනු බටන්ස් අදාළ පිටුවලට ලින්ක් කළා
                className={`
                  group flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-medium
                  transition-all duration-150 text-left w-full
                  ${id === "profile"
                    ? "bg-[#0052CC] text-white shadow-[0_4px_14px_rgba(0,82,204,0.25)]"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                  }
                `}
              >
                <Icon size={17} className={id === "profile" ? "text-white" : "text-slate-400 group-hover:text-slate-600"} />
                <span className="leading-none">{label}</span>
                {id === "profile" && <ChevronRight size={14} className="ml-auto text-white/60" />}
              </button>
            ))}
          </nav>

          <div className="px-4 pb-6 mt-auto">
            <div className="px-4 py-3.5 rounded-2xl bg-[#EEF4FF] border border-[#C5D9FA]">
              <p className="text-xs font-semibold text-[#0052CC]">Need support?</p>
              <p className="text-[10px] text-[#4A7FCC] mt-0.5 leading-relaxed">Contact MediVault help desk for profile verification issues.</p>
            </div>
          </div>
        </aside>

        {/* ── RIGHT MAIN CONTENT CANVAS ───────── */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 pb-40">

            <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Hospital Profile Management
                </h1>
                <p className="text-xs text-slate-400 mt-0.5">
                  {isEditing ? "You're in edit mode — update fields below and save." : "Viewing published profile. Click Edit to make changes."}
                </p>
              </div>
              {!isEditing && (
                <button
                  onClick={handleEditToggle}
                  className="
                    flex items-center gap-2 px-5 py-2.5 rounded-2xl
                    bg-[#0052CC] text-white text-sm font-semibold
                    hover:bg-[#003FA3] transition-colors duration-150
                    shadow-[0_4px_14px_rgba(0,82,204,0.25)]
                    min-h-[44px]
                  "
                >
                  <Pencil size={14} />
                  Edit Profile
                </button>
              )}
            </div>

            {/* SECTION 1: CORE INSTITUTIONAL DETAILS */}
            <SectionCard
              title="Core Institutional Details"
              subtitle="Official registration info and primary contact pathways"
              className="mb-5"
            >
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <div className="shrink-0 flex flex-col items-center gap-2">
                  <div
                    className={`
                      relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl
                      border-2 border-dashed
                      ${isEditing ? "border-[#0052CC]/40 bg-[#EEF4FF] cursor-pointer hover:border-[#0052CC] transition-colors" : "border-slate-200 bg-slate-50"}
                      flex items-center justify-center overflow-hidden
                    `}
                  >
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0052CC] to-[#00A3C4] rounded-2xl">
                      <span className="text-3xl font-extrabold text-white/90">CN</span>
                    </div>
                    {isEditing && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-2xl opacity-0 hover:opacity-100 transition-opacity">
                        <Camera size={22} className="text-white" />
                      </div>
                    )}
                  </div>
                  {isEditing && (
                    <span className="text-[10px] text-slate-400 text-center leading-tight">
                      Click to upload<br />logo
                    </span>
                  )}
                </div>

                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                  <div className="sm:col-span-2">
                    <Field
                      label="Hospital Official Registered Name"
                      value={profile.hospitalName}
                      onChange={updateField("hospitalName")}
                      icon={Building2}
                      placeholder="Full registered hospital name"
                      readOnly={!isEditing}
                      required
                    />
                  </div>
                  <Field
                    label="Corporate Email Address"
                    value={profile.email}
                    onChange={updateField("email")}
                    icon={Mail}
                    type="email"
                    placeholder="admin@hospital.lk"
                    readOnly={!isEditing}
                    required
                  />
                  <Field
                    label="Registration / License Number"
                    value={profile.licenseNumber}
                    onChange={updateField("licenseNumber")}
                    icon={Hash}
                    placeholder="MOH-LK-XXXX-XXXXX"
                    readOnly={!isEditing}
                    required
                  />
                  <div className="sm:col-span-2">
                    <Field
                      label="Primary Hotlines / Contact Numbers"
                      value={profile.hotlines}
                      onChange={updateField("hotlines")}
                      icon={Phone}
                      placeholder="+94 11 XXX XXXX, +94 11 XXX XXXX"
                      readOnly={!isEditing}
                    />
                  </div>
                </div>
              </div>
            </SectionCard>

            {/* SECTIONS 2 + 3: SPLIT ROW */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
              <SectionCard
                title="Physical Location"
                subtitle="Street address, district, province, and GPS mapping"
              >
                <div className="flex flex-col gap-4">
                  <Field
                    label="Street Address"
                    value={profile.address}
                    onChange={updateField("address")}
                    icon={MapPin}
                    placeholder="No. 00, Street Name"
                    readOnly={!isEditing}
                    required
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Field
                      label="District"
                      value={profile.district}
                      onChange={updateField("district")}
                      placeholder="Colombo"
                      readOnly={!isEditing}
                      required
                    />
                    <Field
                      label="Province"
                      value={profile.province}
                      onChange={updateField("province")}
                      placeholder="Western"
                      readOnly={!isEditing}
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 tracking-wide uppercase mb-2">
                      Map Preview
                    </p>
                    <MapMockup isEditing={isEditing} />
                  </div>
                </div>
              </SectionCard>

              <SectionCard
                title="Ownership & Management"
                subtitle="Governing body, MD credentials, and emergency admin pathways"
              >
                <div className="flex flex-col gap-4">
                  <Field
                    label="Governing Body / Owner Name"
                    value={profile.governingBody}
                    onChange={updateField("governingBody")}
                    icon={Briefcase}
                    placeholder="Ministry of Health / Trust / Private Owner"
                    readOnly={!isEditing}
                    required
                  />
                  <Field
                    label="Managing Director's Credentials"
                    value={profile.managingDirector}
                    onChange={updateField("managingDirector")}
                    icon={User}
                    placeholder="Dr. Full Name, Qualifications"
                    readOnly={!isEditing}
                  />
                  <Field
                    label="Emergency Administrative Contact"
                    value={profile.emergencyContact}
                    onChange={updateField("emergencyContact")}
                    icon={AlertCircle}
                    placeholder="+94 11 XXX XXXX, emergency@hospital.lk"
                    readOnly={!isEditing}
                  />

                  {!isEditing && (
                    <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#EEF4FF] border border-[#C5D9FA] mt-2">
                      <ShieldCheck size={16} className="text-[#0052CC] shrink-0 mt-0.5" />
                      <p className="text-xs text-[#3A6FCC] leading-relaxed">
                        Ownership and management data is verified during institution onboarding and requires document re-submission to update.
                      </p>
                    </div>
                  )}
                  <div className="flex-1" />
                </div>
              </SectionCard>
            </div>

            {/* SECTION 4: STAFF & INFRASTRUCTURE */}
            <SectionCard
              title="Staff Overview & Special Facilities"
              subtitle="Current staffing counts and specialized services offered"
              className="mb-5"
            >
              <div className="mb-6">
                <p className="text-xs font-semibold text-slate-500 tracking-wide uppercase mb-3 flex items-center gap-1.5">
                  <Users size={13} className="text-slate-400" />
                  Staff Headcount Overview
                </p>
                <div className="flex flex-wrap gap-3">
                  <StaffCounter
                    label="Nursing Staff"
                    value={profile.nursingStaff}
                    onChange={updateField("nursingStaff")}
                    readOnly={!isEditing}
                  />
                  <StaffCounter
                    label="Clinical Assistants"
                    value={profile.clinicalAssistants}
                    onChange={updateField("clinicalAssistants")}
                    readOnly={!isEditing}
                  />
                  <StaffCounter
                    label="Support Crew"
                    value={profile.supportCrew}
                    onChange={updateField("supportCrew")}
                    readOnly={!isEditing}
                  />
                </div>
              </div>

              <div className="border-t border-slate-100 mb-5" />

              <div className="mb-5">
                <p className="text-xs font-semibold text-slate-500 tracking-wide uppercase mb-3 flex items-center gap-1.5">
                  <Stethoscope size={13} className="text-slate-400" />
                  Special Medical Facilities
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5">
                  {FACILITY_OPTIONS.map(({ key, label, Icon: FIcon }) => {
                    const isActive = profile.facilities.includes(key);
                    return (
                      <button
                        key={key}
                        type="button"
                        disabled={!isEditing}
                        onClick={() => isEditing && toggleFacility(key)}
                        className={`
                          relative flex flex-col items-center gap-2 px-3 py-3.5 rounded-2xl
                          border transition-all duration-150 text-center
                          min-h-[80px] group
                          ${isActive
                            ? "border-[#0052CC]/30 bg-[#EEF4FF] text-[#0052CC]"
                            : "border-slate-200 bg-white text-slate-400"
                          }
                          ${isEditing && !isActive ? "hover:border-slate-300 hover:text-slate-600 cursor-pointer" : ""}
                          ${!isEditing ? "cursor-default" : "cursor-pointer"}
                        `}
                      >
                        {isActive && (
                          <span className="absolute top-2 right-2">
                            <CheckCircle2 size={13} className="text-[#0052CC]" />
                          </span>
                        )}
                        <FIcon size={20} className={isActive ? "text-[#0052CC]" : "text-slate-300"} />
                        <span className={`text-[11px] font-semibold leading-tight ${isActive ? "text-[#0052CC]" : "text-slate-400"}`}>
                          {label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500 tracking-wide uppercase mb-2.5 flex items-center gap-1.5">
                  <Plus size={13} className="text-slate-400" />
                  Custom Facility Tags
                </p>

                <div className="flex flex-wrap gap-2 mb-3">
                  {profile.customFacilityTags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl text-xs font-semibold bg-[#EAF8FB] text-[#00829C] border border-[#B0E8F4]"
                    >
                      {tag}
                      {isEditing && (
                        <button
                          onClick={() => removeCustomTag(idx)}
                          className="ml-0.5 text-[#00829C] hover:text-red-500 transition-colors"
                          aria-label={`Remove ${tag}`}
                        >
                          <X size={11} />
                        </button>
                      )}
                    </span>
                  ))}
                  {profile.customFacilityTags.length === 0 && !isEditing && (
                    <span className="text-xs text-slate-300 italic">No custom tags added.</span>
                  )}
                </div>

                {isEditing && (
                  <div className="flex gap-2 items-center">
                    <input
                      type="text"
                      value={customTagInput}
                      onChange={e => setCustomTagInput(e.target.value)}
                      onKeyDown={e => e.key === "Enter" && addCustomTag()}
                      placeholder="Type a facility name and press Enter or Add"
                      className="
                        flex-1 text-sm text-slate-700 bg-white border border-slate-200 rounded-2xl
                        px-4 py-3 min-h-[48px] outline-none transition-all
                        hover:border-slate-300
                        focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/10
                        placeholder:text-slate-300
                      "
                    />
                    <button
                      onClick={addCustomTag}
                      disabled={!customTagInput.trim()}
                      className="
                        flex items-center gap-1.5 px-4 py-3 rounded-2xl min-h-[48px]
                        bg-[#00A3C4] text-white text-sm font-semibold
                        hover:bg-[#00829C] disabled:opacity-40 disabled:cursor-not-allowed
                        transition-colors shrink-0
                      "
                    >
                      <Plus size={15} />
                      Add
                    </button>
                  </div>
                )}
              </div>
            </SectionCard>

          </div>
        </main>
      </div>

      {/* ── GLOBAL FLOATING FOOTER BAR ───────── */}
      <div
        className={`
          fixed bottom-0 left-0 right-0 z-20
          transition-all duration-300 ease-out
          ${isEditing ? "translate-y-0 opacity-100" : "translate-y-full opacity-0 pointer-events-none"}
        `}
      >
        <div className="
          bg-white/90 backdrop-blur-xl border-t border-slate-200
          shadow-[0_-8px_30px_rgb(0,0,0,0.06)]
          px-4 sm:px-8 py-4
        ">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-4 flex-wrap">
            <p className="text-xs text-slate-400 hidden sm:block">
              Changes are saved to your institution's public profile immediately upon update.
            </p>

            <div className="flex items-center gap-3 ml-auto">
              <button
                onClick={handleCancel}
                className="
                  flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold
                  border border-slate-300 text-slate-600
                  hover:bg-slate-50 hover:border-slate-400
                  transition-colors duration-150
                  min-h-[48px]
                "
              >
                <X size={14} />
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="
                  flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-semibold
                  bg-[#00A3C4] text-white
                  hover:bg-[#00829C]
                  transition-all duration-150
                  shadow-[0_4px_14px_rgba(0,163,196,0.35)]
                  min-h-[48px]
                "
              >
                <Save size={14} />
                Save & Update Profile
              </button>
            </div>
          </div>
        </div>
      </div>

      <Toast show={showToast} />
    </div>
  );
}