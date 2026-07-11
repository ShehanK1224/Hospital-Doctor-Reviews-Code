import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom"; // 👈 React Router එකතු කරන ලදී (UI වෙනස් නොවේ)
import {
  LayoutDashboard, User, Link, QrCode, Calendar, Star, LogOut,
  ArrowLeft, Activity, Clock, FileText, UploadCloud, Lock, Plus,
  Trash2, ChevronRight, ShieldCheck, AlertCircle, Download, X,
  Phone, HeartPulse, Stethoscope, Menu, Bell, Search, Paperclip
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// STATIC DATA: Pre-seeded medical records to populate the timeline on load.
// ─────────────────────────────────────────────────────────────────────────────
const INITIAL_RECORDS = [
  {
    id: 1,
    date: "12 May 2025",
    doctor: "Dr. Arjuna Bandara",
    facility: "Nawaloka Hospital",
    facilityColor: "#0052CC",
    diagnosis: "Type 2 Diabetes – Controlled Phase",
    symptoms: "Fatigue, frequent urination, mild blurred vision",
    prescriptions: [
      { med: "Metformin", dosage: "500mg", freq: "Twice daily" },
      { med: "Glibenclamide", dosage: "5mg", freq: "Once daily (morning)" },
    ],
    files: [
      { name: "blood_sugar_report_may25.pdf", type: "PDF" },
      { name: "hba1c_result.pdf", type: "PDF" },
    ],
  },
  {
    id: 2,
    date: "03 Feb 2025",
    doctor: "Dr. Nirmala Perera",
    facility: "Lanka Hospital",
    facilityColor: "#00A3C4",
    diagnosis: "Acute Upper Respiratory Tract Infection",
    symptoms: "Sore throat, dry cough, mild fever (37.8°C), nasal congestion",
    prescriptions: [
      { med: "Amoxicillin", dosage: "500mg", freq: "Three times daily – 7 days" },
      { med: "Cetirizine", dosage: "10mg", freq: "Once at night" },
    ],
    files: [
      { name: "chest_xray_feb25.png", type: "PNG" },
    ],
  },
  {
    id: 3,
    date: "18 Oct 2024",
    doctor: "Dr. Ruwan Gunasekara",
    facility: "Asiri Surgical Hospital",
    facilityColor: "#0052CC",
    diagnosis: "Hypertension – Stage 1",
    symptoms: "Persistent headache, dizziness on standing, BP 148/92 mmHg",
    prescriptions: [
      { med: "Amlodipine", dosage: "5mg", freq: "Once daily (morning)" },
    ],
    files: [
      { name: "ecg_oct24.pdf", type: "PDF" },
      { name: "kidney_function_test.jpg", type: "JPG" },
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// SIDEBAR NAV ITEMS: Added paths for linking pages
// ─────────────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { label: "Overview", Icon: LayoutDashboard, active: false, path: "/doctor/overview" },
  { label: "Doctor Profile", Icon: User, active: false, path: "/doctor/profile" },
  { label: "Hospital Affiliations", Icon: Link, active: false, path: "/doctor/affiliations" },
  { label: "Patient Consultation & QR Scan", Icon: QrCode, active: true, path: "/doctor/consultation" },
  { label: "Schedules & Bookings", Icon: Calendar, active: false, path: "/doctor/schedules" },
  { label: "My Reviews", Icon: Star, active: false, path: "/doctor/reviews" },
];

const FILE_TYPE_COLORS = {
  PDF: { bg: "#FFF1F0", text: "#CF1322" },
  PNG: { bg: "#E6F7FF", text: "#0050B3" },
  JPG: { bg: "#FFFBE6", text: "#874D00" },
  JPEG: { bg: "#FFFBE6", text: "#874D00" },
};

const emptyPrescription = () => ({ med: "", dosage: "", freq: "" });
const getFileExt = (name) => name.split(".").pop().toUpperCase();

export default function MediVaultEHR() {
  const navigate = useNavigate(); // 👈 useNavigate මෙවලම සක්‍රීය කරන ලදී

  // ── UI STATE ──
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedRecord, setExpandedRecord] = useState(null);

  // ── CENTRAL MEDICAL RECORDS STATE ──
  const [recordsList, setRecordsList] = useState(INITIAL_RECORDS);

  // ── FORM INPUT STATE ──
  const [symptoms, setSymptoms] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [prescriptions, setPrescriptions] = useState([emptyPrescription()]);
  const [stagedFiles, setStagedFiles] = useState([]);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formError, setFormError] = useState("");

  const fileInputRef = useRef();

  const LOCKED_DOCTOR = "Dr. Kasun Alwis";
  const LOCKED_INSTITUTE = "City Central Hospital, Colombo";

  const updatePrescription = (idx, field, value) => {
    setPrescriptions((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, [field]: value } : row))
    );
  };
  const addPrescriptionRow = () =>
    setPrescriptions((prev) => [...prev, emptyPrescription()]);
  const removePrescriptionRow = (idx) =>
    setPrescriptions((prev) => prev.filter((_, i) => i !== idx));

  const handleFiles = (fileList) => {
    const allowed = ["application/pdf", "image/png", "image/jpeg"];
    const maxSize = 5 * 1024 * 1024;
    Array.from(fileList).forEach((file) => {
      if (!allowed.includes(file.type)) return;
      if (file.size > maxSize) return;
      setStagedFiles((prev) => [
        ...prev,
        {
          name: file.name,
          type: getFileExt(file.name),
          sizeLabel: (file.size / 1024).toFixed(1) + " KB",
          raw: file,
        },
      ]);
    });
  };

  const removeStagedFile = (idx) =>
    setStagedFiles((prev) => prev.filter((_, i) => i !== idx));

  const handleDrop = (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  };
  const handleDragOver = (e) => e.preventDefault();

  const commitRecord = () => {
    if (!diagnosis.trim()) {
      setFormError("Official Diagnosis is required before committing.");
      return;
    }
    setFormError("");

    const newRecord = {
      id: Date.now(),
      date: new Date().toLocaleDateString("en-GB", {
        day: "2-digit", month: "short", year: "numeric",
      }),
      doctor: LOCKED_DOCTOR,
      facility: LOCKED_INSTITUTE,
      facilityColor: "#00A3C4",
      diagnosis: diagnosis.trim(),
      symptoms: symptoms.trim() || "Not recorded",
      prescriptions: prescriptions.filter((p) => p.med.trim() !== ""),
      files: stagedFiles.map((f) => ({ name: f.name, type: f.type })),
    };

    setRecordsList((prev) => [newRecord, ...prev]);

    setSymptoms("");
    setDiagnosis("");
    setPrescriptions([emptyPrescription()]);
    setStagedFiles([]);
    setExpandedRecord(newRecord.id);

    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 3000);
  };

  const toggleRecord = (id) =>
    setExpandedRecord((prev) => (prev === id ? null : id));

  return (
    <div
      className="min-h-screen flex"
      style={{ backgroundColor: "#F4F7FE", fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}
    >
      {/* MOBILE SIDEBAR OVERLAY BACKDROP */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* LEFT SIDEBAR NAVIGATION */}
      <aside
        className={`
          fixed lg:relative z-30 lg:z-auto
          w-72 min-h-screen flex flex-col
          transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
        style={{
          background: "#FFFFFF",
          borderRight: "1px solid #E8EDF5",
          boxShadow: "0 8px 30px rgb(0,0,0,0.04)",
        }}
      >
        {/* BRAND LOGO SECTION (Linked to Home) */}
        <div 
          onClick={() => navigate("/")} 
          className="p-6 border-b border-slate-100 cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center"
              style={{ background: "#0052CC" }}
            >
              <HeartPulse size={20} color="#FFFFFF" />
            </div>
            <div>
              <span
                className="text-xl font-semibold tracking-tight"
                style={{ color: "#0A1F44" }}
              >
                MediVault
              </span>
              <div className="text-xs" style={{ color: "#6B7A99" }}>
                Secure Health Records
              </div>
            </div>
          </div>
        </div>

        {/* DOCTOR PROFILE SNIPPET (Linked to Profile Management) */}
        <div 
          onClick={() => navigate("/doctor/profile")}
          className="mx-4 mt-4 mb-2 p-4 rounded-2xl cursor-pointer hover:opacity-90 transition-opacity" 
          style={{ background: "#F4F7FE" }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center text-white font-semibold text-sm"
              style={{ background: "linear-gradient(135deg, #0052CC, #00A3C4)" }}
            >
              KA
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm truncate" style={{ color: "#0A1F44" }}>
                Dr. Kasun Alwis
              </div>
              <div className="text-xs" style={{ color: "#6B7A99" }}>
                MBBS, MD – Cardiology
              </div>
            </div>
            <ShieldCheck size={16} style={{ color: "#00A3C4" }} />
          </div>
        </div>

        {/* NAV MENU ITEMS */}
        <nav className="flex-1 px-3 py-2 space-y-1">
          {NAV_ITEMS.map(({ label, Icon, active, path }) => (
            <button
              key={label}
              onClick={() => navigate(path)}
              className="w-full flex items-center gap-3 px-3 py-3 rounded-2xl text-sm font-medium transition-all duration-150 text-left"
              style={
                active
                  ? { background: "#0052CC", color: "#FFFFFF" }
                  : { color: "#4A5568" }
              }
              onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = "#F0F4FF"; }}
              onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = "transparent"; }}
            >
              <Icon size={18} className="flex-shrink-0" />
              <span className="leading-tight">{label}</span>
            </button>
          ))}
        </nav>

        {/* LOGOUT BUTTON */}
        <div className="p-4 border-t border-slate-100">
          <button
            onClick={() => navigate("/login")}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-2xl text-sm font-medium transition-all"
            style={{ color: "#CF1322" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#FFF1F0"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN WORKSPACE AREA */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* TOP NAVIGATION HEADER BAR */}
        <header
          className="sticky top-0 z-10 px-4 lg:px-6 py-4 flex items-center gap-4 flex-wrap"
          style={{
            background: "#FFFFFF",
            borderBottom: "1px solid #E8EDF5",
            boxShadow: "0 2px 12px rgb(0,0,0,0.04)",
          }}
        >
          <button
            className="lg:hidden p-2 rounded-xl"
            style={{ background: "#F4F7FE" }}
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar menu"
          >
            <Menu size={20} style={{ color: "#0052CC" }} />
          </button>

          {/* BACK TO SCAN GATE SHORTCUT BUTTON */}
          <button
            onClick={() => navigate("/doctor/consultation")}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all"
            style={{
              border: "1.5px solid #0052CC",
              color: "#0052CC",
              background: "#F0F7FF",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#E0EEFF"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#F0F7FF"; }}
          >
            <ArrowLeft size={15} />
            <span className="hidden sm:inline">Back to Scan Gate</span>
          </button>

          {/* BREADCRUMB NAVIGATION STRIP */}
          <div className="flex items-center gap-1 text-sm flex-1 min-w-0">
            <span onClick={() => navigate("/doctor/overview")} className="cursor-pointer hover:underline" style={{ color: "#8896AB" }}>Overview</span>
            <ChevronRight size={14} style={{ color: "#C1C9D8" }} />
            <span onClick={() => navigate("/doctor/consultation")} className="cursor-pointer hover:underline" style={{ color: "#8896AB" }}>Consultation Gate</span>
            <ChevronRight size={14} style={{ color: "#C1C9D8" }} />
            <span className="font-semibold truncate" style={{ color: "#0052CC" }}>
              EHR History
            </span>
          </div>

          <div className="hidden md:flex flex-col items-end">
            <div className="text-sm font-semibold" style={{ color: "#0A1F44" }}>
              Electronic Health Record (EHR) View
            </div>
            <div
              className="flex items-center gap-1.5 mt-1 px-3 py-1 rounded-full text-xs font-medium"
              style={{ background: "#E6F7F0", color: "#007A4D" }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Audited Session Active under City Central Hospital
            </div>
          </div>
        </header>

        {/* MAIN SCROLLABLE CONTENT AREA */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-5">
          {/* PATIENT STATIC PROFILE SUMMARY BAR */}
          <div
            className="rounded-2xl p-4 lg:p-5 flex flex-wrap items-center gap-4 lg:gap-8"
            style={{
              background: "#FFFFFF",
              border: "1px solid #E8EDF5",
              boxShadow: "0 8px 30px rgb(0,0,0,0.04)",
            }}
          >
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                style={{ background: "linear-gradient(135deg, #0052CC, #00A3C4)" }}
              >
                KP
              </div>
              <div>
                <div className="font-bold text-base" style={{ color: "#0A1F44" }}>
                  Kamal Perera
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{ background: "#E6F0FF", color: "#0052CC" }}
                  >
                    Verified Patient
                  </span>
                  <span className="text-xs" style={{ color: "#8896AB" }}>
                    ID: MV-2024-00831
                  </span>
                </div>
              </div>
            </div>

            <div className="hidden lg:block w-px h-10 bg-slate-100" />

            {[
              { label: "Age / Gender", value: "34 Yrs / Male" },
              { label: "Blood Type", value: "O+", highlight: true },
              { label: "NIC", value: "901234567V" },
            ].map(({ label, value, highlight }) => (
              <div key={label} className="flex flex-col gap-0.5">
                <div className="text-xs" style={{ color: "#8896AB" }}>{label}</div>
                <div
                  className="text-sm font-semibold"
                  style={{ color: highlight ? "#CF1322" : "#0A1F44" }}
                >
                  {value}
                </div>
              </div>
            ))}

            <div className="flex-1" />

            <div
              className="flex items-center gap-3 px-4 py-3 rounded-2xl"
              style={{ background: "#FFF7ED", border: "1px solid #FFEDD5" }}
            >
              <Phone size={16} style={{ color: "#C2410C" }} />
              <div>
                <div className="text-xs font-medium" style={{ color: "#C2410C" }}>
                  Emergency Contact
                </div>
                <div className="text-sm font-semibold" style={{ color: "#7C2D12" }}>
                  +94 77 123 4567 – Sunethra (Spouse)
                </div>
              </div>
            </div>
          </div>

          {/* TWO-COLUMN GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-5 items-start">
            {/* MEDICAL HISTORY TIMELINE */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E8EDF5",
                boxShadow: "0 8px 30px rgb(0,0,0,0.04)",
              }}
            >
              <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center"
                    style={{ background: "#EFF6FF" }}
                  >
                    <Activity size={16} style={{ color: "#0052CC" }} />
                  </div>
                  <div>
                    <div className="font-semibold text-sm" style={{ color: "#0A1F44" }}>
                      Medical History Timeline
                    </div>
                    <div className="text-xs" style={{ color: "#8896AB" }}>
                      {recordsList.length} consultation records on file
                    </div>
                  </div>
                </div>
                <div
                  className="px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ background: "#EFF6FF", color: "#0052CC" }}
                >
                  {recordsList.length} Records
                </div>
              </div>

              <div className="p-4 space-y-3 max-h-[72vh] overflow-y-auto">
                {recordsList.map((record, idx) => (
                  <TimelineCard
                    key={record.id}
                    record={record}
                    isFirst={idx === 0}
                    isExpanded={expandedRecord === record.id}
                    onToggle={() => toggleRecord(record.id)}
                  />
                ))}
              </div>
            </div>

            {/* ADD NEW MEDICAL RECORD FORM */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E8EDF5",
                boxShadow: "0 8px 30px rgb(0,0,0,0.04)",
              }}
            >
              <div className="px-5 py-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center"
                    style={{ background: "#E6F9F5" }}
                  >
                    <Stethoscope size={16} style={{ color: "#00A3C4" }} />
                  </div>
                  <div>
                    <div className="font-semibold text-sm" style={{ color: "#0A1F44" }}>
                      Append New Consultation Record
                    </div>
                    <div className="text-xs" style={{ color: "#8896AB" }}>
                      Enter real-time data for the current active channeling session.
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 space-y-4 max-h-[72vh] overflow-y-auto">
                {submitSuccess && (
                  <div
                    className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium"
                    style={{ background: "#E6F7F0", color: "#007A4D" }}
                  >
                    <ShieldCheck size={16} />
                    Record successfully committed to MediVault!
                  </div>
                )}

                {formError && (
                  <div
                    className="flex items-center gap-3 px-4 py-3 rounded-2xl text-sm"
                    style={{ background: "#FFF1F0", color: "#CF1322" }}
                  >
                    <AlertCircle size={16} />
                    {formError}
                  </div>
                )}

                <div className="space-y-2">
                  <FormLabel>Treating Doctor</FormLabel>
                  <LockedField icon={<Lock size={13} />} value={LOCKED_DOCTOR} />
                </div>

                <div className="space-y-2">
                  <FormLabel>Authorized Medical Institute</FormLabel>
                  <LockedField icon={<Lock size={13} />} value={LOCKED_INSTITUTE} />
                </div>

                <div className="space-y-2">
                  <FormLabel required>Symptoms &amp; Clinical Observations</FormLabel>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-3 rounded-2xl text-sm outline-none resize-none transition-all"
                    style={{
                      border: "1.5px solid #E2E8F0",
                      color: "#0A1F44",
                      background: "#FAFBFF",
                    }}
                    placeholder="Describe presenting symptoms, vitals, and clinical observations..."
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    onFocus={(e) => { e.target.style.borderColor = "#0052CC"; }}
                    onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }}
                  />
                </div>

                <div className="space-y-2">
                  <FormLabel required>Official Diagnosis</FormLabel>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-2xl text-sm outline-none transition-all"
                    style={{
                      border: "1.5px solid #E2E8F0",
                      color: "#0A1F44",
                      background: "#FAFBFF",
                      fontWeight: 600,
                    }}
                    placeholder="e.g. Type 2 Diabetes – Initial Diagnosis"
                    value={diagnosis}
                    onChange={(e) => setDiagnosis(e.target.value)}
                    onFocus={(e) => { e.target.style.borderColor = "#0052CC"; }}
                    onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <FormLabel>Digital Prescription</FormLabel>
                    <button
                      className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl transition-all"
                      style={{ background: "#E6F9F5", color: "#00A3C4" }}
                      onClick={addPrescriptionRow}
                    >
                      <Plus size={12} />
                      Add Medication
                    </button>
                  </div>

                  {prescriptions.map((row, idx) => (
                    <div key={idx} className="flex gap-2 items-start">
                      <div className="flex-1 grid grid-cols-1 gap-2">
                        <input
                          type="text"
                          className="w-full px-3 py-2 rounded-xl text-xs outline-none transition-all"
                          style={{ border: "1.5px solid #E2E8F0", color: "#0A1F44", background: "#FAFBFF" }}
                          placeholder="Medication name"
                          value={row.med}
                          onChange={(e) => updatePrescription(idx, "med", e.target.value)}
                          onFocus={(e) => { e.target.style.borderColor = "#00A3C4"; }}
                          onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }}
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            className="w-full px-3 py-2 rounded-xl text-xs outline-none transition-all"
                            style={{ border: "1.5px solid #E2E8F0", color: "#0A1F44", background: "#FAFBFF" }}
                            placeholder="Dosage (e.g. 500mg)"
                            value={row.dosage}
                            onChange={(e) => updatePrescription(idx, "dosage", e.target.value)}
                            onFocus={(e) => { e.target.style.borderColor = "#00A3C4"; }}
                            onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }}
                          />
                          <input
                            type="text"
                            className="w-full px-3 py-2 rounded-xl text-xs outline-none transition-all"
                            style={{ border: "1.5px solid #E2E8F0", color: "#0A1F44", background: "#FAFBFF" }}
                            placeholder="Frequency"
                            value={row.freq}
                            onChange={(e) => updatePrescription(idx, "freq", e.target.value)}
                            onFocus={(e) => { e.target.style.borderColor = "#00A3C4"; }}
                            onBlur={(e) => { e.target.style.borderColor = "#E2E8F0"; }}
                          />
                        </div>
                      </div>
                      {prescriptions.length > 1 && (
                        <button
                          className="mt-2 p-1.5 rounded-xl transition-all flex-shrink-0"
                          style={{ color: "#CF1322" }}
                          onClick={() => removePrescriptionRow(idx)}
                          onMouseEnter={(e) => { e.currentTarget.style.background = "#FFF1F0"; }}
                          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                          aria-label="Remove medication row"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <FormLabel>Medical Report Attachments</FormLabel>
                  <div
                    className="rounded-2xl p-4 text-center cursor-pointer transition-all"
                    style={{
                      border: "2px dashed #B8D0F0",
                      background: "#F8FAFF",
                    }}
                    onClick={() => fileInputRef.current.click()}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#0052CC"; e.currentTarget.style.background = "#EFF6FF"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#B8D0F0"; e.currentTarget.style.background = "#F8FAFF"; }}
                  >
                    <UploadCloud size={24} style={{ color: "#0052CC", margin: "0 auto 8px" }} />
                    <div className="text-xs font-medium" style={{ color: "#0A1F44" }}>
                      Upload Medical Attachments
                    </div>
                    <div className="text-xs mt-1" style={{ color: "#8896AB" }}>
                      Blood Reports, X-Rays, Sugar Reports etc.
                    </div>
                    <div
                      className="text-xs mt-2 px-3 py-1 rounded-full inline-block"
                      style={{ background: "#E8EDF5", color: "#4A5568" }}
                    >
                      Max 5MB · PDF, PNG, JPG
                    </div>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    accept=".pdf,.png,.jpg,.jpeg"
                    multiple
                    onChange={(e) => handleFiles(e.target.files)}
                  />

                  {stagedFiles.length > 0 && (
                    <div className="space-y-1.5">
                      {stagedFiles.map((file, idx) => {
                        const badge = FILE_TYPE_COLORS[file.type] || { bg: "#F4F7FE", text: "#4A5568" };
                        return (
                          <div
                            key={idx}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
                            style={{ background: "#F8FAFF", border: "1px solid #E2E8F0" }}
                          >
                            <Paperclip size={13} style={{ color: "#8896AB", flexShrink: 0 }} />
                            <span className="text-xs truncate flex-1" style={{ color: "#0A1F44" }}>
                              {file.name}
                            </span>
                            <span
                              className="text-xs font-bold px-2 py-0.5 rounded-lg flex-shrink-0"
                              style={{ background: badge.bg, color: badge.text }}
                            >
                              {file.type}
                            </span>
                            <span className="text-xs flex-shrink-0" style={{ color: "#8896AB" }}>
                              {file.sizeLabel}
                            </span>
                            <button
                              className="flex-shrink-0 p-0.5 rounded transition-all"
                              onClick={() => removeStagedFile(idx)}
                              aria-label={`Remove ${file.name}`}
                            >
                              <X size={13} style={{ color: "#CF1322" }} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <button
                  className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl text-sm font-bold tracking-wide transition-all"
                  style={{
                    background: "linear-gradient(135deg, #00A3C4, #0087A6)",
                    color: "#FFFFFF",
                    boxShadow: "0 4px 18px rgba(0,163,196,0.35)",
                  }}
                  onClick={commitRecord}
                  onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.92"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; }}
                >
                  <ShieldCheck size={17} />
                  Commit Record to MediVault
                </button>

                <div
                  className="flex items-center justify-center gap-2 text-xs"
                  style={{ color: "#8896AB" }}
                >
                  <ShieldCheck size={12} />
                  End-to-end encrypted · Tamper-proof audit log active
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function TimelineCard({ record, isFirst, isExpanded, onToggle }) {
  return (
    <div
      className="rounded-2xl overflow-hidden transition-all duration-200 cursor-pointer"
      style={{
        border: isFirst ? "1.5px solid #00A3C4" : "1px solid #E8EDF5",
        background: isExpanded ? "#FAFEFF" : "#FFFFFF",
        boxShadow: isExpanded ? "0 4px 20px rgba(0,163,196,0.08)" : "none",
      }}
      onClick={onToggle}
    >
      <div className="px-4 py-3.5 flex items-start gap-3">
        <div className="flex flex-col items-center mt-1 flex-shrink-0">
          <div
            className="w-3 h-3 rounded-full border-2"
            style={{
              background: isFirst ? "#00A3C4" : "#0052CC",
              borderColor: isFirst ? "#9EEAF9" : "#B8D0F0",
            }}
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <div className="flex items-center gap-1.5 text-xs" style={{ color: "#8896AB" }}>
              <Clock size={11} />
              {record.date}
            </div>
            {isFirst && (
              <span
                className="text-xs px-2 py-0.5 rounded-full font-semibold"
                style={{ background: "#E6F9F5", color: "#00A3C4" }}
              >
                New
              </span>
            )}
            <span
              className="text-xs px-2 py-0.5 rounded-full font-medium"
              style={{
                background: `${record.facilityColor}18`,
                color: record.facilityColor,
              }}
            >
              {record.facility}
            </span>
          </div>

          <div className="text-xs font-medium mb-1" style={{ color: "#4A5568" }}>
            {record.doctor}
          </div>

          <div
            className="text-sm font-semibold"
            style={{ color: "#0A1F44" }}
          >
            {record.diagnosis}
          </div>

          {record.files && record.files.length > 0 && (
            <div className="flex items-center gap-1.5 mt-2 flex-wrap">
              <Paperclip size={11} style={{ color: "#8896AB" }} />
              {record.files.map((file, fi) => {
                const badge = FILE_TYPE_COLORS[file.type] || { bg: "#F4F7FE", text: "#4A5568" };
                return (
                  <span
                    key={fi}
                    className="text-xs px-2 py-0.5 rounded-lg font-bold"
                    style={{ background: badge.bg, color: badge.text }}
                  >
                    {file.type}
                  </span>
                );
              })}
            </div>
          )}
        </div>

        <ChevronRight
          size={15}
          style={{
            color: "#8896AB",
            flexShrink: 0,
            transform: isExpanded ? "rotate(90deg)" : "rotate(0deg)",
            transition: "transform 0.2s",
            marginTop: 2,
          }}
        />
      </div>

      {isExpanded && (
        <div
          className="px-4 pb-4 space-y-4 border-t"
          style={{ borderColor: "#E8EDF5" }}
        >
          <div className="pt-3 space-y-1.5">
            <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: "#8896AB" }}>
              Symptoms &amp; Observations
            </div>
            <div className="text-xs leading-relaxed" style={{ color: "#4A5568" }}>
              {record.symptoms}
            </div>
          </div>

          {record.prescriptions && record.prescriptions.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: "#8896AB" }}>
                Prescribed Medications
              </div>
              <div
                className="rounded-xl overflow-hidden"
                style={{ border: "1px solid #E8EDF5" }}
              >
                <div
                  className="grid grid-cols-3 gap-2 px-3 py-2 text-xs font-semibold"
                  style={{ background: "#F8FAFF", color: "#8896AB" }}
                >
                  <span>Medication</span>
                  <span>Dosage</span>
                  <span>Frequency</span>
                </div>
                {record.prescriptions.map((rx, ri) => (
                  <div
                    key={ri}
                    className="grid grid-cols-3 gap-2 px-3 py-2.5 text-xs"
                    style={{
                      borderTop: ri === 0 ? "none" : "1px solid #F0F4FF",
                      color: "#0A1F44",
                    }}
                  >
                    <span className="font-medium">{rx.med}</span>
                    <span style={{ color: "#0052CC" }}>{rx.dosage}</span>
                    <span style={{ color: "#4A5568" }}>{rx.freq}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {record.files && record.files.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: "#8896AB" }}>
                Attached Reports
              </div>
              {record.files.map((file, fi) => {
                const badge = FILE_TYPE_COLORS[file.type] || { bg: "#F4F7FE", text: "#4A5568" };
                return (
                  <div
                    key={fi}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl"
                    style={{ background: "#F8FAFF", border: "1px solid #E8EDF5" }}
                  >
                    <FileText size={13} style={{ color: "#0052CC", flexShrink: 0 }} />
                    <span className="text-xs flex-1 truncate" style={{ color: "#0A1F44" }}>
                      {file.name}
                    </span>
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-lg"
                      style={{ background: badge.bg, color: badge.text }}
                    >
                      {file.type}
                    </span>
                    <button
                      className="p-1.5 rounded-lg transition-all"
                      style={{ background: "#EFF6FF", color: "#0052CC" }}
                      onClick={(e) => { e.stopPropagation(); }}
                      aria-label={`Download ${file.name}`}
                    >
                      <Download size={12} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FormLabel({ children, required }) {
  return (
    <label className="block text-xs font-semibold" style={{ color: "#4A5568" }}>
      {children}
      {required && <span style={{ color: "#CF1322", marginLeft: 3 }}>*</span>}
    </label>
  );
}

function LockedField({ icon, value }) {
  return (
    <div
      className="flex items-center gap-2.5 px-4 py-3 rounded-2xl"
      style={{ background: "#F1F5F9", border: "1.5px solid #E2E8F0" }}
    >
      <span style={{ color: "#8896AB", flexShrink: 0 }}>{icon}</span>
      <span className="text-sm font-medium flex-1 truncate" style={{ color: "#4A5568" }}>
        {value}
      </span>
      <span
        className="text-xs px-2 py-0.5 rounded-full font-medium flex-shrink-0"
        style={{ background: "#E8EDF5", color: "#8896AB" }}
      >
        Auto-filled
      </span>
    </div>
  );
}