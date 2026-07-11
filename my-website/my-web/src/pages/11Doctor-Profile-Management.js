import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom"; // 👈 1. React Router එකතු කරන ලදී (UI වෙනස් නොවේ)
import {
  LayoutDashboard, User, Link2, QrCode, Calendar, Star, LogOut,
  Camera, UploadCloud, Trash2, CheckCircle, Shield, BadgeCheck,
  Building2, Menu, X, ChevronRight, AlertCircle
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// MEDIVAULT DESIGN TOKENS
// Primary Blue: #0052CC | Accent Teal: #00A3C4 | BG: #F4F7FE | Card: #FFFFFF
// ─────────────────────────────────────────────────────────────────────────────

// ─── SIDEBAR NAV ITEMS ───────────────────────────────────────────────────────
// Added route paths to connect pages via React Router seamlessly
const NAV_ITEMS = [
  { label: "Overview",                   icon: LayoutDashboard, active: false, path: "/doctor/overview" },
  { label: "Doctor Profile",             icon: User,            active: true,  path: "/doctor/profile" },
  { label: "Hospital Affiliations",      icon: Link2,           active: false, path: "/doctor/affiliations" },
  { label: "Patient Consultation & QR",  icon: QrCode,          active: false, path: "/doctor/consultation" },
  { label: "Schedules & Bookings",       icon: Calendar,        active: false, path: "/doctor/schedules" },
  { label: "My Reviews",                 icon: Star,            active: false, path: "/doctor/reviews" },
];

// ─── HOSPITAL AFFILIATIONS DATA ───────────────────────────────────────────────
const AFFILIATIONS = [
  {
    id: 1,
    name: "City Central Hospital",
    location: "Colombo 07, Western Province",
    dept: "Cardiology Department",
    linkMethod: "Linked via Email Invitation",
    linkColor: "#0052CC",
    linkBg: "#EEF4FF",
    since: "Jan 2023",
  },
  {
    id: 2,
    name: "General Healthcare Clinic",
    location: "Kandy, Central Province",
    dept: "Internal Medicine Unit",
    linkMethod: "Linked via CV Approval",
    linkColor: "#00829C",
    linkBg: "#E6F8FC",
    since: "Mar 2024",
  },
  {
    id: 3,
    name: "National Teaching Hospital",
    location: "Colombo 10, Western Province",
    dept: "Cardiothoracic Surgery",
    linkMethod: "Linked via Email Invitation",
    linkColor: "#0052CC",
    linkBg: "#EEF4FF",
    since: "Sep 2024",
  },
];

// ─── HELPER: INPUT FIELD ─────────────────────────────────────────────────────
function Field({ label, value, onChange, placeholder, disabled, secure, type = "text" }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`
            w-full rounded-2xl border px-4 h-12 text-sm text-slate-800
            placeholder:text-slate-400 transition-all outline-none
            ${disabled
              ? "bg-slate-50 border-slate-100 text-slate-500 cursor-default"
              : "bg-white border-slate-200 focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/10"
            }
          `}
        />
        {secure && !disabled && (
          <Shield size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#0052CC] opacity-60" />
        )}
      </div>
    </div>
  );
}

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
export default function MediVaultProfile() {
  const navigate = useNavigate(); // 👈 2. useNavigate මෙවලම සක්‍රීය කරන ලදී

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [uniType, setUniType] = useState("local"); 
  const [photo, setPhoto] = useState(null);
  const photoInputRef = useRef();
  const [cvFile, setCvFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const cvInputRef = useRef();

  const [form, setForm] = useState({
    fullName:        "Dr. Kasun Alwis",
    nic:             "199045601234",
    slmcReg:         "SLMC-2019-KA-0842",
    specialization:  "Interventional Cardiology",
    subSpecialty:    "Cardiac Electrophysiology",
    university:      "University of Colombo – Faculty of Medicine",
    graduationYear:  "2018",
  });

  const [savedForm, setSavedForm] = useState({ ...form });

  const handleField = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleEdit = () => {
    setSavedForm({ ...form });
    setEditMode(true);
  };

  const handleCancel = () => {
    setForm({ ...savedForm });
    setEditMode(false);
  };

  const handleSave = () => {
    setSavedForm({ ...form });
    setEditMode(false);
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setPhoto(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleCvSelect = (e) => {
    const file = e.target.files[0];
    if (file) setCvFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) setCvFile(file);
  };

  // ─────────────────────────────────────────────────────────────────────────
  // SIDEBAR COMPONENT (shared across mobile overlay and desktop column)
  // ─────────────────────────────────────────────────────────────────────────
  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">

      {/* Brand Logo Linked */}
      <div 
        onClick={() => navigate('/')}
        className="flex items-center gap-2.5 mb-8 cursor-pointer"
      >
        <div className="w-9 h-9 bg-[#0052CC] rounded-xl flex items-center justify-center">
          <Shield size={18} className="text-white" />
        </div>
        <span className="text-[#0A1628] font-semibold text-lg tracking-tight">MediVault</span>
      </div>

      {/* Doctor Profile Snippet */}
      <div className="flex items-center gap-3 mb-8 p-3 bg-slate-50 rounded-2xl">
        <div className="w-10 h-10 rounded-full overflow-hidden bg-[#EEF4FF] flex items-center justify-center flex-shrink-0">
          {photo
            ? <img src={photo} alt="Doctor" className="w-full h-full object-cover" />
            : <User size={18} className="text-[#0052CC]" />
          }
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-800 truncate">{form.fullName}</p>
          <div className="flex items-center gap-1 mt-0.5">
            <BadgeCheck size={12} className="text-[#00A3C4] flex-shrink-0" />
            <span className="text-[11px] text-[#00829C] font-medium">Verified Practitioner</span>
          </div>
        </div>
      </div>

      {/* Navigation Menu Linked */}
      <nav className="flex-1 flex flex-col gap-1">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.label}
            className={`
              flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
              transition-all text-left w-full group
              ${item.active
                ? "bg-[#0052CC] text-white shadow-sm"
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
              }
            `}
            onClick={() => { setSidebarOpen(false); navigate(item.path); }} // 👈 මෙනු ලින්ක් සක්‍රීය කළා
          >
            <item.icon size={17} className={item.active ? "text-white" : "text-slate-400 group-hover:text-slate-600"} />
            <span className="hidden lg:block xl:block truncate">{item.label}</span>
            <span className="block lg:hidden">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Logout Button Linked */}
      <button 
        onClick={() => navigate('/')} // 👈 Logout වූ පසු Home පිටුවට යයි
        className="mt-4 flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all w-full"
      >
        <LogOut size={17} />
        <span className="hidden lg:block">Logout</span>
        <span className="block lg:hidden">Logout</span>
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F7FE] font-sans">

      {/* MOBILE TOP BAR LINKED */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-slate-100 sticky top-0 z-30">
        <div 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="w-8 h-8 bg-[#0052CC] rounded-xl flex items-center justify-center">
            <Shield size={16} className="text-white" />
          </div>
          <span className="text-[#0A1628] font-semibold">MediVault</span>
        </div>
        <button
          onClick={() => setSidebarOpen(true)}
          className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-slate-100 transition-colors"
          aria-label="Open navigation menu"
        >
          <Menu size={20} className="text-slate-600" />
        </button>
      </div>

      {/* MOBILE SIDEBAR OVERLAY */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
          <div className="relative z-10 w-72 h-full p-4 flex flex-col">
            <button
              onClick={() => setSidebarOpen(false)}
              className="self-end mb-2 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm"
              aria-label="Close menu"
            >
              <X size={16} className="text-slate-600" />
            </button>
            <div className="flex-1">
              <SidebarContent />
            </div>
          </div>
        </div>
      )}

      {/* DASHBOARD GRID LAYOUT */}
      <div className="flex h-screen overflow-hidden lg:p-4 gap-4 max-lg:h-auto max-lg:flex-col">

        {/* LEFT COLUMN — Sidebar Navigation */}
        <div className="hidden md:flex flex-col md:w-20 lg:w-72 flex-shrink-0 h-full">
          <SidebarContent />
        </div>

        {/* RIGHT COLUMN — Main Content Canvas */}
        <div className="flex-1 overflow-y-auto lg:h-full">
          <div className="p-4 md:p-5 lg:p-6 max-w-5xl mx-auto pb-16">

            {/* PAGE HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-xl lg:text-2xl font-bold text-[#0A1628] tracking-tight">
                  Doctor Profile Management
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                  Manage your credentials, CV, and hospital affiliations.
                </p>
              </div>
              {!editMode ? (
                <button
                  onClick={handleEdit}
                  className="flex items-center gap-2 px-5 h-11 rounded-xl border border-[#0052CC] text-[#0052CC] text-sm font-semibold hover:bg-[#EEF4FF] transition-all flex-shrink-0"
                >
                  <User size={15} />
                  Edit Profile
                </button>
              ) : (
                <div className="flex items-center gap-2 text-sm text-[#00829C] font-medium">
                  <CheckCircle size={16} />
                  Editing mode active
                </div>
              )}
            </div>

            {/* SECTION 1: CORE PERSONAL & GOVERNMENT CREDENTIALS */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 mb-5">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-7 h-7 bg-[#EEF4FF] rounded-lg flex items-center justify-center">
                  <User size={14} className="text-[#0052CC]" />
                </div>
                <h2 className="text-base font-bold text-slate-800">Personal & Government Credentials</h2>
              </div>

              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex flex-col items-center gap-3 flex-shrink-0">
                  <div
                    onClick={() => editMode && photoInputRef.current.click()}
                    className={`
                      w-28 h-28 rounded-2xl flex items-center justify-center overflow-hidden
                      border-2 border-dashed transition-all
                      ${editMode ? "border-[#0052CC] cursor-pointer hover:bg-[#F0F5FF]" : "border-slate-200"}
                    `}
                  >
                    {photo
                      ? <img src={photo} alt="Profile" className="w-full h-full object-cover" />
                      : <div className="flex flex-col items-center gap-2 text-slate-400">
                          <Camera size={22} />
                          <span className="text-[11px] font-medium text-center leading-tight px-2">
                            {editMode ? "Upload Photo" : "No Photo"}
                          </span>
                        </div>
                    }
                  </div>
                  {editMode && (
                    <p className="text-[11px] text-slate-400 text-center">JPG, PNG • Max 2MB</p>
                  )}
                  <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhoto}
                  />
                </div>

                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="sm:col-span-2 lg:col-span-1">
                    <Field
                      label="Full Name"
                      value={form.fullName}
                      onChange={handleField("fullName")}
                      placeholder="Dr. Kasun Alwis"
                      disabled={!editMode}
                    />
                  </div>

                  <Field
                    label="NIC Number"
                    value={form.nic}
                    onChange={handleField("nic")}
                    placeholder="e.g. 199045601234"
                    disabled={!editMode}
                  />

                  <Field
                    label="SLMC Registration No."
                    value={form.slmcReg}
                    onChange={handleField("slmcReg")}
                    placeholder="SLMC-XXXX-XX-XXXX"
                    disabled={!editMode}
                    secure={true}
                  />
                </div>
              </div>
            </div>

            {/* SECTIONS 2 & 3 — Middle Row: Academic Details + CV Upload */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              {/* SECTION 2: ACADEMIC & SPECIALIZATION DETAILS */}
              <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-7 h-7 bg-[#E6F8FC] rounded-lg flex items-center justify-center">
                    <BadgeCheck size={14} className="text-[#00829C]" />
                  </div>
                  <h2 className="text-base font-bold text-slate-800">Academic & Specialization</h2>
                </div>

                <div className="flex flex-col gap-4">
                  <Field
                    label="Medical Specialization"
                    value={form.specialization}
                    onChange={handleField("specialization")}
                    placeholder="e.g. Interventional Cardiology"
                    disabled={!editMode}
                  />

                  <Field
                    label="Sub-Specialty / Focus Area"
                    value={form.subSpecialty}
                    onChange={handleField("subSpecialty")}
                    placeholder="e.g. Cardiac Electrophysiology"
                    disabled={!editMode}
                  />

                  <Field
                    label="Graduation Year"
                    value={form.graduationYear}
                    onChange={handleField("graduationYear")}
                    placeholder="e.g. 2018"
                    disabled={!editMode}
                    type="number"
                  />

                  <Field
                    label="Graduated University"
                    value={form.university}
                    onChange={handleField("university")}
                    placeholder="University of Colombo – Faculty of Medicine"
                    disabled={!editMode}
                  />

                  <div className="flex rounded-2xl bg-slate-100 p-1 gap-1">
                    {[
                      { val: "local",   label: "🇱🇰 Sri Lankan University" },
                      { val: "foreign", label: "🌐 Foreign University"    },
                    ].map(({ val, label }) => (
                      <button
                        key={val}
                        disabled={!editMode}
                        onClick={() => setUniType(val)}
                        className={`
                          flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all h-10
                          ${uniType === val
                            ? "bg-[#00A3C4] text-white shadow-sm"
                            : "text-slate-500 hover:text-slate-700"
                          }
                          ${!editMode ? "cursor-default" : "cursor-pointer"}
                        `}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* SECTION 3: PROFESSIONAL CV / RESUME UPLOAD HUB */}
              <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-7 h-7 bg-[#E6F8FC] rounded-lg flex items-center justify-center">
                    <UploadCloud size={14} className="text-[#00829C]" />
                  </div>
                  <h2 className="text-base font-bold text-slate-800">Professional CV / Résumé</h2>
                </div>

                {!cvFile ? (
                  <div
                    onClick={() => editMode && cvInputRef.current.click()}
                    onDragOver={(e) => { e.preventDefault(); if (editMode) setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                    className={`
                      rounded-2xl border-2 border-dashed p-8 flex flex-col items-center gap-3
                      text-center transition-all mb-4
                      ${dragOver
                        ? "border-[#00A3C4] bg-[#E6F8FC]"
                        : editMode
                          ? "border-slate-200 hover:border-[#00A3C4] hover:bg-[#F4FDFF] cursor-pointer"
                          : "border-slate-100 bg-slate-50"
                      }
                    `}
                  >
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${dragOver ? "bg-[#00A3C4]" : "bg-[#E6F8FC]"}`}>
                      <UploadCloud size={22} className={dragOver ? "text-white" : "text-[#00A3C4]"} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-700">
                        {editMode ? "Drag & drop your CV here" : "No CV uploaded yet"}
                      </p>
                      {editMode && (
                        <p className="text-xs text-slate-400 mt-1">or click to browse • PDF, DOC, DOCX</p>
                      )}
                    </div>
                    <input
                      ref={cvInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="hidden"
                      onChange={handleCvSelect}
                    />
                  </div>
                ) : (
                  <div className="rounded-2xl bg-[#F0FDF9] border border-[#BBF7D0] p-4 flex items-start gap-3 mb-4">
                    <CheckCircle size={18} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-emerald-800 truncate">{cvFile.name}</p>
                      <p className="text-[11px] text-emerald-600 mt-0.5">Uploaded Successfully</p>
                    </div>
                    {editMode && (
                      <button
                        onClick={() => setCvFile(null)}
                        className="w-8 h-8 rounded-xl hover:bg-red-50 flex items-center justify-center transition-colors flex-shrink-0"
                        aria-label="Remove CV"
                      >
                        <Trash2 size={14} className="text-red-400" />
                      </button>
                    )}
                  </div>
                )}

                <div className="rounded-2xl bg-[#EEF4FF] border border-[#BFD4FF] p-4 flex gap-3">
                  <AlertCircle size={16} className="text-[#0052CC] flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-[#2B5EAA] leading-relaxed">
                    <span className="font-semibold">Note:</span>{" "}
                    This CV will be used when you apply to practice at certified hospitals
                    through the <span className="font-semibold">Affiliation module</span>.
                  </p>
                </div>
              </div>
            </div>

            {/* SECTION 4: AUTOMATED ACTIVE HOSPITAL AFFILIATIONS LIST */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 mb-6">
              <div className="flex items-start justify-between mb-2 gap-4 flex-wrap">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-[#EEF4FF] rounded-lg flex items-center justify-center">
                    <Building2 size={14} className="text-[#0052CC]" />
                  </div>
                  <h2 className="text-base font-bold text-slate-800">
                    Affiliated Medical Institutes & Practice Locations
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#E6F8FC] text-[#00829C] text-xs font-bold">
                  {AFFILIATIONS.length} Active
                </span>
              </div>
              <p className="text-sm text-slate-500 mb-6 leading-relaxed">
                Hospitals where your account is officially verified to treat patients and
                access electronic health records.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {AFFILIATIONS.map((hosp) => (
                  <div
                    key={hosp.id}
                    className="rounded-2xl border border-slate-100 p-5 hover:border-slate-200 hover:shadow-sm transition-all bg-white group"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-sm font-bold"
                        style={{ background: hosp.linkBg, color: hosp.linkColor }}
                      >
                        {hosp.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-800 leading-tight">{hosp.name}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5 truncate">{hosp.location}</p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 mb-3 flex items-center gap-1.5">
                      <Building2 size={11} className="text-slate-400" />
                      {hosp.dept}
                    </p>

                    <div className="flex items-center justify-between">
                      <span
                        className="text-[11px] font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5"
                        style={{ background: hosp.linkBg, color: hosp.linkColor }}
                      >
                        <CheckCircle size={10} />
                        {hosp.linkMethod}
                      </span>
                      <span className="text-[11px] text-slate-400">Since {hosp.since}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SECTION 5: GLOBAL FORM CONTROLS */}
            {editMode && (
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-2">
                <button
                  onClick={handleCancel}
                  className="px-8 py-3 h-12 rounded-xl border border-slate-300 text-slate-600 text-sm font-semibold hover:bg-slate-50 transition-all"
                >
                  Cancel
                </button>

                <button
                  onClick={handleSave}
                  className="bg-[#00A3C4] text-white py-3 px-8 h-12 rounded-xl font-semibold text-sm hover:bg-[#00829C] transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <CheckCircle size={16} />
                  Save & Update Profile
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}