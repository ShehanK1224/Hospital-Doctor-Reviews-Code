import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // 👈 React Router එකතු කරන ලදී
import {
  Home, Search, Calendar, FileHeart, User, Bell,
  QrCode, Heart, Activity, FileText, ChevronRight,
  Clock, MapPin, X, Shield, CheckCircle, Stethoscope
} from "lucide-react";

// ─────────────────────────────────────────────
// DESIGN TOKENS — MediVault Brand System
// ─────────────────────────────────────────────
const BRAND = {
  primary: "#0052CC",       // Primary Blue — nav active, hero accents
  teal: "#00A3C4",          // Accent Teal — positive vitals, success
  amber: "#F59E0B",         // Emergency Amber — critical alerts
  bgWrapper: "#F4F7FE",     // Soft gray-blue page background
  cardBg: "#FFFFFF",        // Main card surface
  softRed: "#FFF0F0",       // Heart rate card tint
  softBlue: "#EFF6FF",      // Blood pressure card tint
  softTeal: "#F0FAFB",      // Lab report card tint
};

// ─────────────────────────────────────────────
// NAV ITEMS — shared between Sidebar & Bottom Nav
// ─────────────────────────────────────────────
const NAV_ITEMS = [
  { id: "home",     label: "Home",           icon: Home },
  { id: "find",     label: "Find Doctor",    icon: Search },
  { id: "bookings", label: "Bookings",       icon: Calendar },
  { id: "records",  label: "Records",        icon: FileHeart },
  { id: "profile",  label: "Profile",        icon: User },
];

// ─────────────────────────────────────────────
// QR CODE SVG MOCKUP — rendered inside the modal
// ─────────────────────────────────────────────
function QRCodeMockup({ size = 180 }) {
  const grid = Array.from({ length: 21 }, (_, r) =>
    Array.from({ length: 21 }, (_, c) => {
      if ((r < 7 && c < 7) || (r < 7 && c > 13) || (r > 13 && c < 7)) {
        if (r === 0 || r === 6 || c === 0 || c === 6) return 1;
        if (r >= 2 && r <= 4 && c >= 2 && c <= 4) return 1;
        if (r >= 2 && r <= 4 && c >= 15 && c <= 17) return 1;
        if (r >= 15 && r <= 17 && c >= 2 && c <= 4) return 1;
        return 0;
      }
      return ((r * 7 + c * 13 + r * c) % 3 === 0) ? 1 : 0;
    })
  );

  const cellSize = size / 21;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {grid.map((row, r) =>
        row.map((cell, c) =>
          cell ? (
            <rect
              key={`${r}-${c}`}
              x={c * cellSize}
              y={r * cellSize}
              width={cellSize - 0.5}
              height={cellSize - 0.5}
              rx="1"
              fill="#0052CC"
            />
          ) : null
        )
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────
// QR IDENTITY MODAL — secure patient pass overlay
// ─────────────────────────────────────────────
function QRModal({ onClose }) {
  const [seconds, setSeconds] = useState(298);

  useEffect(() => {
    const id = setInterval(() => setSeconds(s => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);

  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  const pct = (seconds / 298) * 100;

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 200,
        background: "rgba(0,8,28,0.72)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "1.25rem",
        animation: "fadeIn 0.22s ease",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#FFFFFF",
          borderRadius: "24px",
          padding: "2rem",
          width: "100%",
          maxWidth: "340px",
          boxShadow: "0 32px 80px rgba(0,82,204,0.18)",
          animation: "slideUp 0.28s cubic-bezier(0.16,1,0.3,1)",
          position: "relative",
        }}
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute", top: "1rem", right: "1rem",
            background: "#F4F7FE", border: "none", borderRadius: "50%",
            width: "36px", height: "36px",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", color: "#64748B",
          }}
        >
          <X size={18} />
        </button>

        <div style={{ marginBottom: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
            <Shield size={16} color={BRAND.primary} />
            <span style={{ fontSize: "12px", fontWeight: 600, color: BRAND.primary, letterSpacing: "0.06em", textTransform: "uppercase" }}>
              Encrypted Session Token
            </span>
          </div>
          <p style={{ fontSize: "20px", fontWeight: 700, color: "#0F172A", margin: 0 }}>
            Secure Patient QR Pass
          </p>
          <p style={{ fontSize: "13px", color: "#64748B", margin: "4px 0 0" }}>
            Present to clinic reception for identity verification
          </p>
        </div>

        <div style={{
          display: "flex", justifyContent: "center",
          background: "#F8FAFF",
          borderRadius: "16px",
          border: `2px dashed ${BRAND.primary}30`,
          padding: "1.5rem",
          marginBottom: "1.25rem",
          position: "relative",
        }}>
          <QRCodeMockup size={160} />
          {[{t:0,l:0},{t:0,r:0},{b:0,l:0},{b:0,r:0}].map((pos,i) => (
            <div key={i} style={{
              position: "absolute",
              width: 20, height: 20,
              borderTop: i<2 ? `3px solid ${BRAND.primary}` : "none",
              borderBottom: i>=2 ? `3px solid ${BRAND.primary}` : "none",
              borderLeft: (i===0||i===2) ? `3px solid ${BRAND.primary}` : "none",
              borderRight: (i===1||i===3) ? `3px solid ${BRAND.primary}` : "none",
              ...pos
            }} />
          ))}
        </div>

        <div style={{
          background: "#F4F7FE", borderRadius: "12px", padding: "0.875rem 1rem",
          marginBottom: "1rem",
          display: "flex", justifyContent: "space-between", alignItems: "center",
        }}>
          <div>
            <p style={{ fontSize: "12px", color: "#64748B", margin: 0 }}>Patient ID</p>
            <p style={{ fontSize: "15px", fontWeight: 700, color: "#0F172A", margin: "2px 0 0", fontFamily: "monospace" }}>
              MV-2024-087432
            </p>
          </div>
          <CheckCircle size={22} color={BRAND.teal} />
        </div>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
            <span style={{ fontSize: "12px", color: "#64748B" }}>Token expires in</span>
            <span style={{
              fontSize: "14px", fontWeight: 700,
              color: seconds < 60 ? BRAND.amber : BRAND.primary,
              fontFamily: "monospace",
            }}>
              {mins}:{secs}
            </span>
          </div>
          <div style={{ background: "#E2E8F0", borderRadius: "999px", height: "6px", overflow: "hidden" }}>
            <div style={{
              width: `${pct}%`, height: "100%",
              background: seconds < 60
                ? `linear-gradient(90deg, ${BRAND.amber}, #FDE68A)`
                : `linear-gradient(90deg, ${BRAND.primary}, ${BRAND.teal})`,
              borderRadius: "999px",
              transition: "width 1s linear",
            }} />
          </div>
          <p style={{ fontSize: "11px", color: "#94A3B8", marginTop: "8px", textAlign: "center" }}>
            Auto-refreshes every 5 minutes for security
          </p>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// LEFT SIDEBAR — desktop only, permanent nav
// ─────────────────────────────────────────────
function Sidebar({ active, setActive }) {
  const navigate = useNavigate();

  const navPaths = {
    home: "/patient/overview",
    find: "/patient/search",
    bookings: "/patient/bookings",
    records: "/patient/records",
    profile: "/patient/profile"
  };

  return (
    <aside style={{
      width: "288px",
      minWidth: "288px",
      background: BRAND.cardBg,
      borderRadius: "24px",
      padding: "2rem 1.25rem",
      boxShadow: "0 8px 30px rgba(0,0,0,0.03)",
      border: "1px solid #E8EEF8",
      display: "flex",
      flexDirection: "column",
      gap: "4px",
      height: "fit-content",
      position: "sticky",
      top: "1.5rem",
    }}>
      {/* Logo Click Links to Home */}
      <div onClick={() => navigate("/")} style={{ marginBottom: "2rem", paddingLeft: "0.5rem", cursor: "pointer" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "38px", height: "38px",
            background: `linear-gradient(135deg, ${BRAND.primary}, ${BRAND.teal})`,
            borderRadius: "10px",
            display: "flex", alignItems: "center", justifyContent: "center", // 👈 Fixed Typo
          }}>
            <Stethoscope size={20} color="white" />
          </div>
          <div>
            <p style={{ fontWeight: 800, fontSize: "18px", color: "#0F172A", margin: 0, letterSpacing: "-0.03em" }}>
              MediVault
            </p>
            <p style={{ fontSize: "11px", color: "#94A3B8", margin: 0 }}>Patient Portal</p>
          </div>
        </div>
      </div>

      {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => {
              setActive(id);
              navigate(navPaths[id]);
            }}
            style={{
              display: "flex", alignItems: "center", gap: "12px",
              padding: "0.75rem 1rem",
              borderRadius: "14px",
              border: "none",
              cursor: "pointer",
              background: isActive ? `${BRAND.primary}12` : "transparent",
              color: isActive ? BRAND.primary : "#64748B",
              fontWeight: isActive ? 600 : 400,
              fontSize: "14px",
              textAlign: "left",
              transition: "all 0.15s ease",
              width: "100%",
            }}
          >
            <span style={{
              width: "34px", height: "34px",
              borderRadius: "10px",
              background: isActive ? `${BRAND.primary}18` : "transparent",
              display: "flex", alignItems: "center", justifyContent: "center", // 👈 Fixed Typo
              flexShrink: 0,
            }}>
              <Icon size={18} />
            </span>
            {label}
            {isActive && (
              <ChevronRight size={14} style={{ marginLeft: "auto", opacity: 0.6 }} />
            )}
          </button>
        );
      })}

      <div style={{
        marginTop: "auto", paddingTop: "2rem",
        background: `linear-gradient(135deg, ${BRAND.primary}08, ${BRAND.teal}10)`,
        borderRadius: "16px",
        padding: "1.25rem",
        border: `1px solid ${BRAND.primary}14`,
      }}>
        <p style={{ fontSize: "12px", color: BRAND.primary, fontWeight: 600, margin: "0 0 4px" }}>
          HEALTH SCORE
        </p>
        <p style={{ fontSize: "28px", fontWeight: 800, color: "#0F172A", margin: "0 0 8px", letterSpacing: "-0.04em" }}>
          86<span style={{ fontSize: "14px", color: "#64748B", fontWeight: 400 }}>/100</span>
        </p>
        <div style={{ background: "#E2E8F0", borderRadius: "999px", height: "5px", overflow: "hidden" }}>
          <div style={{
            width: "86%", height: "100%",
            background: `linear-gradient(90deg, ${BRAND.primary}, ${BRAND.teal})`,
            borderRadius: "999px",
          }} />
        </div>
        <p style={{ fontSize: "11px", color: "#94A3B8", margin: "8px 0 0" }}>
          Good — keep up the routine!
        </p>
      </div>
    </aside>
  );
}

// ─────────────────────────────────────────────
// BOTTOM NAV BAR — mobile only, fixed to bottom
// ─────────────────────────────────────────────
function BottomNav({ active, setActive }) {
  const navigate = useNavigate();

  const navPaths = {
    home: "/patient/overview",
    find: "/patient/search",
    bookings: "/patient/bookings",
    records: "/patient/records",
    profile: "/patient/profile"
  };

  return (
    <nav style={{
      position: "fixed", bottom: 0, left: 0, right: 0,
      height: "64px",
      background: "rgba(255,255,255,0.96)",
      backdropFilter: "blur(12px)",
      borderTop: "1px solid #E8EEF8",
      display: "flex", justifyContent: "space-around", alignItems: "center",
      zIndex: 100,
      padding: "0 0.25rem",
    }}>
      {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => {
              setActive(id);
              navigate(navPaths[id]);
            }}
            style={{
              display: "flex", flexDirection: "column", alignItems: "center", gap: "3px",
              background: "none", border: "none",
              color: isActive ? BRAND.primary : "#94A3B8",
              cursor: "pointer",
              padding: "0.5rem 0.75rem",
              borderRadius: "12px",
              minHeight: "48px",
              minWidth: "48px",
              transition: "all 0.15s ease",
            }}
          >
            <span style={{
              width: "32px", height: "32px",
              background: isActive ? `${BRAND.primary}15` : "transparent",
              borderRadius: "10px",
              display: "flex", alignItems: "center", justifyContent: "center", // 👈 Fixed Typo
              transition: "background 0.15s ease",
            }}>
              <Icon size={20} />
            </span>
            <span style={{ fontSize: "10px", fontWeight: isActive ? 600 : 400 }}>
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

// ─────────────────────────────────────────────
// GREETING SECTION — personalized welcome row
// ─────────────────────────────────────────────
function GreetingSection() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";
  const today = new Date().toLocaleDateString("en-LK", {
    weekday: "long", month: "long", day: "numeric"
  });

  return (
    <div style={{
      display: "flex", justifyContent: "space-between", alignItems: "flex-start",
      marginBottom: "1.5rem",
    }}>
      <div>
        <p style={{ fontSize: "13px", color: "#64748B", margin: "0 0 4px" }}>{today}</p>
        <h1 style={{
          fontSize: "clamp(22px, 5vw, 28px)",
          fontWeight: 800, color: "#0F172A",
          margin: 0, letterSpacing: "-0.04em",
          lineHeight: 1.15,
        }}>
          {greeting}, Kamal 👋
        </h1>
        <p style={{ fontSize: "13px", color: "#64748B", margin: "6px 0 0" }}>
          Your health summary is ready to review.
        </p>
      </div>

      <button style={{
        position: "relative",
        background: BRAND.cardBg, border: "1px solid #E8EEF8",
        borderRadius: "14px", width: "48px", height: "48px",
        display: "flex", alignItems: "center", justifyContent: "center", // 👈 Fixed Typo
        cursor: "pointer", flexShrink: 0, marginLeft: "1rem",
        boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
      }}>
        <Bell size={20} color="#475569" />
        <span style={{
          position: "absolute", top: "-4px", right: "-4px",
          background: BRAND.amber,
          color: "#FFFFFF",
          fontSize: "10px", fontWeight: 700,
          width: "18px", height: "18px",
          borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
          border: "2px solid #F4F7FE",
        }}>3</span>
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────
// QR ID ACCESS CARD — mini preview + modal trigger
// ─────────────────────────────────────────────
function QRIdentityCard({ onOpen }) {
  return (
    <div style={{
      background: `linear-gradient(135deg, ${BRAND.primary}, #0066FF)`,
      borderRadius: "20px",
      padding: "1.5rem",
      display: "flex", alignItems: "center", gap: "1rem",
      boxShadow: "0 8px 30px rgba(0,82,204,0.22)",
      marginBottom: "1rem",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", top: "-30px", right: "-30px",
        width: "140px", height: "140px",
        borderRadius: "50%",
        background: "rgba(255,255,255,0.06)",
      }} />
      <div style={{
        position: "absolute", bottom: "-20px", left: "100px",
        width: "80px", height: "80px",
        borderRadius: "50%",
        background: "rgba(255,255,255,0.04)",
      }} />

      <div style={{
        background: "rgba(255,255,255,0.15)",
        borderRadius: "12px",
        padding: "8px",
        backdropFilter: "blur(4px)",
        border: "1px solid rgba(255,255,255,0.2)",
        flexShrink: 0,
      }}>
        <svg width="52" height="52" viewBox="0 0 52 52">
          {[0,1,2,3,4,5,6].map(r => [0,1,2,3,4,5,6].map(c => {
            const edge = r===0||r===6||c===0||c===6;
            const center = r>=2&&r<=4&&c>=2&&c<=4;
            return (edge||center) ? (
              <rect key={`${r}-${c}`} x={c*7+0.5} y={r*7+0.5} width="6" height="6" rx="1" fill="white" />
            ) : null;
          }))}
        </svg>
      </div>

      <div style={{ flex: 1 }}>
        <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.65)", margin: "0 0 2px", fontWeight: 500 }}>
          Digital Patient Identity
        </p>
        <p style={{ fontSize: "16px", fontWeight: 700, color: "white", margin: "0 0 4px" }}>
          Kamal Perera
        </p>
        <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.55)", margin: 0, fontFamily: "monospace" }}>
          MV-2024-087432
        </p>
      </div>

      <button
        onClick={onOpen}
        style={{
          background: "rgba(255,255,255,0.18)",
          border: "1px solid rgba(255,255,255,0.3)",
          borderRadius: "12px",
          color: "white",
          padding: "0.625rem 1rem",
          fontSize: "13px", fontWeight: 600,
          cursor: "pointer",
          display: "flex", alignItems: "center", gap: "6px",
          flexShrink: 0,
          backdropFilter: "blur(8px)",
          whiteSpace: "nowrap",
          transition: "all 0.15s ease",
        }}
      >
        <QrCode size={15} />
        View QR
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────
// APPOINTMENT TRACKING CARD — live token counter
// ─────────────────────────────────────────────
function AppointmentCard() {
  const [currentToken, setCurrentToken] = useState(8);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrentToken(t => (t < 11 ? t : t));
    }, 15000);
    return () => clearInterval(id);
  }, []);

  const myToken = 12;
  const tokensAway = myToken - currentToken;

  return (
    <div style={{
      background: BRAND.cardBg,
      borderRadius: "20px",
      border: "1px solid #E8EEF8",
      boxShadow: "0 8px 30px rgba(0,0,0,0.03)",
      padding: "1.5rem",
      marginBottom: "1rem",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
        <div>
          <p style={{ fontSize: "11px", fontWeight: 600, color: BRAND.teal, letterSpacing: "0.06em", textTransform: "uppercase", margin: "0 0 2px" }}>
            NEXT SCHEDULED CONSULTATION
          </p>
          <h2 style={{ fontSize: "17px", fontWeight: 700, color: "#0F172A", margin: 0 }}>
            Today's Appointment
          </h2>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span style={{
            width: "8px", height: "8px", borderRadius: "50%",
            background: BRAND.teal,
            boxShadow: `0 0 0 4px ${BRAND.teal}25`,
            animation: "pulse 2s infinite",
          }} />
          <span style={{ fontSize: "12px", color: BRAND.teal, fontWeight: 600 }}>Live</span>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "1.25rem" }}>
        <div style={{
          width: "56px", height: "56px",
          borderRadius: "16px",
          background: `linear-gradient(135deg, ${BRAND.primary}18, ${BRAND.teal}18)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "20px", flexShrink: 0,
          border: `2px solid ${BRAND.primary}15`,
        }}>
          🩺
        </div>
        <div style={{ flex: 1 }}>
          <p style={{ fontWeight: 700, fontSize: "16px", color: "#0F172A", margin: 0 }}>
            Dr. Kasun Alwis
          </p>
          <p style={{ fontSize: "13px", color: "#64748B", margin: "2px 0 0" }}>
            Cardiologist · MBBS, MD (Cardiology)
          </p>
        </div>
        <span style={{
          background: `${BRAND.primary}10`,
          color: BRAND.primary,
          fontSize: "11px", fontWeight: 700,
          padding: "4px 10px", borderRadius: "999px",
          letterSpacing: "0.04em",
        }}>
          CONFIRMED
        </span>
      </div>

      <div style={{
        display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: "8px", marginBottom: "1.25rem",
      }}>
        <div style={{
          background: "#F8FAFF", borderRadius: "12px", padding: "0.875rem",
          display: "flex", alignItems: "flex-start", gap: "8px",
        }}>
          <MapPin size={15} color={BRAND.primary} style={{ marginTop: "1px", flexShrink: 0 }} />
          <div>
            <p style={{ fontSize: "10px", color: "#94A3B8", margin: "0 0 2px", fontWeight: 600 }}>VENUE</p>
            <p style={{ fontSize: "13px", fontWeight: 600, color: "#0F172A", margin: 0, lineHeight: 1.3 }}>
              City Central Hospital
            </p>
          </div>
        </div>
        <div style={{
          background: "#F8FAFF", borderRadius: "12px", padding: "0.875rem",
          display: "flex", alignItems: "flex-start", gap: "8px",
        }}>
          <Clock size={15} color={BRAND.primary} style={{ marginTop: "1px", flexShrink: 0 }} />
          <div>
            <p style={{ fontSize: "10px", color: "#94A3B8", margin: "0 0 2px", fontWeight: 600 }}>TIME WINDOW</p>
            <p style={{ fontSize: "13px", fontWeight: 600, color: "#0F172A", margin: 0 }}>
              10:00 – 12:00 PM
            </p>
          </div>
        </div>
      </div>

      <div style={{
        background: `linear-gradient(135deg, ${BRAND.teal}12, ${BRAND.primary}10)`,
        borderRadius: "14px",
        padding: "1rem 1.25rem",
        border: `1px solid ${BRAND.teal}25`,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <p style={{ fontSize: "11px", color: "#64748B", margin: "0 0 4px" }}>Token Queue Status</p>
          <p style={{ fontSize: "13px", fontWeight: 600, color: "#0F172A", margin: 0 }}>
            Currently serving:{" "}
            <span style={{ color: BRAND.teal, fontSize: "16px", fontWeight: 800, fontFamily: "monospace" }}>
              Token {String(currentToken).padStart(2, "0")}
            </span>
          </p>
        </div>
        <div style={{ textAlign: "right" }}>
          <p style={{ fontSize: "10px", color: "#94A3B8", margin: "0 0 2px" }}>YOUR TOKEN</p>
          <p style={{
            fontSize: "28px", fontWeight: 900, color: BRAND.primary,
            margin: 0, fontFamily: "monospace", letterSpacing: "-0.04em",
          }}>
            {String(myToken).padStart(2, "0")}
          </p>
          <p style={{ fontSize: "11px", color: BRAND.amber, fontWeight: 600, margin: "2px 0 0" }}>
            {tokensAway} tokens away
          </p>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// VITALS HEALTH METRICS SECTION
// ─────────────────────────────────────────────
function VitalsSection() {
  const navigate = useNavigate();

  const vitals = [
    {
      icon: Heart,
      iconColor: "#EF4444",
      bgColor: BRAND.softRed,
      borderColor: "#FCA5A520",
      label: "Heart Rate",
      value: "72",
      unit: "BPM",
      status: "Normal",
      statusColor: "#16A34A",
      statusBg: "#F0FDF4",
    },
    {
      icon: Activity,
      iconColor: BRAND.primary,
      bgColor: BRAND.softBlue,
      borderColor: `${BRAND.primary}15`,
      label: "Blood Pressure",
      value: "120/80",
      unit: "mmHg",
      status: "Optimal",
      statusColor: BRAND.primary,
      statusBg: `${BRAND.primary}10`,
    },
    {
      icon: FileText,
      iconColor: BRAND.teal,
      bgColor: BRAND.softTeal,
      borderColor: `${BRAND.teal}18`,
      label: "Lab Reports",
      value: "2",
      unit: "New",
      status: "View Updates",
      statusColor: BRAND.teal,
      statusBg: `${BRAND.teal}10`,
    },
  ];

  return (
    <div style={{
      background: BRAND.cardBg,
      borderRadius: "20px",
      border: "1px solid #E8EEF8",
      boxShadow: "0 8px 30px rgba(0,0,0,0.03)",
      padding: "1.5rem",
    }}>
      <div style={{ marginBottom: "1.25rem" }}>
        <p style={{ fontSize: "11px", fontWeight: 600, color: BRAND.primary, letterSpacing: "0.06em", textTransform: "uppercase", margin: "0 0 2px" }}>
          MY HEALTH CORE VITALS
        </p>
        <h2 style={{ fontSize: "17px", fontWeight: 700, color: "#0F172A", margin: "0 0 4px" }}>
          Real-Time Health Metrics
        </h2>
        <p style={{ fontSize: "12px", color: "#94A3B8", margin: 0 }}>
          Synced from latest electronic health records
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "12px",
      }}>
        {vitals.map(({ icon: Icon, iconColor, bgColor, borderColor, label, value, unit, status, statusColor, statusBg }) => (
          <div
            key={label}
            onClick={() => {
              if (label === "Lab Reports") {
                navigate("/patient/records");
              }
            }}
            style={{
              background: bgColor,
              borderRadius: "16px",
              border: `1px solid ${borderColor}`,
              padding: "1.25rem 1rem",
              display: "flex", flexDirection: "column", gap: "0.75rem",
              cursor: "pointer",
              transition: "transform 0.15s ease, box-shadow 0.15s ease",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.07)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div style={{
              width: "38px", height: "38px",
              background: "rgba(255,255,255,0.8)",
              borderRadius: "12px",
              display: "flex", alignItems: "center", justifyContent: "center", // 👈 Fixed Typo
              boxShadow: `0 2px 8px ${iconColor}20`,
            }}>
              <Icon size={20} color={iconColor} />
            </div>

            <div>
              <p style={{ fontSize: "11px", color: "#64748B", fontWeight: 600, margin: "0 0 4px", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                {label}
              </p>
              <p style={{
                fontSize: "clamp(18px, 3.5vw, 26px)",
                fontWeight: 800,
                color: "#0F172A",
                margin: 0,
                letterSpacing: "-0.04em",
                lineHeight: 1,
              }}>
                {value}
                <span style={{ fontSize: "12px", fontWeight: 400, color: "#94A3B8", marginLeft: "3px" }}>
                  {unit}
                </span>
              </p>
            </div>

            <span style={{
              background: statusBg,
              color: statusColor,
              fontSize: "11px", fontWeight: 700,
              padding: "4px 10px",
              borderRadius: "999px",
              width: "fit-content",
              letterSpacing: "0.02em",
            }}>
              {status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN DASHBOARD APP COMPONENT
// ─────────────────────────────────────────────
export default function MediVaultDashboard() {
  const [activeNav, setActiveNav] = useState("home");
  const [showQR, setShowQR] = useState(false);
  const navigate = useNavigate();

  return (
    <div style={{ background: BRAND.bgWrapper, minHeight: "100vh", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap');
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(24px) } to { opacity: 1; transform: translateY(0) } }
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 0 4px rgba(0,163,196,0.25); }
          50% { box-shadow: 0 0 0 8px rgba(0,163,196,0.1); }
        }

        .dashboard-wrapper {
          display: flex;
          gap: 1.5rem;
          padding: 1.5rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .sidebar-col { display: flex; }
        .main-col { flex: 1; min-width: 0; padding-bottom: 1.5rem; }
        .bottom-nav-bar { display: none; }

        @media (max-width: 640px) {
          .dashboard-wrapper {
            flex-direction: column;
            padding: 1rem;
            padding-bottom: calc(64px + 1rem);
          }
          .sidebar-col { display: none; }
          .bottom-nav-bar { display: flex !important; }
          .vitals-grid { grid-template-columns: 1fr !important; gap: 8px !important; }
        }

        @media (min-width: 641px) and (max-width: 900px) {
          .dashboard-wrapper { padding: 1rem; }
          .sidebar-col { display: none; }
          .bottom-nav-bar { display: flex !important; }
          .dashboard-wrapper { padding-bottom: calc(64px + 1rem); }
        }
      `}</style>

      <div className="dashboard-wrapper">
        <div className="sidebar-col">
          <Sidebar active={activeNav} setActive={setActiveNav} />
        </div>

        <main className="main-col">
          <GreetingSection />
          <QRIdentityCard onOpen={() => setShowQR(true)} />
          <AppointmentCard />
          <VitalsSection />
        </main>
      </div>

      <div className="bottom-nav-bar">
        <BottomNav active={activeNav} setActive={setActiveNav} />
      </div>

      {showQR && <QRModal onClose={() => setShowQR(false)} />}
    </div>
  );
}