import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // 👈 React Router එකතු කරන ලදී (UI වෙනස් නොවේ)
import {
  ShieldAlert,
  CheckCircle,
  Activity,
  PhoneCall,
  Phone,
  HeartHandshake,
  AlertTriangle,
  Pill,
  Clock,
  MapPin,
  Droplets,
  User,
  Heart,
  Stethoscope,
  Siren,
  BadgeCheck,
  ArrowRight,
} from "lucide-react";

/* =======================================================================
   MEDIVAULT — EMERGENCY QUICK VIEW / PUBLIC SCAN PAGE
   -----------------------------------------------------------------------
   This page is 100% PUBLIC-FACING and requires ZERO authentication.
   Design tokens used:
     - Emergency Red:   #E53E3E
     - Deep Navy:       #0A192F
     - Accent Teal:     #00A3C4
     - Soft Gray-Blue:  #F4F7FE
     - Pure White:      #FFFFFF
   ======================================================================= */

const FontInjector = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;600;700;800;900&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);
  return null;
};

const PATIENT = {
  name: "Kamal Perera",
  age: 34,
  gender: "Male",
  bloodType: "O+",
  nationalId: "KP-9482-SL",
  verified: true,
  photo: null,
  lastUpdated: "2025-11-14",
  location: "Colombo, Sri Lanka",
  allergies: ["Penicillin", "Peanuts", "Sulfa Drugs"],
  conditions: [
    { label: "Chronic Asthma", note: "Carries Salbutamol Inhaler at all times" },
    { label: "Mild Hypertension", note: "On daily medication" },
  ],
  medications: [
    { name: "Salbutamol Inhaler", dose: "100mcg", freq: "As needed (PRN)" },
    { name: "Amlodipine", dose: "5mg", freq: "Once daily (morning)" },
    { name: "Aspirin", dose: "75mg", freq: "Once daily (with food)" },
  ],
  contacts: [
    {
      id: 1,
      relation: "Wife",
      name: "Nisha Perera",
      phone: "+94 77 123 4567",
      dialCode: "tel:+94771234567",
      priority: "PRIMARY",
    },
    {
      id: 2,
      relation: "Brother",
      name: "Ruwan Perera",
      phone: "+94 71 987 6543",
      dialCode: "tel:+94719876543",
      priority: "SECONDARY",
    },
  ],
};

const PulseRing = () => (
  <span
    className="absolute inset-0 rounded-full animate-ping opacity-20"
    style={{ backgroundColor: "#E53E3E" }}
  />
);

const VerifiedBadge = () => (
  <span
    className="absolute -bottom-1 -right-1 flex items-center gap-1 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg"
    style={{ backgroundColor: "#00A3C4" }}
    title="MediVault Verified Citizen Record"
  >
    <BadgeCheck size={10} />
    VERIFIED
  </span>
);

const SectionHeader = ({ icon: Icon, title, sub, color = "#E53E3E" }) => (
  <div className="mb-4">
    <div className="flex items-center gap-2 mb-1">
      <span
        className="p-1.5 rounded-lg"
        style={{ backgroundColor: `${color}15`, color }}
      >
        <Icon size={18} strokeWidth={2.5} />
      </span>
      <h2
        className="text-base font-extrabold tracking-wide uppercase"
        style={{ color: "#0A192F", fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.06em" }}
      >
        {title}
      </h2>
    </div>
    {sub && (
      <p className="text-xs text-slate-500 ml-9 font-medium">{sub}</p>
    )}
  </div>
);

const AllergyWarningCard = ({ allergies }) => (
  <div className="bg-amber-50 border-2 border-amber-300 p-4 rounded-2xl mb-3 relative overflow-hidden">
    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-amber-400 rounded-l-2xl" />
    <div className="flex items-start gap-3 pl-2">
      <span className="p-2 bg-amber-100 rounded-xl mt-0.5 shrink-0">
        <AlertTriangle size={20} className="text-amber-600" strokeWidth={2.5} />
      </span>
      <div>
        <p
          className="text-amber-800 font-black text-sm uppercase tracking-wider mb-2"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          ⚠ SEVERE ALLERGY ALERT — DO NOT ADMINISTER
        </p>
        <div className="flex flex-wrap gap-2">
          {allergies.map((a) => (
            <span
              key={a}
              className="bg-amber-200 text-amber-900 font-extrabold text-sm px-3 py-1 rounded-xl border border-amber-300"
            >
              {a.toUpperCase()}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const ConditionCard = ({ condition }) => (
  <div className="bg-rose-50 border border-rose-200 p-4 rounded-2xl mb-3 flex items-start gap-3">
    <span className="p-2 bg-rose-100 rounded-xl shrink-0 mt-0.5">
      <Heart size={18} className="text-rose-500" strokeWidth={2.5} />
    </span>
    <div>
      <p
        className="font-extrabold text-rose-800 text-sm"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {condition.label.toUpperCase()}
      </p>
      <p className="text-rose-600 text-xs mt-0.5 font-medium">{condition.note}</p>
    </div>
  </div>
);

const MedicationRow = ({ med, isLast }) => (
  <div
    className={`flex items-center gap-3 py-3 ${!isLast ? "border-b border-slate-100" : ""}`}
  >
    <span className="p-1.5 bg-blue-50 rounded-lg shrink-0">
      <Pill size={15} className="text-blue-500" strokeWidth={2} />
    </span>
    <div className="flex-1 min-w-0">
      <p
        className="font-bold text-slate-800 text-sm truncate"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {med.name}
      </p>
      <p className="text-xs text-slate-500 font-medium">
        {med.dose} · {med.freq}
      </p>
    </div>
  </div>
);

const GuardianCard = ({ contact, index }) => {
  const isPrimary = contact.priority === "PRIMARY";

  return (
    <div
      className={`bg-white rounded-2xl p-4 mb-3 shadow-sm border ${
        isPrimary ? "border-l-4 border-l-red-400 border-slate-100" : "border-slate-100"
      } relative overflow-hidden`}
    >
      {isPrimary && (
        <span
          className="absolute top-3 right-3 text-[10px] font-black px-2 py-0.5 rounded-full text-white"
          style={{ backgroundColor: "#E53E3E" }}
        >
          PRIMARY
        </span>
      )}

      <div className="flex items-center gap-3 mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-white text-sm shrink-0"
          style={{ backgroundColor: isPrimary ? "#0A192F" : "#475569" }}
        >
          {contact.name.split(" ").map((n) => n[0]).join("")}
        </div>
        <div>
          <p
            className="font-extrabold text-slate-800 text-sm"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            {contact.name}
          </p>
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wide">
            {contact.relation} · {contact.phone}
          </p>
        </div>
      </div>

      <a
        href={contact.dialCode}
        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-white font-black text-sm tracking-wide transition-transform active:scale-95 select-none"
        style={{ backgroundColor: isPrimary ? "#E53E3E" : "#0A192F" }}
        aria-label={`Call ${contact.name}`}
      >
        <Phone size={16} strokeWidth={2.5} />
        {isPrimary ? "Call Guardian Now" : "Call Backup Guardian"}
        <ArrowRight size={14} strokeWidth={2.5} />
      </a>
    </div>
  );
};

const NationalEmergencyPanel = () => (
  <div
    className="rounded-3xl p-5 mt-4 text-white relative overflow-hidden"
    style={{
      background: "linear-gradient(135deg, #E53E3E 0%, #C53030 100%)",
    }}
  >
    <div
      className="absolute -top-6 -right-6 w-28 h-28 rounded-full opacity-10"
      style={{ backgroundColor: "#fff" }}
    />
    <div
      className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full opacity-10"
      style={{ backgroundColor: "#fff" }}
    />

    <div className="relative z-10">
      <div className="flex items-center gap-2 mb-1">
        <HeartHandshake size={20} strokeWidth={2.5} />
        <span
          className="font-black text-sm uppercase tracking-wider"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          National Emergency Services
        </span>
      </div>
      <p className="text-red-100 text-xs mb-4 font-medium">
        Sri Lanka National Ambulance Helpline · Available 24/7
      </p>

      <a
        href="tel:1990"
        className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl font-black text-base tracking-wide transition-transform active:scale-95 select-none"
        style={{ backgroundColor: "rgba(255,255,255,0.15)", border: "2px solid rgba(255,255,255,0.4)" }}
        aria-label="Call National Ambulance Helpline 1990"
      >
        <Siren size={18} strokeWidth={2.5} />
        Call Ambulance — 1990
        <ArrowRight size={16} strokeWidth={2.5} />
      </a>
    </div>
  </div>
);

const VerificationFooter = ({ lastUpdated }) => (
  <footer className="mt-8 text-center pb-8">
    <div
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-xs font-bold mb-3"
      style={{ backgroundColor: "#00A3C4" }}
    >
      <CheckCircle size={13} strokeWidth={2.5} />
      MediVault Secured Record · Digitally Verified
    </div>

    <p className="text-slate-400 text-xs font-medium">
      Last synchronized:{" "}
      <span className="text-slate-600 font-bold">{lastUpdated}</span>
    </p>
    <p className="text-slate-400 text-[11px] mt-1">
      This page is read-only. No personal login is required to view emergency data.
    </p>
    <p className="text-slate-400 text-[11px] mt-3">
      © 2025 MediVault — Emergency Medical Identity Platform
    </p>
  </footer>
);

export default function MediVaultEmergencyPage() {
  const navigate = useNavigate(); // 👈 useNavigate සක්‍රීය කරන ලදී
  const [callState, setCallState] = useState(null);

  return (
    <div
      className="min-h-screen w-full"
      style={{
        backgroundColor: "#F4F7FE",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <FontInjector />

      {/* ── TOP EMERGENCY STATUS BANNER (Linked to 1HomePage via click) ── */}
      <header
        onClick={() => navigate("/")} // 👈 ක්ලික් කළ විට ප්‍රධාන මුල් පිටුවට ගමන් කරයි
        className="w-full px-4 py-4 shadow-lg sticky top-0 z-50 cursor-pointer"
        style={{ backgroundColor: "#E53E3E" }}
        role="banner"
        aria-label="Emergency Medical Profile Header"
      >
        <div className="max-w-3xl mx-auto flex items-center justify-center gap-3">
          <ShieldAlert
            size={24}
            className="text-white animate-pulse shrink-0"
            strokeWidth={2.5}
          />
          <span
            className="text-white font-black text-sm sm:text-base text-center leading-tight tracking-wide uppercase"
            style={{ fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.04em" }}
          >
            Critical Medical Emergency Profile — MediVault Secured
          </span>
        </div>
      </header>

      {/* ── MAIN CONTENT CONTAINER ── */}
      <main className="max-w-3xl mx-auto px-4 pt-5 pb-0">

        {/* SECTION 1: PATIENT IDENTITY PANEL */}
        <section
          className="bg-white rounded-3xl p-5 mb-4 shadow-sm border border-slate-100"
          aria-label="Patient Identity"
        >
          <div className="flex items-center gap-4 mb-5">
            <div className="relative shrink-0">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24">
                <PulseRing />
                <div
                  className="relative w-full h-full rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-md"
                  style={{ backgroundColor: "#0A192F" }}
                  aria-label="Patient photo: Kamal Perera"
                >
                  KP
                </div>
              </div>
              {PATIENT.verified && <VerifiedBadge />}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-0.5">
                Patient Identity
              </p>
              <h1
                className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight"
                style={{ fontFamily: "'DM Serif Display', serif" }}
              >
                {PATIENT.name}
              </h1>
              <p className="text-slate-500 font-semibold text-sm mt-1">
                {PATIENT.age} Yrs · {PATIENT.gender}
              </p>
              <div className="flex flex-wrap gap-3 mt-2">
                <span className="flex items-center gap-1 text-xs text-slate-400 font-medium">
                  <User size={11} /> ID: {PATIENT.nationalId}
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400 font-medium">
                  <MapPin size={11} /> {PATIENT.location}
                </span>
              </div>
            </div>
          </div>

          {/* BLOOD TYPE FOCUS BOX */}
          <div
            className="bg-red-50 border-2 border-red-200 rounded-2xl py-5 px-4 text-center"
            aria-label="Blood Type: O Positive"
          >
            <div className="flex items-center justify-center gap-2 mb-1">
              <Droplets size={16} className="text-red-400" strokeWidth={2.5} />
              <p className="text-red-400 font-extrabold text-xs uppercase tracking-[0.15em]">
                Blood Type
              </p>
            </div>
            <p
              className="text-red-600 font-black"
              style={{
                fontSize: "clamp(3rem, 10vw, 5rem)",
                fontFamily: "'DM Serif Display', serif",
                lineHeight: 1,
              }}
            >
              {PATIENT.bloodType}
            </p>
            <p className="text-red-400 text-xs font-bold mt-2 uppercase tracking-widest">
              O-Positive · Universal Recipient Compatible
            </p>
          </div>
        </section>

        {/* RESPONSIVE TWO-COLUMN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-4">

          {/* SECTION 2: CLINICAL RISK FACTORS */}
          <section
            className="lg:col-span-3 bg-white rounded-3xl p-5 shadow-sm border border-slate-100"
            aria-label="Clinical Risk Factors"
          >
            <SectionHeader
              icon={Activity}
              title="Immediate Clinical Risk Factors"
              sub="Vital data for EMTs, first responders, and emergency doctors."
              color="#E53E3E"
            />

            <AllergyWarningCard allergies={PATIENT.allergies} />

            <div className="mb-1">
              <p
                className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2"
                style={{ letterSpacing: "0.12em" }}
              >
                Chronic Conditions
              </p>
              {PATIENT.conditions.map((c, i) => (
                <ConditionCard key={i} condition={c} />
              ))}
            </div>

            <div className="mt-3">
              <p
                className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1.5"
                style={{ letterSpacing: "0.12em" }}
              >
                <Stethoscope size={12} className="text-blue-400" />
                Current Active Medications
              </p>
              <div className="bg-slate-50 rounded-2xl px-4 border border-slate-100">
                {PATIENT.medications.map((m, i) => (
                  <MedicationRow
                    key={i}
                    med={m}
                    isLast={i === PATIENT.medications.length - 1}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* SECTION 3: EMERGENCY GUARDIAN CONTACTS */}
          <section
            className="lg:col-span-2"
            aria-label="Emergency Contact Directory"
          >
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 mb-4">
              <SectionHeader
                icon={PhoneCall}
                title="Emergency Contact Directory"
                sub="Tap to immediately call the patient's primary guardian."
                color="#0A192F"
              />

              {PATIENT.contacts.map((c, i) => (
                <GuardianCard key={c.id} contact={c} index={i} />
              ))}
            </div>

            <NationalEmergencyPanel />
          </section>
        </div>

        {/* QUICK INFO STRIP */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { label: "Organ Donor", value: "YES", color: "#00A3C4", icon: Heart },
            { label: "DNR Status", value: "NO", color: "#0A192F", icon: ShieldAlert },
            { label: "Record Valid", value: "YES", color: "#38a169", icon: CheckCircle },
          ].map(({ label, value, color, icon: Icon }) => (
            <div
              key={label}
              className="bg-white rounded-2xl p-3 text-center shadow-sm border border-slate-100"
            >
              <Icon size={18} className="mx-auto mb-1" style={{ color }} strokeWidth={2.5} />
              <p
                className="font-black text-base"
                style={{ color, fontFamily: "'DM Sans', sans-serif" }}
              >
                {value}
              </p>
              <p className="text-slate-400 text-[11px] font-semibold uppercase tracking-wide leading-tight mt-0.5">
                {label}
              </p>
            </div>
          ))}
        </div>

        <VerificationFooter lastUpdated={PATIENT.lastUpdated} />
      </main>
    </div>
  );
}