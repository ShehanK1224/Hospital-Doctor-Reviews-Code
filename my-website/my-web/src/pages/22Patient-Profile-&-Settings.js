import { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 React Router එකතු කරන ලදී (UI වෙනස් නොවේ)
import {
  Home,
  Search,
  Calendar,
  FileHeart,
  User,
  Camera,
  ShieldAlert,
  Lock,
  Eye,
  EyeOff,
  ChevronDown,
  Check,
  X,
} from "lucide-react";

// ─── Colour tokens (MediVault design system) ────────────────────────────────
// Primary Blue  : #0052CC  — active nav, focus rings, primary links
// Accent Teal   : #00A3C4  — save/positive action buttons
// Emergency Red : #E53E3E  — emergency card border & icon
// Bg Wrapper    : #F4F7FE  — outermost page background
// Card White    : #FFFFFF  — all content card surfaces

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: Home },
  { id: "find", label: "Find a Doctor", icon: Search },
  { id: "bookings", label: "My Bookings", icon: Calendar },
  { id: "records", label: "Medical Records", icon: FileHeart },
  { id: "profile", label: "Profile & Settings", icon: User },
];

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
const RELATIONSHIPS = ["Spouse", "Parent", "Sibling", "Child", "Friend", "Other"];

// ═══════════════════════════════════════════════════════════════════════════════
// Reusable: Styled text input field
// ═══════════════════════════════════════════════════════════════════════════════
function InputField({ label, type = "text", value, onChange, placeholder, icon: Icon }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
            <Icon size={16} />
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`
            w-full h-12 bg-slate-50 border border-slate-200
            rounded-2xl text-sm text-slate-800 placeholder-slate-400
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-[#0052CC]/30 focus:border-[#0052CC]
            ${Icon ? "pl-10 pr-4" : "px-4"}
          `}
        />
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Reusable: Styled select / dropdown
// ═══════════════════════════════════════════════════════════════════════════════
function SelectField({ label, value, onChange, options }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
        {label}
      </label>
      <div className="relative">
        <ChevronDown
          size={16}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
        />
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="
            w-full h-12 bg-slate-50 border border-slate-200
            rounded-2xl text-sm text-slate-800 px-4 appearance-none cursor-pointer
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-[#0052CC]/30 focus:border-[#0052CC]
          "
        >
          <option value="">Select…</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Reusable: Styled textarea for multi-line medical notes
// ═══════════════════════════════════════════════════════════════════════════════
function TextAreaField({ label, value, onChange, placeholder, rows = 3 }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
        {label}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="
          w-full bg-slate-50 border border-slate-200
          rounded-2xl text-sm text-slate-800 placeholder-slate-400
          px-4 py-3 resize-none
          transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-[#0052CC]/30 focus:border-[#0052CC]
        "
      />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Reusable: Premium animated toggle switch for security settings (2FA, etc.)
// ═══════════════════════════════════════════════════════════════════════════════
function ToggleSwitch({ enabled, onToggle }) {
  return (
    <button
      onClick={onToggle}
      role="switch"
      aria-checked={enabled}
      className={`
        relative inline-flex items-center w-12 h-6 rounded-full
        transition-colors duration-300 focus:outline-none
        focus:ring-2 focus:ring-offset-2 focus:ring-[#0052CC]/40
        ${enabled ? "bg-[#0052CC]" : "bg-slate-300"}
      `}
    >
      <span
        className={`
          inline-block w-5 h-5 bg-white rounded-full shadow-sm
          transform transition-transform duration-300
          ${enabled ? "translate-x-6" : "translate-x-0.5"}
        `}
      />
    </button>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Reusable: Section card wrapper
// ═══════════════════════════════════════════════════════════════════════════════
function SectionCard({ children, className = "" }) {
  return (
    <div
      className={`
        bg-white rounded-3xl border border-slate-100
        shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-6 md:p-8
        ${className}
      `}
    >
      {children}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Reusable: Section heading + description inside each card
// ═══════════════════════════════════════════════════════════════════════════════
function SectionHeader({ icon: Icon, title, description, iconColor = "text-[#0052CC]" }) {
  return (
    <div className="flex items-start gap-3 mb-6">
      <div className={`mt-0.5 ${iconColor}`}>
        <Icon size={20} />
      </div>
      <div>
        <h2 className="text-base font-bold text-slate-800">{title}</h2>
        {description && (
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">{description}</p>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
//  MAIN PAGE COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════
export default function MediVaultProfile() {
  const navigate = useNavigate(); // 👈 useNavigate සක්‍රීය කරන ලදී

  const [activeNav] = useState("profile");
  const [fullName, setFullName] = useState("Kasun Perera");
  const [phone, setPhone] = useState("+94 77 123 4567");
  const [nic, setNic] = useState("199812345678V");
  const [avatarUploaded, setAvatarUploaded] = useState(false);
  const [emergencyName, setEmergencyName] = useState("Nimali Perera");
  const [emergencyRelation, setEmergencyRelation] = useState("Spouse");
  const [emergencyPhone, setEmergencyPhone] = useState("+94 71 987 6543");
  const [bloodGroup, setBloodGroup] = useState("O+");
  const [height, setHeight] = useState("175");
  const [weight, setWeight] = useState("72");
  const [allergies, setAllergies] = useState("Penicillin, Peanuts");
  const [conditions, setConditions] = useState("Mild Asthma");
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);
  const [saved, setSaved] = useState(false);

  // Navigation Paths Mapping
  const navPaths = {
    home: "/patient/overview",
    find: "/patient/search",
    bookings: "/patient/bookings",
    records: "/patient/records",
    profile: "/patient/profile"
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleCancel = () => {
    setCurrentPassword("");
    setNewPassword("");
    setShowPasswordForm(false);
  };

  const handleAvatarClick = () => setAvatarUploaded((prev) => !prev);

  return (
    <div className="min-h-screen bg-[#F4F7FE] font-sans">
      <div className="flex min-h-screen">

        {/* ── LEFT SIDEBAR — Desktop Navigation ── */}
        <aside className="hidden md:flex flex-col w-72 min-h-screen bg-white border-r border-slate-100 shadow-[0_0_30px_rgb(0,0,0,0.03)] px-5 py-8 shrink-0">
          {/* Brand Logo Header (Linked to Home) */}
          <div onClick={() => navigate("/")} className="flex items-center gap-2.5 mb-10 px-2 cursor-pointer">
            <div className="w-8 h-8 rounded-xl bg-[#0052CC] flex items-center justify-center">
              <FileHeart size={16} className="text-white" />
            </div>
            <span className="text-lg font-extrabold text-slate-800 tracking-tight">
              Medi<span className="text-[#0052CC]">Vault</span>
            </span>
          </div>

          {/* Sidebar Navigation Items */}
          <nav className="flex flex-col gap-1.5">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const isActive = id === activeNav;
              return (
                <button
                  key={id}
                  onClick={() => navigate(navPaths[id])} // 👈 අදාළ පිටුවලට යොමු කරයි
                  className={`
                    flex items-center gap-3.5 px-4 py-3 rounded-2xl
                    text-sm font-semibold transition-all duration-200 text-left
                    ${isActive
                      ? "bg-[#EBF2FF] text-[#0052CC]"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                    }
                  `}
                >
                  <span
                    className={`
                      flex items-center justify-center w-8 h-8 rounded-xl
                      ${isActive ? "bg-[#0052CC] text-white" : "text-slate-400"}
                    `}
                  >
                    <Icon size={17} />
                  </span>
                  {label}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto px-2 pt-6 border-t border-slate-100">
            <p className="text-[10px] text-slate-400 font-medium">MediVault v2.4.1 · Secure Platform</p>
          </div>
        </aside>

        {/* ── MAIN WORKSPACE AREA ── */}
        <main className="flex-1 overflow-auto pb-24 md:pb-10">

          {/* Top Bar */}
          <div className="px-4 md:px-10 pt-8 pb-6">
            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
              Account Profile &amp; Settings
            </h1>
            <p className="text-sm text-slate-500 mt-1.5 max-w-lg">
              Manage your personal credentials, medical risk parameters, and data security.
            </p>
          </div>

          <div className="px-4 md:px-10 flex flex-col gap-6">

            {/* SECTION 1 — CORE PERSONAL INFORMATION */}
            <SectionCard>
              <SectionHeader
                icon={User}
                title="Personal Information"
                description="Your basic account credentials visible to the platform."
              />

              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <div className="flex flex-col items-center gap-2 shrink-0">
                  <button
                    onClick={handleAvatarClick}
                    className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-slate-200 bg-gradient-to-br from-[#EBF2FF] to-[#D6E8FF] flex items-center justify-center group hover:border-[#0052CC] transition-all"
                    aria-label="Upload profile photo"
                  >
                    {!avatarUploaded ? (
                      <span className="text-3xl font-extrabold text-[#0052CC]">KP</span>
                    ) : (
                      <div className="w-full h-full bg-[#0052CC] flex items-center justify-center">
                        <Check size={32} className="text-white" />
                      </div>
                    )}
                    <span className="absolute bottom-1.5 right-1.5 w-7 h-7 rounded-full bg-[#0052CC] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                      <Camera size={13} className="text-white" />
                    </span>
                  </button>
                  <span className="text-center text-[10px] text-slate-400 leading-tight">
                    Tap to upload<br />photo
                  </span>
                </div>

                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                  <div className="sm:col-span-2">
                    <InputField
                      label="Full Name"
                      value={fullName}
                      onChange={setFullName}
                      placeholder="Enter your full name"
                    />
                  </div>
                  <InputField
                    label="Mobile Phone Number"
                    type="tel"
                    value={phone}
                    onChange={setPhone}
                    placeholder="+94 7X XXX XXXX"
                  />
                  <InputField
                    label="National Identity Card (NIC)"
                    value={nic}
                    onChange={setNic}
                    placeholder="e.g. 199812345678V"
                  />
                </div>
              </div>
            </SectionCard>

            {/* SECTION 2 — EMERGENCY CONTACT DIRECTORY */}
            <SectionCard className="border-red-200 bg-red-50/30">
              <SectionHeader
                icon={ShieldAlert}
                iconColor="text-[#E53E3E]"
                title="Emergency Contact Directory"
                description="Primary guardian contact notified during medical emergencies. Keep this accurate."
              />

              <div className="flex items-center gap-2 mb-5 px-3.5 py-2.5 bg-red-50 border border-red-200 rounded-xl">
                <div className="w-2 h-2 rounded-full bg-[#E53E3E] animate-pulse" />
                <p className="text-[11px] font-semibold text-[#E53E3E]">
                  Emergency contact — shared with paramedics when QR is scanned
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <InputField
                    label="Emergency Contact Person Name"
                    value={emergencyName}
                    onChange={setEmergencyName}
                    placeholder="Full name of contact person"
                  />
                </div>
                <SelectField
                  label="Relationship"
                  value={emergencyRelation}
                  onChange={setEmergencyRelation}
                  options={RELATIONSHIPS}
                />
                <InputField
                  label="Emergency Telephone Number"
                  type="tel"
                  value={emergencyPhone}
                  onChange={setEmergencyPhone}
                  placeholder="+94 7X XXX XXXX"
                />
              </div>
            </SectionCard>

            {/* SECTION 3 — PERSONAL MEDICAL DECLARATION */}
            <SectionCard>
              <SectionHeader
                icon={FileHeart}
                title="Personal Medical Declaration"
                description="These indicators are auto-shared with certified doctors upon scanning your secure QR Pass."
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <SelectField
                  label="Blood Group"
                  value={bloodGroup}
                  onChange={setBloodGroup}
                  options={BLOOD_GROUPS}
                />
                <InputField
                  label="Height (cm)"
                  type="number"
                  value={height}
                  onChange={setHeight}
                  placeholder="e.g. 170"
                />
                <InputField
                  label="Weight (kg)"
                  type="number"
                  value={weight}
                  onChange={setWeight}
                  placeholder="e.g. 65"
                />
                <div className="sm:col-span-3">
                  <TextAreaField
                    label="Known Allergies"
                    value={allergies}
                    onChange={setAllergies}
                    placeholder="e.g. Penicillin, Peanuts, Latex…"
                    rows={2}
                  />
                </div>
                <div className="sm:col-span-3">
                  <TextAreaField
                    label="Chronic Conditions"
                    value={conditions}
                    onChange={setConditions}
                    placeholder="e.g. Asthma, Type 2 Diabetes, Hypertension…"
                    rows={2}
                  />
                </div>
              </div>
            </SectionCard>

            {/* SECTION 4 — PRIVACY &amp; SECURITY PREFERENCES */}
            <SectionCard>
              <SectionHeader
                icon={Lock}
                title="Security Configuration"
                description="Manage credentials and multi-factor authentication for your account."
              />

              <div className="flex flex-col divide-y divide-slate-100 gap-0">
                <div className="py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">Change Password</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Last updated 45 days ago
                      </p>
                    </div>
                    <button
                      onClick={() => setShowPasswordForm((prev) => !prev)}
                      className="text-xs font-semibold text-[#0052CC] hover:underline transition"
                    >
                      {showPasswordForm ? "Cancel" : "Change"}
                    </button>
                  </div>

                  {showPasswordForm && (
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          Current Password
                        </label>
                        <div className="relative">
                          <input
                            type={showCurrentPw ? "text" : "password"}
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            placeholder="Enter current password"
                            className="
                              w-full h-12 bg-white border border-slate-200 rounded-2xl
                              text-sm text-slate-800 placeholder-slate-400 pl-4 pr-11
                              focus:outline-none focus:ring-2 focus:ring-[#0052CC]/30 focus:border-[#0052CC]
                            "
                          />
                          <button
                            type="button"
                            onClick={() => setShowCurrentPw((p) => !p)}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                          >
                            {showCurrentPw ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                          New Password
                        </label>
                        <div className="relative">
                          <input
                            type={showNewPw ? "text" : "password"}
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Min 8 characters"
                            className="
                              w-full h-12 bg-white border border-slate-200 rounded-2xl
                              text-sm text-slate-800 placeholder-slate-400 pl-4 pr-11
                              focus:outline-none focus:ring-2 focus:ring-[#0052CC]/30 focus:border-[#0052CC]
                            "
                          />
                          <button
                            type="button"
                            onClick={() => setShowNewPw((p) => !p)}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                          >
                            {showNewPw ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="py-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#EBF2FF] flex items-center justify-center shrink-0 mt-0.5">
                        <Lock size={16} className="text-[#0052CC]" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">Enable 2FA Secure Access</p>
                        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed max-w-sm">
                          Enforce biometric or SMS token verification before displaying your digital QR Pass.
                        </p>
                        <span
                          className={`
                            inline-block mt-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase
                            ${twoFAEnabled
                              ? "bg-green-100 text-green-700"
                              : "bg-slate-100 text-slate-500"
                            }
                          `}
                        >
                          {twoFAEnabled ? "Active" : "Disabled"}
                        </span>
                      </div>
                    </div>
                    <ToggleSwitch
                      enabled={twoFAEnabled}
                      onToggle={() => setTwoFAEnabled((prev) => !prev)}
                    />
                  </div>
                </div>
              </div>
            </SectionCard>

            {/* GLOBAL FORM ACTIONS ROW */}
            <div className="flex items-center justify-end gap-3 pb-4">
              <button
                onClick={handleCancel}
                className="
                  h-12 px-6 rounded-xl text-sm font-semibold text-slate-600
                  bg-white border border-slate-200 hover:bg-slate-50
                  transition-all duration-200
                "
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className={`
                  h-12 px-8 rounded-xl text-sm font-semibold text-white
                  transition-all duration-200 flex items-center gap-2
                  ${saved
                    ? "bg-green-500"
                    : "bg-[#00A3C4] hover:bg-[#00829C]"
                  }
                `}
              >
                {saved ? (
                  <>
                    <Check size={16} />
                    Saved!
                  </>
                ) : (
                  "Save &amp; Update Profile"
                )}
              </button>
            </div>

          </div>
        </main>
      </div>

      {/* ── MOBILE BOTTOM NAVIGATION BAR ── */}
      <nav
        className="
          fixed bottom-0 left-0 right-0 h-16
          bg-white border-t border-slate-100
          flex justify-around items-center
          z-50 md:hidden
          shadow-[0_-4px_20px_rgb(0,0,0,0.04)]
        "
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = id === activeNav;
          return (
            <button
              key={id}
              onClick={() => navigate(navPaths[id])} // 👈 අදාළ පිටුවලට යොමු කරයි
              className={`
                flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl
                transition-all duration-200
                ${isActive ? "text-[#0052CC]" : "text-slate-400 hover:text-slate-600"}
              `}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
              <span className="text-[9px] font-semibold tracking-tight leading-none">
                {id === "find" ? "Doctors" : id === "records" ? "Records" : id === "bookings" ? "Bookings" : label}
              </span>
            </button>
          );
        })}
      </nav>

    </div>
  );
}