// ============================================================
// MediVault — Patient Electronic Health Records (EHR) Dashboard
// Premium, Secure, Mobile-First Responsive React Component
// Design System: Blue #0052CC | Teal #00A3C4 | BG #F4F7FE
// ============================================================

import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom"; // 👈 React Router එකතු කරන ලදී (UI වෙනස් නොවේ)
import {
  Home, Search, Calendar, FileHeart, User,
  Lock, Share2, FileText, Download, Copy,
  AlertTriangle, CheckCircle, ChevronDown,
  Loader2, Shield, Clock, Hospital, Pill,
  FlaskConical, Stethoscope, X, ChevronRight,
  Bell, Settings, Eye
} from "lucide-react";

// ─────────────────────────────────────────────────────────────
// MOCK DATA — Patient's full medical record history
// ─────────────────────────────────────────────────────────────
const medicalRecords = [
  {
    id: 1,
    date: "March 14, 2025",
    doctor: "Dr. Ananya Perera",
    specialty: "Pulmonologist",
    hospital: "City Central Hospital",
    hospitalBadge: "CCH",
    diagnosis: "Acute Asthmatic Bronchitis",
    notes: "Patient presented with persistent wheeze and shortness of breath. Spirometry confirmed moderate obstruction. Inhaler technique reviewed and corrected.",
    prescriptions: [
      { drug: "Salbutamol Inhaler", dosage: "100mcg/puff", frequency: "2 puffs QID (4x daily)" },
      { drug: "Prednisolone", dosage: "20mg tablet", frequency: "Once daily for 5 days" },
      { drug: "Montelukast", dosage: "10mg tablet", frequency: "Once nightly" },
    ],
    attachments: [
      { name: "Spirometry Report", type: "PDF", size: "1.2 MB" },
      { name: "Chest X-Ray (PA View)", type: "PDF", size: "3.8 MB" },
    ],
    category: "respiratory",
  },
  {
    id: 2,
    date: "January 08, 2025",
    doctor: "Dr. Roshan Fernando",
    specialty: "General Physician",
    hospital: "Apollo Lifeline Clinic",
    hospitalBadge: "ALC",
    diagnosis: "Type 2 Diabetes Monitoring — Stable",
    notes: "Routine 3-month HbA1c check. Glycaemic control within target range. Dietary counselling provided. No medication changes required.",
    prescriptions: [
      { drug: "Metformin SR", dosage: "1000mg tablet", frequency: "Twice daily with meals" },
      { drug: "Glimepiride", dosage: "2mg tablet", frequency: "Once before breakfast" },
    ],
    attachments: [
      { name: "HbA1c Blood Report — Jan 2025", type: "PDF", size: "0.8 MB" },
      { name: "Fasting Lipid Profile", type: "PDF", size: "0.6 MB" },
      { name: "Urine Microalbumin Test", type: "PDF", size: "0.5 MB" },
    ],
    category: "endocrine",
  },
  {
    id: 3,
    date: "October 22, 2024",
    doctor: "Dr. Priya Raj",
    specialty: "Dermatologist",
    hospital: "Nawaloka Hospitals PLC",
    hospitalBadge: "NHP",
    diagnosis: "Allergic Contact Dermatitis",
    notes: "Localised erythema on forearms. Patch test confirmed nickel sensitivity. Topical corticosteroid prescribed. Patch test report attached for reference.",
    prescriptions: [
      { drug: "Hydrocortisone Cream 1%", dosage: "Topical", frequency: "Apply twice daily for 2 weeks" },
      { drug: "Cetirizine", dosage: "10mg tablet", frequency: "Once nightly for 7 days" },
    ],
    attachments: [
      { name: "Patch Test Results Report", type: "PDF", size: "2.1 MB" },
    ],
    category: "dermatology",
  },
  {
    id: 4,
    date: "July 05, 2024",
    doctor: "Dr. Chamara Wijesinghe",
    specialty: "Cardiologist",
    hospital: "Lanka Hospitals Corporation",
    hospitalBadge: "LHC",
    diagnosis: "Hypertension — Stage 1 (Newly Diagnosed)",
    notes: "BP reading: 148/94 mmHg on two separate occasions. ECG normal. Echo ordered. Lifestyle modification discussed. Antihypertensive therapy initiated.",
    prescriptions: [
      { drug: "Amlodipine", dosage: "5mg tablet", frequency: "Once daily (morning)" },
      { drug: "Losartan", dosage: "50mg tablet", frequency: "Once daily (evening)" },
    ],
    attachments: [
      { name: "12-Lead ECG Report", type: "PDF", size: "1.5 MB" },
      { name: "Echocardiogram — 2D", type: "PDF", size: "5.2 MB" },
      { name: "Full Blood Count (FBC)", type: "PDF", size: "0.7 MB" },
    ],
    category: "cardiology",
  },
];

const categoryColors = {
  respiratory: { border: "#0052CC", bg: "#EBF2FF", text: "#0052CC", label: "Respiratory" },
  endocrine:   { border: "#00A3C4", bg: "#E0F7FB", text: "#007A99", label: "Endocrine" },
  dermatology: { border: "#F6AD55", bg: "#FFF8EE", text: "#C05621", label: "Dermatology" },
  cardiology:  { border: "#E53E3E", bg: "#FFF5F5", text: "#C53030", label: "Cardiology" },
};

const navItems = [
  { id: "home",     label: "Home",        icon: Home,      active: false },
  { id: "find",     label: "Find Doctor", icon: Search,    active: false },
  { id: "bookings", label: "Bookings",    icon: Calendar,  active: false },
  { id: "records",  label: "Records",     icon: FileHeart, active: true  },
  { id: "profile",  label: "Profile",     icon: User,      active: false },
];

const getMonthYear = (dateStr) => {
  const d = new Date(dateStr);
  return { month: d.toLocaleString("default", { month: "short" }).toUpperCase(), day: d.getDate(), year: d.getFullYear() };
};

const PrescriptionRow = ({ drug, dosage, frequency }) => (
  <div style={{
    display: "flex", alignItems: "flex-start", gap: 10,
    padding: "8px 0", borderBottom: "1px solid #F1F5F9",
  }}>
    <div style={{
      width: 28, height: 28, borderRadius: 8, background: "#EBF2FF",
      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1
    }}>
      <Pill size={13} color="#0052CC" />
    </div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontWeight: 600, fontSize: 13, color: "#1E293B", lineHeight: 1.3 }}>{drug}</div>
      <div style={{ fontSize: 11.5, color: "#64748B", marginTop: 2 }}>{dosage} · {frequency}</div>
    </div>
  </div>
);

const AttachmentBadge = ({ name, size }) => (
  <div style={{
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "9px 12px", borderRadius: 12,
    background: "#FFF8F8", border: "1px solid #FED7D7",
    gap: 8, marginTop: 6,
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
      <div style={{
        width: 30, height: 30, borderRadius: 8, background: "#FFF5F5",
        border: "1px solid #FEB2B2", display: "flex", alignItems: "center",
        justifyContent: "center", flexShrink: 0
      }}>
        <FileText size={14} color="#E53E3E" />
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: "#1E293B", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{name}</div>
        <div style={{ fontSize: 11, color: "#94A3B8" }}>{size}</div>
      </div>
    </div>
    <button style={{
      display: "flex", alignItems: "center", gap: 5, padding: "5px 10px",
      borderRadius: 8, border: "1px solid #CBD5E1", background: "white",
      cursor: "pointer", fontSize: 11.5, fontWeight: 600, color: "#475569",
      flexShrink: 0, whiteSpace: "nowrap", transition: "all 0.15s"
    }}
      onMouseEnter={e => { e.currentTarget.style.background = "#F8FAFC"; e.currentTarget.style.borderColor = "#0052CC"; e.currentTarget.style.color = "#0052CC"; }}
      onMouseLeave={e => { e.currentTarget.style.background = "white"; e.currentTarget.style.borderColor = "#CBD5E1"; e.currentTarget.style.color = "#475569"; }}
    >
      <Download size={11} /> Download
    </button>
  </div>
);

const TimelineCard = ({ record, isMobile }) => {
  const [expanded, setExpanded] = useState(!isMobile);
  const colors = categoryColors[record.category] || categoryColors.respiratory;
  const { month, day, year } = getMonthYear(record.date);

  useEffect(() => { setExpanded(!isMobile); }, [isMobile]);

  return (
    <div style={{ display: "flex", gap: isMobile ? 12 : 16, marginBottom: isMobile ? 12 : 20 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
        <div style={{
          width: isMobile ? 44 : 52, background: colors.bg,
          border: `2px solid ${colors.border}`, borderRadius: 12,
          padding: "6px 4px", textAlign: "center", flexShrink: 0,
        }}>
          <div style={{ fontSize: 9.5, fontWeight: 700, color: colors.text, letterSpacing: "0.06em" }}>{month}</div>
          <div style={{ fontSize: isMobile ? 16 : 20, fontWeight: 800, color: colors.text, lineHeight: 1.1 }}>{day}</div>
          <div style={{ fontSize: 9, color: colors.text, opacity: 0.7 }}>{year}</div>
        </div>
        <div style={{ width: 2, flex: 1, background: "#E2E8F0", marginTop: 6, minHeight: 24 }} />
      </div>

      <div style={{
        flex: 1, background: "#FFFFFF", borderRadius: 16,
        border: "1px solid #E2E8F0", overflow: "hidden", minWidth: 0,
        boxShadow: "0 8px 30px rgba(0,0,0,0.03)",
        borderLeft: `3px solid ${colors.border}`,
        marginBottom: 4,
      }}>
        <div
          style={{ padding: isMobile ? "12px 14px" : "14px 18px", cursor: isMobile ? "pointer" : "default" }}
          onClick={() => isMobile && setExpanded(e => !e)}
        >
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <span style={{
                display: "inline-block", padding: "2px 10px", borderRadius: 20,
                background: colors.bg, color: colors.text,
                fontSize: 10.5, fontWeight: 700, letterSpacing: "0.05em",
                marginBottom: 6, border: `1px solid ${colors.border}22`,
              }} type="button">{colors.label}</span>

              <div style={{ fontWeight: 700, fontSize: isMobile ? 14 : 15.5, color: "#1E293B", lineHeight: 1.35, marginBottom: 4 }}>
                {record.diagnosis}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <Stethoscope size={11} color="#64748B" />
                  <span style={{ fontSize: 12, color: "#475569", fontWeight: 600 }}>{record.doctor}</span>
                  <span style={{ fontSize: 11, color: "#94A3B8" }}>· {record.specialty}</span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 3 }}>
                <Hospital size={11} color="#94A3B8" />
                <span style={{ fontSize: 11.5, color: "#64748B" }}>{record.hospital}</span>
              </div>
            </div>

            {isMobile && (
              <div style={{ color: "#94A3B8", paddingTop: 4, transition: "transform 0.2s", transform: expanded ? "rotate(90deg)" : "rotate(0deg)" }}>
                <ChevronRight size={18} />
              </div>
            )}
          </div>
        </div>

        {expanded && (
          <div style={{ padding: isMobile ? "0 14px 14px" : "0 18px 16px" }}>
            {record.notes && (
              <div style={{ padding: "10px 12px", background: "#F8FAFC", borderRadius: 10, marginBottom: 14, fontSize: 12.5, color: "#475569", lineHeight: 1.65, borderLeft: "3px solid #E2E8F0" }}>
                {record.notes}
              </div>
            )}

            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#94A3B8", letterSpacing: "0.08em", marginBottom: 6, textTransform: "uppercase" }}>
                Prescribed Medications
              </div>
              {record.prescriptions.map((rx, i) => (
                <PrescriptionRow key={i} {...rx} />
              ))}
            </div>

            {record.attachments.length > 0 && (
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#94A3B8", letterSpacing: "0.08em", marginBottom: 4, textTransform: "uppercase" }}>
                  Clinical Attachments ({record.attachments.length})
                </div>
                {record.attachments.map((att, i) => (
                  <AttachmentBadge key={i} {...att} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const SecureSharePanel = () => {
  const [shareState, setShareState] = useState("idle");
  const [expiry, setExpiry] = useState("15min");
  const [copied, setCopied] = useState(false);

  const mockUrl = `https://vault.medivault.lk/share/secure/${expiry === "15min" ? "t15m" : "t1h"}/enc-8f3a2c9b1d7e`;

  const handleGenerate = () => {
    setShareState("loading");
    setTimeout(() => setShareState("success"), 1800);
  };

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => { setShareState("idle"); setCopied(false); };

  return (
    <div style={{
      background: "#FFFFFF", borderRadius: 20, border: "1px solid #E2E8F0",
      boxShadow: "0 8px 30px rgba(0,0,0,0.03)", overflow: "hidden", marginBottom: 16,
    }}>
      <div style={{ padding: "16px 18px 0", borderBottom: "1px solid #F1F5F9", paddingBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10, background: "#EBF2FF",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <Lock size={16} color="#0052CC" />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: "#1E293B" }}>Generate Secure Access Link</div>
            <div style={{ fontSize: 11.5, color: "#94A3B8" }}>Encrypted · Time-limited · Audited</div>
          </div>
        </div>
      </div>

      <div style={{ padding: "14px 18px" }}>
        <p style={{ fontSize: 12.5, color: "#64748B", lineHeight: 1.6, marginBottom: 14, marginTop: 0 }}>
          Temporarily share your health history timeline with an external doctor. Generates a fully encrypted, expiring link.
        </p>

        {shareState === "idle" && (
          <>
            <div style={{ marginBottom: 12 }}>
              <label style={{ fontSize: 11, fontWeight: 700, color: "#64748B", letterSpacing: "0.07em", textTransform: "uppercase", display: "block", marginBottom: 6 }}>
                Link Expires In
              </label>
              <div style={{ position: "relative" }}>
                <select
                  value={expiry}
                  onChange={e => setExpiry(e.target.value)}
                  style={{
                    width: "100%", padding: "9px 36px 9px 12px", borderRadius: 10,
                    border: "1px solid #CBD5E1", background: "#F8FAFC",
                    fontSize: 13, fontWeight: 600, color: "#1E293B",
                    appearance: "none", cursor: "pointer", outline: "none"
                  }}
                >
                  <option value="15min">⏱ Expires in 15 Minutes</option>
                  <option value="1hour">⏱ Expires in 1 Hour</option>
                  <option value="24hour">⏱ Expires in 24 Hours</option>
                </select>
                <ChevronDown size={14} color="#94A3B8" style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
              </div>
            </div>

            <button
              onClick={handleGenerate}
              style={{
                width: "100%", padding: "11px 16px", borderRadius: 12,
                background: "#0052CC", border: "none", color: "white",
                fontWeight: 700, fontSize: 13.5, cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                transition: "all 0.15s",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "#003D99"}
              onMouseLeave={e => e.currentTarget.style.background = "#0052CC"}
            >
              <Share2 size={15} /> Generate Secure Share Link
            </button>
          </>
        )}

        {shareState === "loading" && (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <Loader2 size={28} color="#0052CC" style={{ animation: "spin 1s linear infinite" }} />
            <div style={{ fontSize: 13, color: "#64748B", marginTop: 10, fontWeight: 500 }}>Encrypting &amp; generating secure link…</div>
            <div style={{ fontSize: 11.5, color: "#94A3B8", marginTop: 4 }}>AES-256 encryption in progress</div>
          </div>
        )}

        {shareState === "success" && (
          <div>
            <div style={{
              display: "flex", alignItems: "center", gap: 8, padding: "10px 12px",
              background: "#F0FFF4", border: "1px solid #9AE6B4", borderRadius: 10, marginBottom: 12
            }}>
              <CheckCircle size={16} color="#38A169" />
              <span style={{ fontSize: 12.5, color: "#276749", fontWeight: 600 }}>Secure link generated successfully!</span>
            </div>

            <div style={{
              padding: "10px 12px", background: "#F8FAFC", border: "1px solid #E2E8F0",
              borderRadius: 10, marginBottom: 12
            }}>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: "#94A3B8", letterSpacing: "0.06em", marginBottom: 4, textTransform: "uppercase" }}>Encrypted Share URL</div>
              <div style={{ fontSize: 11, color: "#1E293B", fontFamily: "monospace", wordBreak: "break-all", lineHeight: 1.5 }}>{mockUrl}</div>
              <div style={{ fontSize: 10.5, color: "#94A3B8", marginTop: 4 }}>
                <Clock size={10} style={{ verticalAlign: "middle", marginRight: 3 }} />
                Expires in {expiry === "15min" ? "15 minutes" : expiry === "1hour" ? "1 hour" : "24 hours"}
              </div>
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button
                onClick={handleCopy}
                style={{
                  flex: 1, padding: "9px 12px", borderRadius: 10,
                  background: copied ? "#F0FFF4" : "#EBF2FF",
                  border: `1px solid ${copied ? "#9AE6B4" : "#BFD7FF"}`,
                  color: copied ? "#276749" : "#0052CC",
                  fontWeight: 600, fontSize: 12.5, cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                  transition: "all 0.2s"
                }}
              >
                {copied ? <CheckCircle size={13} /> : <Copy size={13} />}
                {copied ? "Copied!" : "Copy Link"}
              </button>
              <button
                onClick={handleReset}
                style={{
                  padding: "9px 12px", borderRadius: 10, background: "white",
                  border: "1px solid #E2E8F0", color: "#64748B",
                  fontWeight: 600, fontSize: 12.5, cursor: "pointer",
                  display: "flex", alignItems: "center", gap: 5, transition: "all 0.15s"
                }}
              >
                <X size={13} /> Reset
              </button>
            </div>
          </div>
        )}
      </div>

      <div style={{ padding: "10px 18px", background: "#F8FAFC", borderTop: "1px solid #F1F5F9" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Shield size={11} color="#94A3B8" />
          <span style={{ fontSize: 11, color: "#94A3B8" }}>All links are access-logged and HIPAA-compliant</span>
        </div>
      </div>
    </div>
  );
};

const AllergyAlertBox = () => (
  <div style={{
    background: "#FFFBEB", border: "1px solid #FBD38D",
    borderRadius: 16, padding: "14px 16px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.03)"
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
      <div style={{
        width: 30, height: 30, borderRadius: 8, background: "#FEF3C7",
        border: "1px solid #F6AD55", display: "flex", alignItems: "center", justifyContent: "center"
      }}>
        <AlertTriangle size={14} color="#B7791F" />
      </div>
      <div>
        <div style={{ fontWeight: 700, fontSize: 13.5, color: "#744210" }}>Medical Risk Alerts</div>
        <div style={{ fontSize: 11, color: "#B7791F" }}>Patient-declared · Verified clinically</div>
      </div>
    </div>

    <div style={{ marginBottom: 10 }}>
      <div style={{ fontSize: 10.5, fontWeight: 700, color: "#B7791F", letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 5 }}>
        Known Allergies
      </div>
      {["Penicillin (Anaphylaxis risk)", "Peanuts (Angioedema)"].map((allergy, i) => (
        <div key={i} style={{
          display: "flex", alignItems: "center", gap: 7, marginBottom: 5,
          padding: "6px 10px", background: "#FEF3C7", borderRadius: 8,
          border: "1px solid #FAD285"
        }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#E53E3E", flexShrink: 0 }} />
          <span style={{ fontSize: 12.5, color: "#744210", fontWeight: 600 }}>{allergy}</span>
        </div>
      ))}
    </div>

    <div>
      <div style={{ fontSize: 10.5, fontWeight: 700, color: "#B7791F", letterSpacing: "0.07em", textTransform: "uppercase", marginBottom: 5 }}>
        Chronic Conditions
      </div>
      {["Asthma (Moderate Persistent)", "Hypertension (Stage 1)", "Type 2 Diabetes"].map((condition, i) => (
        <div key={i} style={{
          display: "flex", alignItems: "center", gap: 7, marginBottom: 5,
          padding: "6px 10px", background: "white", borderRadius: 8,
          border: "1px solid #FBD38D"
        }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#ED8936", flexShrink: 0 }} />
          <span style={{ fontSize: 12.5, color: "#744210" }}>{condition}</span>
        </div>
      ))}
    </div>

    <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px solid #FBD38D", fontSize: 11, color: "#B7791F" }}>
      <Eye size={11} style={{ verticalAlign: "middle", marginRight: 4 }} />
      Always visible to treating physicians via QR
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────
// MAIN APP COMPONENT
// ─────────────────────────────────────────────────────────────
export default function MediVaultEHR() {
  const navigate = useNavigate();

  const [windowWidth, setWindowWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  const isMobile = windowWidth < 640;
  const [searchQuery, setSearchQuery] = useState("");
  const [activeNav, setActiveNav] = useState("records");
  const searchRef = useRef(null);

  const navPaths = {
    home: "/patient/overview",
    find: "/patient/search",
    bookings: "/patient/bookings",
    records: "/patient/records",
    profile: "/patient/profile"
  };

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const filteredRecords = medicalRecords.filter(r => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      r.doctor.toLowerCase().includes(q) ||
      r.hospital.toLowerCase().includes(q) ||
      r.diagnosis.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q)
    );
  });

  // Desktop Sidebar
  const Sidebar = () => (
    <div style={{
      width: 260, flexShrink: 0,
      background: "#FFFFFF", borderRadius: 24, border: "1px solid #E2E8F0",
      boxShadow: "0 8px 30px rgba(0,0,0,0.03)",
      display: "flex", flexDirection: "column",
      height: "calc(100vh - 32px)", position: "sticky", top: 16, overflow: "hidden"
    }}>
      <div style={{ padding: "22px 22px 16px", cursor: "pointer" }} onClick={() => navigate("/")}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 12, background: "#0052CC",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <Shield size={18} color="white" />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 17, color: "#0052CC", letterSpacing: "-0.02em" }}>MediVault</div>
            <div style={{ fontSize: 10.5, color: "#94A3B8", marginTop: -1 }}>Secure Health Platform</div>
          </div>
        </div>
      </div>

      <div style={{ margin: "0 14px 16px", padding: "12px 14px", background: "#F4F7FE", borderRadius: 14, border: "1px solid #E2E8F0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 38, height: 38, borderRadius: "50%", background: "#0052CC",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 700, fontSize: 14, color: "white"
          }}>KP</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 13, color: "#1E293B" }}>Kaveesha Perera</div>
            <div style={{ fontSize: 11, color: "#64748B" }}>DOB: 14 Apr 1989 · F</div>
            <div style={{ fontSize: 10.5, color: "#94A3B8" }}>Patient ID: MV-2024-00741</div>
          </div>
        </div>
      </div>

      <nav style={{ flex: 1, padding: "0 12px" }}>
        <div style={{ fontSize: 10.5, fontWeight: 700, color: "#94A3B8", letterSpacing: "0.08em", padding: "0 10px", marginBottom: 8, textTransform: "uppercase" }}>
          Navigation
        </div>
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = item.id === "records";
          return (
            <div
              key={item.id}
              onClick={() => {
                setActiveNav(item.id);
                navigate(navPaths[item.id]);
              }}
              style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "10px 12px", borderRadius: 12, marginBottom: 4,
                cursor: "pointer", transition: "all 0.15s",
                background: isActive ? "#EBF2FF" : "transparent",
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = "#F8FAFC"; }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = "transparent"; }}
            >
              <div style={{
                width: 32, height: 32, borderRadius: 9,
                background: isActive ? "#0052CC" : "#F1F5F9",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
                <Icon size={15} color={isActive ? "white" : "#64748B"} />
              </div>
              <span style={{
                fontSize: 13.5, fontWeight: isActive ? 700 : 500,
                color: isActive ? "#0052CC" : "#475569",
              }}>{item.label}</span>

              {isActive && (
                <div style={{ marginLeft: "auto", width: 7, height: 7, borderRadius: "50%", background: "#0052CC" }} />
              )}
            </div>
          );
        })}
      </nav>

      <div style={{ padding: "14px 12px", borderTop: "1px solid #F1F5F9" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderRadius: 10, cursor: "pointer", color: "#64748B" }}>
          <Settings size={14} />
          <span style={{ fontSize: 12.5, fontWeight: 500 }}>Settings &amp; Privacy</span>
        </div>
      </div>
    </div>
  );

  // Mobile Bottom Nav Bar
  const BottomNav = () => (
    <div style={{
      position: "fixed", bottom: 0, left: 0, right: 0,
      height: 64, background: "white",
      borderTop: "1px solid #F1F5F9",
      display: "flex", justifyContent: "center", alignItems: "center",
      zIndex: 50,
      boxShadow: "0 -4px 20px rgba(0,0,0,0.05)"
    }}>
      {navItems.map(item => {
        const Icon = item.icon;
        const isActive = item.id === "records";
        return (
          <div
            key={item.id}
            onClick={() => {
              setActiveNav(item.id);
              navigate(navPaths[item.id]);
            }}
            style={{
              display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
              padding: "6px 12px", borderRadius: 12, cursor: "pointer",
              minWidth: 52, transition: "all 0.15s",
            }}
          >
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: isActive ? "#EBF2FF" : "transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.2s"
            }}>
              <Icon size={18} color={isActive ? "#0052CC" : "#94A3B8"} />
            </div>
            <span style={{
              fontSize: 9.5, fontWeight: isActive ? 700 : 500,
              color: isActive ? "#0052CC" : "#94A3B8",
            }}>{item.label}</span>
          </div>
        );
      })}
    </div>
  );

  // Main Workspace
  const MainWorkspace = () => (
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{
        background: "#FFFFFF", borderRadius: isMobile ? 0 : 20,
        border: isMobile ? "none" : "1px solid #E2E8F0",
        boxShadow: isMobile ? "none" : "0 8px 30px rgba(0,0,0,0.03)",
        padding: isMobile ? "14px 16px" : "18px 24px",
        marginBottom: isMobile ? 0 : 18,
        borderBottom: isMobile ? "1px solid #F1F5F9" : "none"
      }}>
        <div style={{ display: "flex", alignItems: isMobile ? "flex-start" : "center", justifyContent: "space-between", flexDirection: isMobile ? "column" : "row", gap: 12 }}>
          <div>
            <h1 style={{ fontWeight: 800, fontSize: isMobile ? 18 : 22, color: "#1E293B", margin: 0, letterSpacing: "-0.025em", lineHeight: 1.25 }}>
              My Electronic Health Vault
              <span style={{ display: "inline-flex", alignItems: "center", marginLeft: 8, padding: "2px 8px", background: "#EBF2FF", color: "#0052CC", borderRadius: 8, fontSize: 10, fontWeight: 700, letterSpacing: "0.05em", verticalAlign: "middle" }}>EHR</span>
            </h1>
            <p style={{ fontSize: isMobile ? 12 : 13, color: "#94A3B8", margin: "4px 0 0", fontWeight: 400 }}>
              Your official, legally-audited clinical records and diagnostic logs.
            </p>
          </div>

          {!isMobile && (
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", background: "#F0FFF4", border: "1px solid #9AE6B4", borderRadius: 20 }}>
                <Shield size={12} color="#38A169" />
                <span style={{ fontSize: 11.5, fontWeight: 700, color: "#276749" }}>Encrypted &amp; Secure</span>
              </div>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "#F8FAFC", border: "1px solid #E2E8F0", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <Bell size={16} color="#64748B" />
              </div>
            </div>
          )}
        </div>

        <div style={{
          display: "flex", alignItems: "center", gap: 10, marginTop: 14,
          padding: "10px 14px", background: "#F8FAFC", border: "1px solid #E2E8F0",
          borderRadius: 14, transition: "border-color 0.15s"
        }}>
          <Search size={16} color="#94A3B8" style={{ flexShrink: 0 }} />
          <input
            ref={searchRef}
            type="text"
            placeholder="Search by doctor, hospital, or condition…  e.g. 'Asthma', 'Nawaloka'"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{
              flex: 1, border: "none", background: "transparent", outline: "none",
              fontSize: 13, color: "#1E293B", fontFamily: "inherit"
            }}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} style={{ border: "none", background: "none", cursor: "pointer", padding: 2, color: "#94A3B8" }}>
              <X size={14} />
            </button>
          )}
        </div>

        {searchQuery && (
          <div style={{ marginTop: 8, fontSize: 12, color: "#64748B" }}>
            Showing <strong>{filteredRecords.length}</strong> of {medicalRecords.length} records
          </div>
        )}
      </div>

      <div style={{
        display: "flex",
        flexDirection: isMobile ? "column" : "row",
        gap: 18,
        alignItems: "flex-start"
      }}>
        <div style={{ flex: isMobile ? "none" : "0 0 63%", width: isMobile ? "100%" : "auto", minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: isMobile ? "14px 16px 10px" : "0 0 14px" }}>
            <div>
              <h2 style={{ fontWeight: 700, fontSize: isMobile ? 15 : 16, color: "#1E293B", margin: 0 }}>
                Clinical History Timeline
              </h2>
              <p style={{ fontSize: 12, color: "#94A3B8", margin: "2px 0 0" }}>
                {filteredRecords.length} verified consultation records
              </p>
            </div>
            <div style={{ padding: "4px 12px", background: "#EBF2FF", borderRadius: 20, fontSize: 12, fontWeight: 700, color: "#0052CC" }}>
              {medicalRecords.length} Total
            </div>
          </div>

          <div style={{ padding: isMobile ? "0 16px" : 0 }}>
            {filteredRecords.length > 0 ? (
              filteredRecords.map(record => (
                <TimelineCard key={record.id} record={record} isMobile={isMobile} />
              ))
            ) : (
              <div style={{
                textAlign: "center", padding: "40px 20px",
                background: "white", borderRadius: 16, border: "1px solid #E2E8F0"
              }}>
                <FlaskConical size={32} color="#CBD5E1" style={{ marginBottom: 12 }} />
                <div style={{ fontSize: 15, fontWeight: 600, color: "#94A3B8" }}>No records match your search</div>
                <div style={{ fontSize: 13, color: "#CBD5E1", marginTop: 6 }}>Try a different keyword</div>
              </div>
            )}
          </div>
        </div>

        <div style={{
          flex: isMobile ? "none" : 1,
          width: isMobile ? "100%" : "auto",
          minWidth: 0,
          position: isMobile ? "relative" : "sticky",
          top: isMobile ? "auto" : 16,
          padding: isMobile ? "0 16px 16px" : 0,
        }}>
          <div style={{ marginBottom: 14, padding: isMobile ? 0 : 0 }}>
            <h2 style={{ fontWeight: 700, fontSize: isMobile ? 15 : 16, color: "#1E293B", margin: 0 }}>
              Quick Health Insights
            </h2>
            <p style={{ fontSize: 12, color: "#94A3B8", margin: "2px 0 0" }}>
              Sharing &amp; critical alerts
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
            {[
              { label: "Total Visits", value: "12", color: "#0052CC", bg: "#EBF2FF" },
              { label: "Active Rx", value: "7", color: "#00A3C4", bg: "#E0F7FB" },
              { label: "Pending Labs", value: "2", color: "#E53E3E", bg: "#FFF5F5" },
              { label: "Last Visit", value: "Mar '25", color: "#744210", bg: "#FFFBEB" },
            ].map((stat, i) => (
              <div key={i} style={{
                padding: "12px 14px", background: stat.bg, borderRadius: 16,
                border: `1px solid ${stat.color}22`
              }}>
                <div style={{ fontSize: 10.5, color: stat.color, fontWeight: 700, opacity: 0.8, textTransform: "uppercase", letterSpacing: "0.05em" }}>{stat.label}</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: stat.color, lineHeight: 1.2, marginTop: 2 }}>{stat.value}</div>
              </div>
            ))}
          </div>

          <SecureSharePanel />
          <AllergyAlertBox />

          <div style={{
            marginTop: 14, padding: "10px 14px", background: "#F8FAFC",
            borderRadius: 12, border: "1px solid #E2E8F0",
            display: "flex", alignItems: "center", gap: 8
          }}>
            <Shield size={13} color="#94A3B8" />
            <span style={{ fontSize: 11, color: "#94A3B8", lineHeight: 1.5 }}>
              All records are encrypted at rest · Last audit: 07 Jun 2025 · Compliant with SLMC &amp; HIPAA standards
            </span>
          </div>
        </div>
      </div>

      {isMobile && <div style={{ height: 80 }} />}
    </div>
  );

  return (
    <div style={{
      minHeight: "100vh", background: "#F4F7FE",
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    }}>
      <div style={{
        display: "flex", gap: 18, maxWidth: 1280,
        margin: "0 auto", padding: isMobile ? 0 : 16,
        alignItems: "flex-start",
      }}>
        {!isMobile && <Sidebar />}
        <MainWorkspace />
      </div>

      {isMobile && <BottomNav />}
    </div>
  );
}