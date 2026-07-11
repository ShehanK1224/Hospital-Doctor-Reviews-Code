/**
 * MediVault Universal Signup Page
 * ================================
 * A premium, secure, and fully responsive signup interface for the MediVault platform.
 * Supports three user roles: Patient, Hospital, and Doctor.
 * Built with React, Tailwind CSS utility classes (inline via style), and lucide-react icons.
 *
 * Design Tokens (Hard-Coded):
 * - Primary Blue:   #0052CC
 * - Accent Teal:    #00A3C4
 * - BG White:       #FFFFFF
 * - Wrapper Gray:   #F4F7FE
 * - Border:         #E2E8F0 (slate-200)
 * - Text Dark:      #0F172A
 * - Text Muted:     #64748B
 */

import { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 1. React Router එකතු කරන ලදී (UI එකට හානි නොවේ)
import {
  Eye,
  EyeOff,
  ShieldCheck,
  QrCode,
  Info,
  ChevronDown,
  User,
  Building2,
  Stethoscope,
  Lock,
  Mail,
  Phone,
  CreditCard,
  MapPin,
  GraduationCap,
  Clipboard,
  CheckSquare,
  ArrowRight,
  Globe,
  Flag,
  Heart,
} from "lucide-react";

/* ─────────────────────────────────────────────
   DESIGN TOKENS & SHARED STYLES
   Centralised so every component stays on-brand
──────────────────────────────────────────────── */
const T = {
  blue: "#0052CC",
  teal: "#00A3C4",
  bgWhite: "#FFFFFF",
  bgWrapper: "#F4F7FE",
  border: "#E2E8F0",
  textDark: "#0F172A",
  textMuted: "#64748B",
  textLight: "#94A3B8",
  infoBg: "#EFF6FF",
  infoBorder: "#BFDBFE",
  infoText: "#1D4ED8",
  warnBg: "#F0FDF4",
  warnBorder: "#BBF7D0",
  warnText: "#15803D",
};

/* ─────────────────────────────────────────────
   REUSABLE INPUT COMPONENT
──────────────────────────────────────────────── */
const InputField = ({
  label,
  icon: Icon,
  type = "text",
  placeholder,
  value,
  onChange,
  className = "",
}) => (
  <div className={`flex flex-col gap-1.5 ${className}`}>
    <label
      style={{
        fontSize: 13,
        fontWeight: 500,
        color: T.textMuted,
        letterSpacing: "0.01em",
      }}
    >
      {label}
    </label>
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        background: T.bgWhite,
        border: `1px solid ${T.border}`,
        borderRadius: 16,
        padding: "0 14px",
        minHeight: 48,
        transition: "border-color 0.2s",
      }}
      onFocus={(e) =>
        (e.currentTarget.style.borderColor = T.teal)
      }
      onBlur={(e) =>
        (e.currentTarget.style.borderColor = T.border)
      }
    >
      {Icon && (
        <Icon size={16} strokeWidth={1.8} color={T.textLight} />
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{
          flex: 1,
          border: "none",
          outline: "none",
          background: "transparent",
          fontSize: 14,
          color: T.textDark,
          fontFamily: "inherit",
        }}
      />
    </div>
  </div>
);

/* ─────────────────────────────────────────────
   PASSWORD INPUT COMPONENT
──────────────────────────────────────────────── */
const PasswordField = ({ label, placeholder, value, onChange }) => {
  const [show, setShow] = useState(false);

  return (
    <div className="flex flex-col gap-1.5">
      <label
        style={{
          fontSize: 13,
          fontWeight: 500,
          color: T.textMuted,
          letterSpacing: "0.01em",
        }}
      >
        {label}
      </label>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          background: T.bgWhite,
          border: `1px solid ${T.border}`,
          borderRadius: 16,
          padding: "0 14px",
          minHeight: 48,
          transition: "border-color 0.2s",
        }}
      >
        <Lock size={16} strokeWidth={1.8} color={T.textLight} />
        <input
          type={show ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          style={{
            flex: 1,
            border: "none",
            outline: "none",
            background: "transparent",
            fontSize: 14,
            color: T.textDark,
            fontFamily: "inherit",
          }}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
            color: T.textLight,
            display: "flex",
            alignItems: "center",
          }}
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? (
            <EyeOff size={16} strokeWidth={1.8} />
          ) : (
            <Eye size={16} strokeWidth={1.8} />
          )}
        </button>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   SELECT (DROPDOWN) COMPONENT
──────────────────────────────────────────────── */
const SelectField = ({ label, icon: Icon, options, value, onChange }) => (
  <div className="flex flex-col gap-1.5">
    <label
      style={{
        fontSize: 13,
        fontWeight: 500,
        color: T.textMuted,
        letterSpacing: "0.01em",
      }}
    >
      {label}
    </label>
    <div style={{ position: "relative" }}>
      {Icon && (
        <div
          style={{
            position: "absolute",
            left: 14,
            top: "50%",
            transform: "translateY(-50%)",
            pointerEvents: "none",
            color: T.textLight,
            display: "flex",
          }}
        >
          <Icon size={16} strokeWidth={1.8} />
        </div>
      )}
      <select
        value={value}
        onChange={onChange}
        style={{
          width: "100%",
          minHeight: 48,
          background: T.bgWhite,
          border: `1px solid ${T.border}`,
          borderRadius: 16,
          paddingLeft: Icon ? 40 : 14,
          paddingRight: 36,
          fontSize: 14,
          color: value ? T.textDark : T.textLight,
          fontFamily: "inherit",
          appearance: "none",
          outline: "none",
          cursor: "pointer",
        }}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} disabled={opt.disabled}>
            {opt.label}
          </option>
        ))}
      </select>
      <div
        style={{
          position: "absolute",
          right: 14,
          top: "50%",
          transform: "translateY(-50%)",
          pointerEvents: "none",
          color: T.textLight,
        }}
      >
        <ChevronDown size={16} strokeWidth={1.8} />
      </div>
    </div>
  </div>
);

/* ─────────────────────────────────────────────
   INFO BADGE COMPONENT
──────────────────────────────────────────────── */
const InfoBadge = ({ children, variant = "blue" }) => {
  const styles =
    variant === "green"
      ? { bg: T.warnBg, border: T.warnBorder, text: T.warnText }
      : { bg: T.infoBg, border: T.infoBorder, text: T.infoText };

  return (
    <div
      style={{
        background: styles.bg,
        border: `1px solid ${styles.border}`,
        borderRadius: 16,
        padding: "12px 16px",
        display: "flex",
        gap: 10,
        alignItems: "flex-start",
      }}
    >
      <Info size={15} strokeWidth={2} color={styles.text} style={{ marginTop: 1, flexShrink: 0 }} />
      <p style={{ fontSize: 13, color: styles.text, lineHeight: 1.6, margin: 0 }}>
        {children}
      </p>
    </div>
  );
};

/* ─────────────────────────────────────────────
   QR CARD COMPONENT
──────────────────────────────────────────────── */
const QRCard = ({ label }) => (
  <div
    style={{
      background: `linear-gradient(135deg, ${T.blue}08, ${T.teal}10)`,
      border: `1px solid ${T.border}`,
      borderRadius: 16,
      padding: "16px 18px",
      display: "flex",
      alignItems: "center",
      gap: 14,
    }}
  >
    <div
      style={{
        width: 52,
        height: 52,
        borderRadius: 12,
        background: T.bgWhite,
        border: `1px solid ${T.border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        boxShadow: "0 2px 8px rgba(0,82,204,0.08)",
      }}
    >
      <QrCode size={26} strokeWidth={1.5} color={T.blue} />
    </div>

    <div>
      <p
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: T.blue,
          margin: "0 0 3px",
        }}
      >
        {label} will be auto-generated
      </p>
      <p style={{ fontSize: 12, color: T.textMuted, margin: 0, lineHeight: 1.5 }}>
        A unique QR identity is assigned upon successful registration and can be used for instant verification.
      </p>
    </div>

    <ShieldCheck
      size={20}
      strokeWidth={1.8}
      color={T.teal}
      style={{ marginLeft: "auto", flexShrink: 0 }}
    />
  </div>
);

/* ─────────────────────────────────────────────
   PATIENT FORM SECTION
──────────────────────────────────────────────── */
const PatientForm = () => {
  const provinces = [
    { value: "", label: "Select Province", disabled: true },
    { value: "western", label: "Western Province" },
    { value: "central", label: "Central Province" },
    { value: "southern", label: "Southern Province" },
    { value: "northern", label: "Northern Province" },
    { value: "eastern", label: "Eastern Province" },
    { value: "nw", label: "North Western Province" },
    { value: "nc", label: "North Central Province" },
    { value: "uva", label: "Uva Province" },
    { value: "sabaragamuwa", label: "Sabaragamuwa Province" },
  ];

  const [province, setProvince] = useState("");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <p style={{ fontSize: 11, fontWeight: 600, color: T.textLight, textTransform: "uppercase", letterSpacing: "0.08em", margin: 0 }}>
          Personal Information
        </p>
        <InputField label="Full Name" icon={User} placeholder="e.g. Kavindu Perera" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14 }}>
          <InputField label="Email Address" icon={Mail} type="email" placeholder="you@email.com" />
          <InputField label="Phone Number" icon={Phone} type="tel" placeholder="+94 77 123 4567" />
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <p style={{ fontSize: 11, fontWeight: 600, color: T.textLight, textTransform: "uppercase", letterSpacing: "0.08em", margin: 0 }}>
          Security
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14 }}>
          <PasswordField label="Password" placeholder="Min. 8 characters" />
          <PasswordField label="Confirm Password" placeholder="Re-enter password" />
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <p style={{ fontSize: 11, fontWeight: 600, color: T.textLight, textTransform: "uppercase", letterSpacing: "0.08em", margin: 0 }}>
          Profile Details
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14 }}>
          <InputField label="Date of Birth" icon={User} type="date" />
          <InputField label="NIC (National ID)" icon={CreditCard} placeholder="e.g. 991234567V" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14 }}>
          <SelectField
            label="Province"
            icon={MapPin}
            options={provinces}
            value={province}
            onChange={(e) => setProvince(e.target.value)}
          />
          <SelectField
            label="District"
            icon={MapPin}
            options={[
              { value: "", label: "Select District", disabled: true },
              { value: "colombo", label: "Colombo" },
              { value: "gampaha", label: "Gampaha" },
              { value: "kalutara", label: "Kalutara" },
            ]}
            value=""
            onChange={() => {}}
          />
        </div>
        <InputField label="Village / Home Address" icon={MapPin} placeholder="e.g. No. 15, Galle Road, Colombo 03" />
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   HOSPITAL FORM SECTION
──────────────────────────────────────────────── */
const HospitalForm = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <p style={{ fontSize: 11, fontWeight: 600, color: T.textLight, textTransform: "uppercase", letterSpacing: "0.08em", margin: 0 }}>
        Institution Details
      </p>
      <InputField label="Hospital / Institute Official Name" icon={Building2} placeholder="e.g. National Hospital of Sri Lanka" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14 }}>
        <InputField label="Corporate Email" icon={Mail} type="email" placeholder="info@hospital.lk" />
        <InputField label="Official Phone Number" icon={Phone} type="tel" placeholder="+94 11 269 1111" />
      </div>
    </div>

    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <p style={{ fontSize: 11, fontWeight: 600, color: T.textLight, textTransform: "uppercase", letterSpacing: "0.08em", margin: 0 }}>
        Security
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14 }}>
        <PasswordField label="Password" placeholder="Min. 8 characters" />
        <PasswordField label="Confirm Password" placeholder="Re-enter password" />
      </div>
    </div>

    <InfoBadge variant="blue">
      <strong>Setup details managed later:</strong> Exact Map Location, Facility Information, and Owner/Admin Details can all be configured from your Hospital Profile Dashboard after registration.
    </InfoBadge>

    <QRCard label="Hospital QR ID" />
  </div>
);

/* ─────────────────────────────────────────────
   DOCTOR FORM SECTION
──────────────────────────────────────────────── */
const DoctorForm = () => {
  const [uniType, setUniType] = useState("local");

  const specializations = [
    { value: "", label: "Select Specialization", disabled: true },
    { value: "general", label: "General Practitioner" },
    { value: "cardiology", label: "Cardiology" },
    { value: "dermatology", label: "Dermatology" },
    { value: "neurology", label: "Neurology" },
    { value: "orthopedics", label: "Orthopedics" },
    { value: "pediatrics", label: "Pediatrics" },
    { value: "psychiatry", label: "Psychiatry" },
    { value: "radiology", label: "Radiology" },
    { value: "surgery", label: "General Surgery" },
    { value: "oncology", label: "Oncology" },
    { value: "gynecology", label: "Gynecology & Obstetrics" },
    { value: "anesthesia", label: "Anesthesiology" },
    { value: "ent", label: "ENT (Ear, Nose & Throat)" },
    { value: "ophthalmology", label: "Ophthalmology" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <p style={{ fontSize: 11, fontWeight: 600, color: T.textLight, textTransform: "uppercase", letterSpacing: "0.08em", margin: 0 }}>
          Personal Information
        </p>
        <InputField label="Full Name" icon={User} placeholder="Dr. Nimal Jayawardena" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14 }}>
          <InputField label="Professional Email" icon={Mail} type="email" placeholder="dr.nimal@clinic.lk" />
          <InputField label="Mobile Number" icon={Phone} type="tel" placeholder="+94 77 890 1234" />
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <p style={{ fontSize: 11, fontWeight: 600, color: T.textLight, textTransform: "uppercase", letterSpacing: "0.08em", margin: 0 }}>
          Security
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14 }}>
          <PasswordField label="Password" placeholder="Min. 8 characters" />
          <PasswordField label="Confirm Password" placeholder="Re-enter password" />
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <p style={{ fontSize: 11, fontWeight: 600, color: T.textLight, textTransform: "uppercase", letterSpacing: "0.08em", margin: 0 }}>
          Medical Credentials
        </p>

        <InputField
          label="Government Doctor ID / SLMC Registration No."
          icon={Clipboard}
          placeholder="e.g. SLMC/2024/12345"
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <label style={{ fontSize: 13, fontWeight: 500, color: T.textMuted }}>
            Graduated University
          </label>

          <div
            style={{
              display: "inline-flex",
              background: T.bgWrapper,
              border: `1px solid ${T.border}`,
              borderRadius: 50,
              padding: 4,
              alignSelf: "flex-start",
              gap: 4,
            }}
          >
            <button
              type="button"
              onClick={() => setUniType("local")}
              style={{
                padding: "6px 16px",
                borderRadius: 50,
                border: "none",
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
                background: uniType === "local" ? T.blue : "transparent",
                color: uniType === "local" ? "#fff" : T.textMuted,
                transition: "all 0.2s ease",
              }}
            >
              <Flag size={13} strokeWidth={2} />
              Sri Lankan
            </button>

            <button
              type="button"
              onClick={() => setUniType("foreign")}
              style={{
                padding: "6px 16px",
                borderRadius: 50,
                border: "none",
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
                background: uniType === "foreign" ? T.blue : "transparent",
                color: uniType === "foreign" ? "#fff" : T.textMuted,
                transition: "all 0.2s ease",
              }}
            >
              <Globe size={13} strokeWidth={2} />
              International
            </button>
          </div>

          <InputField
            icon={GraduationCap}
            placeholder={
              uniType === "local"
                ? "e.g. University of Colombo, Faculty of Medicine"
                : "e.g. University of London, King's College"
            }
          />
        </div>

        <SelectField
          label="Medical Specialization"
          icon={Heart}
          options={specializations}
          value=""
          onChange={() => {}}
        />
      </div>

      <InfoBadge variant="blue">
        <strong>Note:</strong> To maintain seamless workflow execution, you can upload your CV and link with certified medical institutes from your <strong>Doctor Dashboard Profile &amp; Affiliation</strong> sections post-registration.
      </InfoBadge>

      <QRCard label="Doctor QR Identity" />
    </div>
  );
};

/* ─────────────────────────────────────────────
   ROOT SIGNUP PAGE COMPONENT
──────────────────────────────────────────────── */
export default function MediVaultSignup() {
  const navigate = useNavigate(); // 👈 2. useNavigate මෙවලම සක්‍රීය කරන ලදී

  const [activeTab, setActiveTab] = useState("patient");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [submitHover, setSubmitHover] = useState(false);

  const tabs = [
    { id: "patient", label: "Patient", icon: User },
    { id: "hospital", label: "Hospital", icon: Building2 },
    { id: "doctor", label: "Doctor", icon: Stethoscope },
  ];

  // Form එක Submit වෙද්දී Role එක අනුව auto-ලොගින් පිටුවට යැවීම
  const handleSubmit = (e) => {
    e.preventDefault();
    if (termsAccepted) {
      navigate('/login');
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: T.bgWrapper,
        fontFamily:
          "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* HEADER / TOP NAV BAR */}
      <header
        style={{
          background: T.bgWhite,
          borderBottom: `1px solid ${T.border}`,
          padding: "0 24px",
          height: 64,
          display: "flex",
          alignItems: "center",
          position: "sticky",
          top: 0,
          zIndex: 100,
          boxShadow: "0 1px 0 rgba(0,0,0,0.04)",
        }}
      >
        <div
          onClick={() => navigate('/')} // 👈 ලෝගෝ එක ක්ලික් කරොත් මුල් පිටුවට (Home) යයි
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
            cursor: "pointer"
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: `linear-gradient(135deg, ${T.blue}, ${T.teal})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <ShieldCheck size={20} strokeWidth={2} color="#fff" />
          </div>

          <div>
            <span style={{ fontSize: 18, fontWeight: 700, color: T.blue, letterSpacing: "-0.02em" }}>Medi</span>
            <span style={{ fontSize: 18, fontWeight: 700, color: T.teal, letterSpacing: "-0.02em" }}>Vault</span>
          </div>
        </div>

        <span
          style={{
            marginLeft: "auto",
            fontSize: 12,
            color: T.textLight,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <ShieldCheck size={13} strokeWidth={2} />
          Secure Healthcare Platform
        </span>
      </header>

      {/* PAGE BODY */}
      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "40px 16px 60px",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 32, maxWidth: 480 }}>
          <h1
            style={{
              fontSize: "clamp(24px, 5vw, 32px)",
              fontWeight: 700,
              color: T.textDark,
              letterSpacing: "-0.03em",
              margin: "0 0 10px",
              lineHeight: 1.2,
            }}
          >
            Create your <span style={{ color: T.blue }}>MediVault</span> account
          </h1>
          <p style={{ fontSize: 15, color: T.textMuted, margin: 0, lineHeight: 1.6 }}>
            Join thousands of patients, hospitals, and doctors on Sri Lanka's premier healthcare platform.
          </p>
        </div>

        {/* MAIN SIGNUP CARD */}
        <div
          style={{
            background: T.bgWhite,
            borderRadius: 24,
            border: `1px solid ${T.border}`,
            boxShadow: "0 8px 30px rgb(0,0,0,0.04)",
            width: "100%",
            maxWidth: 680,
            padding: "clamp(24px, 5vw, 40px)",
          }}
        >
          {/* 3-WAY ROLE SELECTION TAB BAR */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              background: T.bgWrapper,
              border: `1px solid ${T.border}`,
              borderRadius: 16,
              padding: 4,
              marginBottom: 28,
              gap: 4,
            }}
            role="tablist"
            aria-label="Account type"
          >
            {tabs.map(({ id, label, icon: Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 6,
                    padding: "10px 8px",
                    borderRadius: 12,
                    border: "none",
                    cursor: "pointer",
                    fontSize: "clamp(12px, 2.5vw, 14px)",
                    fontWeight: isActive ? 600 : 500,
                    fontFamily: "inherit",
                    transition: "all 0.22s ease",
                    background: isActive ? T.blue : "transparent",
                    color: isActive ? "#ffffff" : T.textMuted,
                    boxShadow: isActive ? `0 2px 10px ${T.blue}30` : "none",
                    whiteSpace: "nowrap",
                  }}
                >
                  <Icon size={15} strokeWidth={isActive ? 2.2 : 1.8} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          {/* CONDITIONAL FORM RENDERING */}
          {activeTab === "patient" && <PatientForm />}
          {activeTab === "hospital" && <HospitalForm />}
          {activeTab === "doctor" && <DoctorForm />}

          {/* TERMS & CONDITIONS CHECKBOX */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 10,
              marginTop: 24,
              padding: "16px",
              background: termsAccepted ? "#F0FDF4" : T.bgWrapper,
              borderRadius: 14,
              border: `1px solid ${termsAccepted ? T.warnBorder : T.border}`,
              transition: "all 0.2s ease",
              cursor: "pointer",
            }}
            onClick={() => setTermsAccepted((p) => !p)}
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 6,
                border: `2px solid ${termsAccepted ? T.teal : T.border}`,
                background: termsAccepted ? T.teal : T.bgWhite,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                marginTop: 1,
                transition: "all 0.2s ease",
              }}
            >
              {termsAccepted && (
                <svg width="11" height="8" viewBox="0 0 11 8" fill="none">
                  <path d="M1 4L4 7L10 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>

            <p style={{ fontSize: 13, color: T.textMuted, margin: 0, lineHeight: 1.6 }}>
              I agree to MediVault's{" "}
              <span style={{ color: T.blue, fontWeight: 500 }}>Terms of Service</span> and{" "}
              <span style={{ color: T.blue, fontWeight: 500 }}>Privacy Policy</span>. I confirm that the information provided is accurate and complete.
            </p>
          </div>

          {/* MAIN CTA BUTTON linked to login after registration */}
          <button
            type="button"
            onClick={handleSubmit} // 👈 Click කරපු ගමන් ලොගින් පිටුවට auto-රැගෙන යයි
            onMouseEnter={() => setTermsAccepted && setSubmitHover(true)}
            onMouseLeave={() => setSubmitHover(false)}
            style={{
              width: "100%",
              marginTop: 16,
              minHeight: 52,
              borderRadius: 16,
              border: "none",
              cursor: termsAccepted ? "pointer" : "not-allowed",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              fontSize: 15,
              fontWeight: 600,
              fontFamily: "inherit",
              letterSpacing: "-0.01em",
              background: submitHover && termsAccepted ? "#007A96" : T.teal,
              color: "#ffffff",
              opacity: termsAccepted ? 1 : 0.55,
              boxShadow: submitHover && termsAccepted ? `0 8px 24px ${T.teal}50` : "none",
              transition: "all 0.25s ease",
              transform: submitHover && termsAccepted ? "translateY(-1px)" : "translateY(0)",
            }}
          >
            Create Account
            <ArrowRight size={17} strokeWidth={2.2} />
          </button>

          {/* FOOTER LINK TO LOGIN */}
          <p style={{ textAlign: "center", marginTop: 20, fontSize: 14, color: T.textMuted }}>
            Already have an account?{" "}
            <button
              onClick={() => navigate('/login')} // 👈 ලොගින් පිටුවට පාර සකස් කරන ලදී
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
                color: T.blue,
                fontWeight: 600,
                fontFamily: "inherit",
                fontSize: 14,
                textDecoration: "underline",
                transition: "color 0.2s"
              }}
            >
              Log In
            </button>
          </p>
        </div>

        {/* Trust / Security Badges */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 28, justifyContent: "center", maxWidth: 500 }}>
          {[
            { icon: ShieldCheck, text: "256-bit SSL Encryption" },
            { icon: Lock, text: "HIPAA Compliant" },
            { icon: CheckSquare, text: "MOH Sri Lanka Certified" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12, color: T.textMuted, background: T.bgWhite, border: `1px solid ${T.border}`, borderRadius: 50, padding: "6px 14px" }}>
              <Icon size={13} strokeWidth={2} color={T.teal} />
              {text}
            </div>
          ))}
        </div>
      </main>

      {/* SITE FOOTER */}
      <footer style={{ borderTop: `1px solid ${T.border}`, background: T.bgWhite, padding: "16px 24px", textAlign: "center", fontSize: 12, color: T.textLight }}>
        © 2025 MediVault · Secure Healthcare Platform · Sri Lanka
      </footer>
    </div>
  );
}