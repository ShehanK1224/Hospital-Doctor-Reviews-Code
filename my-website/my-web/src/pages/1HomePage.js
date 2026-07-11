import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // 👈 1. React Router එකතු කරන ලදී (UI එකට හානි නොවේ)
import {
  Shield,
  Lock,
  Heart,
  Zap,
  QrCode,
  Calendar,
  Users,
  Building2,
  Menu,
  X,
  ArrowRight,
  CheckCircle,
  Phone,
  Activity,
  Eye,
  FileText,
  Star,
  ChevronRight,
  UserCheck,
  Stethoscope,
  AlertTriangle,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────
// DESIGN TOKENS — Primary colors defined as JS constants so
// Tailwind arbitrary values can reference them cleanly.
// ─────────────────────────────────────────────────────────────
const COLORS = {
  primary: "#0052CC",    // Medical Blue — trust, authority
  accent: "#00A3C4",     // Vibrant Cyan — innovation, digital health
  emergency: "#E53E3E",  // Coral Red — urgency, emergency alerts
  navyText: "#1A2340",   // Deep charcoal-navy for headings
  bodyText: "#4A5568",   // Readable mid-gray for body copy
  lightBg: "#F4F7FE",    // Ultra-light blue-gray for section backgrounds
};

// ─────────────────────────────────────────────────────────────
// NAV LINKS — Central source of truth for navigation items.
// Keeps the NavBar and mobile menu in sync.
// ─────────────────────────────────────────────────────────────
const NAV_LINKS = ["Features", "How It Works", "Security", "About Us", "Contact"];

// ─────────────────────────────────────────────────────────────
// USER ECOSYSTEM DATA — Drives the 3-card grid section.
// Each card has an icon, color accent, title, description, and CTA.
// ─────────────────────────────────────────────────────────────
const ECOSYSTEM_CARDS = [
  {
    icon: Heart,
    gradient: "from-blue-50 to-cyan-50",
    borderColor: "border-blue-200",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    badge: "Patients",
    badgeBg: "bg-blue-100 text-blue-700",
    title: "For Patients",
    description:
      "Access your complete medical history, book appointments with certified providers, and connect via secure teleconsultations — all from one unified profile.",
    features: ["Unified health history", "Appointment booking", "Video consultations"],
    cta: "Join Today",
  },
  {
    icon: Stethoscope,
    gradient: "from-cyan-50 to-teal-50",
    borderColor: "border-cyan-200",
    iconBg: "bg-cyan-100",
    iconColor: "text-cyan-600",
    badge: "Providers",
    badgeBg: "bg-cyan-100 text-cyan-700",
    title: "For Providers",
    description:
      "Streamline clinical workflows, manage patient notes, and access comprehensive patient overviews — reducing administrative burden so you focus on care.",
    features: ["Clinical note management", "Workflow automation", "Patient overview dashboard"],
    cta: "Sign Up as Doctor",
  },
  {
    icon: Building2,
    gradient: "from-indigo-50 to-purple-50",
    borderColor: "border-indigo-200",
    iconBg: "bg-indigo-100",
    iconColor: "text-indigo-600",
    badge: "Institutions",
    badgeBg: "bg-indigo-100 text-indigo-700",
    title: "For Institutions",
    description:
      "Enterprise EHR integration, resource planning, population health analytics, and compliance reporting — purpose-built for modern healthcare systems.",
    features: ["EHR integration", "Resource planning", "Analytics & reporting"],
    cta: "Learn Solutions",
  },
];

// ─────────────────────────────────────────────────────────────
// HOW IT WORKS STEPS — Drives the horizontal step workflow.
// Each step has a number badge, icon, title, and description.
// ─────────────────────────────────────────────────────────────
const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    icon: UserCheck,
    title: "Create Account & Get Secure QR",
    description:
      "Sign up in minutes. MediVault generates your encrypted, unique QR code linked to your secure health profile — yours alone.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
  },
  {
    step: "02",
    icon: Calendar,
    title: "Book via Certified Hospital Calendar",
    description:
      "Browse verified providers and institutions. Book appointments directly through the integrated hospital scheduling system.",
    color: "text-cyan-600",
    bg: "bg-cyan-50",
    border: "border-cyan-200",
  },
  {
    step: "03",
    icon: QrCode,
    title: "Scan QR at Clinic for Secure EHR",
    description:
      "At your appointment, your doctor scans your QR code to access permitted health records instantly — no paperwork, no delays.",
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    border: "border-indigo-200",
  },
];

// ─────────────────────────────────────────────────────────────
// FOOTER LINKS — Organized by column for the multi-column footer.
// ─────────────────────────────────────────────────────────────
const FOOTER_COLUMNS = [
  {
    heading: "Platform",
    links: ["Features", "Security", "Integrations", "API Docs", "Changelog"],
  },
  {
    heading: "For Users",
    links: ["Patients", "Doctors", "Hospitals", "Pharmacies", "Researchers"],
  },
  {
    heading: "Company",
    links: ["About Us", "Careers", "Blog", "Press Kit", "Contact"],
  },
  {
    heading: "Support",
    links: ["Help Center", "Community", "Status", "Report a Bug", "Feedback"],
  },
];

// ═══════════════════════════════════════════════════════════════
//  SUB-COMPONENT: Floating Health Icon
// ═══════════════════════════════════════════════════════════════
function FloatingIcon({ Icon, style, colorClass, bgClass }) {
  return (
    <div
      className={`absolute flex items-center justify-center w-10 h-10 rounded-xl ${bgClass} shadow-lg animate-bounce`}
      style={style}
    >
      <Icon className={`w-5 h-5 ${colorClass}`} />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  SUB-COMPONENT: Hero QR Visual
// ═══════════════════════════════════════════════════════════════
function HeroQRVisual() {
  return (
    <div className="relative flex items-center justify-center w-full h-80 md:h-96 lg:h-[480px]">
      <div
        className="absolute inset-0 rounded-3xl opacity-20"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${COLORS.accent}, transparent 70%)`,
        }}
      />

      <div
        className="relative z-10 flex flex-col items-center justify-center w-56 h-56 md:w-64 md:h-64 rounded-3xl border border-white/30 shadow-2xl"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.05) 100%)",
          backdropFilter: "blur(12px)",
          boxShadow: `0 0 60px ${COLORS.accent}40, 0 20px 60px rgba(0,0,0,0.15)`,
        }}
      >
        <div className="grid grid-cols-7 gap-0.5 mb-3">
          {Array.from({ length: 49 }).map((_, i) => {
            const filled =
              i < 7 || i > 41 ||
              (i >= 7 && i <= 13 && i % 7 === 0) ||
              (i >= 7 && i <= 13 && i % 7 === 6) ||
              (i >= 35 && i <= 41 && i % 7 === 0) ||
              (i >= 35 && i <= 41 && i % 7 === 6) ||
              [10, 11, 17, 18, 24, 31, 32, 38, 39].includes(i);
            return (
              <div
                key={i}
                className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-sm"
                style={{ background: filled ? COLORS.primary : "rgba(255,255,255,0.15)" }}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 mt-1">
          <Shield className="w-4 h-4 text-cyan-300" />
          <span className="text-xs font-semibold text-white tracking-wider uppercase">
            Secure QR
          </span>
        </div>
      </div>

      {[1, 2, 3].map((ring) => (
        <div
          key={ring}
          className="absolute rounded-full border border-cyan-400/30 animate-ping"
          style={{
            width: `${200 + ring * 60}px`,
            height: `${200 + ring * 60}px`,
            animationDelay: `${ring * 0.4}s`,
            animationDuration: "2.5s",
          }}
        />
      ))}

      <FloatingIcon Icon={Shield} style={{ top: "8%", left: "8%", animationDelay: "0s", animationDuration: "3s" }} bgClass="bg-blue-600" colorClass="text-white" />
      <FloatingIcon Icon={Lock} style={{ top: "8%", right: "8%", animationDelay: "0.6s", animationDuration: "3.5s" }} bgClass="bg-cyan-500" colorClass="text-white" />
      <FloatingIcon Icon={Heart} style={{ bottom: "15%", left: "5%", animationDelay: "1s", animationDuration: "4s" }} bgClass="bg-red-500" colorClass="text-white" />
      <FloatingIcon Icon={Activity} style={{ bottom: "12%", right: "6%", animationDelay: "0.3s", animationDuration: "3.2s" }} bgClass="bg-indigo-500" colorClass="text-white" />
      <FloatingIcon Icon={Zap} style={{ top: "40%", right: "2%", animationDelay: "0.8s", animationDuration: "2.8s" }} bgClass="bg-amber-500" colorClass="text-white" />

      {[
        { top: "25%", left: "25%" },
        { top: "65%", left: "30%" },
        { top: "30%", right: "25%" },
        { top: "70%", right: "28%" },
      ].map((pos, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-cyan-400 opacity-60"
          style={{ ...pos, animationDelay: `${i * 0.3}s` }}
        />
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  SUB-COMPONENT: Emergency Mobile Mockup
// ═══════════════════════════════════════════════════════════════
function EmergencyMobileMockup() {
  return (
    <div className="relative mx-auto w-48 md:w-56">
      <div
        className="rounded-[2.5rem] border-4 border-gray-800 overflow-hidden shadow-2xl"
        style={{ background: "#1a2340" }}
      >
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-20 h-5 bg-gray-800 rounded-full" />
        </div>

        <div className="bg-white mx-1 mb-1 rounded-b-[2rem] overflow-hidden">
          <div
            className="flex items-center gap-2 px-3 py-2"
            style={{ background: COLORS.emergency }}
          >
            <AlertTriangle className="w-4 h-4 text-white" />
            <span className="text-white text-xs font-bold tracking-wide uppercase">
              Emergency Profile
            </span>
          </div>

          <div className="px-3 py-3 space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-blue-700 text-xs font-bold">JD</span>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-800">John Doe</p>
                <p className="text-[10px] text-gray-500">DOB: 12/04/1985</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] text-gray-500 w-16">Blood Type</span>
              <span
                className="px-2 py-0.5 rounded-full text-xs font-bold text-white"
                style={{ background: COLORS.emergency }}
              >
                O+
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] text-gray-500 w-16">Allergies</span>
              <span className="text-[10px] font-semibold text-gray-800">Penicillin</span>
            </div>

            <div className="pt-1 border-t border-gray-100">
              <p className="text-[10px] text-gray-500 mb-1">Emergency Contact</p>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3 h-3 text-blue-600" />
                <span className="text-[10px] font-semibold text-gray-800">+1 (555) 234-5678</span>
              </div>
            </div>

            <div className="flex justify-center pt-1">
              <div className="w-12 h-12 border-2 border-blue-200 rounded-lg flex items-center justify-center">
                <QrCode className="w-7 h-7 text-blue-400" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute -inset-4 rounded-[3rem] -z-10 animate-pulse opacity-20"
        style={{ background: COLORS.emergency }}
      />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  SUB-COMPONENT: NavBar
// ═══════════════════════════════════════════════════════════════
function NavBar() {
  const navigate = useNavigate(); // 👈 2. useNavigate මෙවලම සක්‍රීය කරන ලදී
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-lg" : "bg-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">

          <div className="flex items-center gap-2 flex-shrink-0 cursor-pointer" onClick={() => navigate('/')}>
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shadow-md"
              style={{ background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.accent})` }}
            >
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span
              className="text-xl font-semibold tracking-tight"
              style={{ color: COLORS.navyText }}
            >
              MediVault
            </span>
          </div>

          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm font-medium transition-colors duration-200 hover:text-blue-600"
                style={{ color: COLORS.bodyText }}
              >
                {link}
              </a>
            ))}
          </div>

          {/* ── Desktop CTA Buttons Linked ── */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => navigate('/login')} // 👈 ලොගින් පිටුවට ලින්ක් එක
              className="px-4 py-2 text-sm font-medium rounded-xl border transition-all duration-200 hover:bg-blue-50"
              style={{ color: COLORS.primary, borderColor: COLORS.primary }}
            >
              Log In
            </button>
            <button
              onClick={() => navigate('/signup')} // 👈 සයින්අප් පිටුවට ලින්ක් එක
              className="px-5 py-2 text-sm font-semibold text-white rounded-xl transition-all duration-200 hover:opacity-90 hover:shadow-lg active:scale-95"
              style={{ background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.accent})` }}
            >
              Sign Up
            </button>
          </div>

          <button
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl transition-colors hover:bg-gray-100"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" style={{ color: COLORS.navyText }} />
          </button>
        </div>
      </div>

      {/* ── Mobile Overlay Menu Linked ── */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-white md:hidden flex flex-col">
          <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.accent})` }}
              >
                <Activity className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold" style={{ color: COLORS.navyText }}>MediVault</span>
            </div>
            <button
              className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-100"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col px-4 py-6 gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                className="flex items-center h-12 px-4 rounded-xl text-base font-medium transition-colors hover:bg-blue-50 hover:text-blue-600"
                style={{ color: COLORS.navyText }}
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </a>
            ))}
          </div>

          <div className="px-4 mt-auto pb-8 space-y-3">
            <button
              onClick={() => { setMenuOpen(false); navigate('/login'); }} // 👈 මොබයිල් ලොගින් ලින්ක්
              className="w-full h-12 text-sm font-semibold rounded-2xl border-2 transition-all hover:bg-blue-50"
              style={{ color: COLORS.primary, borderColor: COLORS.primary }}
            >
              Log In
            </button>
            <button
              onClick={() => { setMenuOpen(false); navigate('/signup'); }} // 👈 මොබයිල් සයින්අප් ලින්ක්
              className="w-full h-12 text-sm font-semibold text-white rounded-2xl transition-all hover:opacity-90"
              style={{ background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.accent})` }}
            >
              Sign Up Free
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

// ═══════════════════════════════════════════════════════════════
//  SECTION 1: Hero Section
// ═══════════════════════════════════════════════════════════════
function HeroSection() {
  const navigate = useNavigate(); // 👈 useNavigate එකතු කරන ලදී

  return (
    <section
      className="relative overflow-hidden"
      style={{ background: `linear-gradient(160deg, #ffffff 0%, ${COLORS.lightBg} 100%)` }}
    >
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{ background: COLORS.accent, transform: "translate(30%, -30%)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10 pointer-events-none"
        style={{ background: COLORS.primary, transform: "translate(-30%, 30%)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6"
              style={{ background: `${COLORS.primary}15`, color: COLORS.primary }}>
              <Shield className="w-4 h-4" />
              HIPAA & GDPR Compliant Platform
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
              style={{ color: COLORS.navyText }}
            >
              Your Health Data.{" "}
              <span
                className="block"
                style={{
                  background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.accent})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Secure, Accessible,
              </span>
              Simplified.
            </h1>

            <p
              className="text-lg md:text-xl leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0"
              style={{ color: COLORS.bodyText }}
            >
              MediVault is the intelligent health data platform that puts patients,
              providers, and institutions in perfect sync — with military-grade encryption
              and a seamless, human-first experience.
            </p>

            <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4">
              <button
                onClick={() => navigate('/signup')} // 👈 Get Started බොත්තම ලින්ක් කරන ලදී
                className="group flex items-center gap-2 px-8 py-4 text-base font-semibold text-white rounded-2xl transition-all duration-200 hover:shadow-xl hover:scale-105 active:scale-95 w-full sm:w-auto justify-center"
                style={{ background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.accent})` }}
              >
                Get Started Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => navigate('/emergency')} // 👈 Watch Demo එක එබූ විට Emergency Page එකට යයි
                className="flex items-center gap-2 px-6 py-4 text-base font-medium rounded-2xl border-2 transition-all duration-200 hover:bg-blue-50 w-full sm:w-auto justify-center"
                style={{ color: COLORS.primary, borderColor: `${COLORS.primary}40` }}
              >
                <Eye className="w-5 h-5" />
                Watch Demo
              </button>
            </div>

            <p className="mt-3 text-sm" style={{ color: COLORS.bodyText }}>
              ✓ Free for individual patients · No credit card required
            </p>

            <div className="flex items-center gap-6 mt-8 justify-center lg:justify-start">
              {[
                { value: "2M+", label: "Patients" },
                { value: "50K+", label: "Providers" },
                { value: "500+", label: "Hospitals" },
              ].map(({ value, label }) => (
                <div key={label} className="text-center lg:text-left">
                  <p className="text-2xl font-bold" style={{ color: COLORS.navyText }}>{value}</p>
                  <p className="text-xs" style={{ color: COLORS.bodyText }}>{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full flex items-center justify-center">
            <HeroQRVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
//  SECTION 2: Three-User Ecosystem Grid
// ═══════════════════════════════════════════════════════════════
function EcosystemSection() {
  const navigate = useNavigate(); // 👈 useNavigate එකතු කරන ලදී

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
            style={{ background: `${COLORS.accent}15`, color: COLORS.accent }}
          >
            Built For Everyone
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: COLORS.navyText }}>
            One Platform. Three Ecosystems.
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: COLORS.bodyText }}>
            Whether you're a patient, a clinician, or a healthcare institution, MediVault
            adapts to your exact needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {ECOSYSTEM_CARDS.map((card) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.title}
                className={`group relative flex flex-col rounded-3xl border-2 bg-gradient-to-br ${card.gradient} ${card.borderColor} p-6 md:p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-default`}
              >
                <span className={`self-start px-3 py-1 rounded-full text-xs font-semibold mb-5 ${card.badgeBg}`}>
                  {card.badge}
                </span>

                <div className={`w-12 h-12 rounded-2xl ${card.iconBg} flex items-center justify-center mb-5`}>
                  <IconComponent className={`w-6 h-6 ${card.iconColor}`} />
                </div>

                <h3 className="text-xl font-bold mb-3" style={{ color: COLORS.navyText }}>
                  {card.title}
                </h3>

                <p className="text-sm leading-relaxed mb-5 flex-grow" style={{ color: COLORS.bodyText }}>
                  {card.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {card.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <CheckCircle className={`w-4 h-4 flex-shrink-0 ${card.iconColor}`} />
                      <span className="text-sm" style={{ color: COLORS.bodyText }}>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => navigate('/signup')} // 👈 Ecosystem කාඩ් වල CTA බටන්ස් SignUp වෙත ලින්ක් කරන ලදී
                  className={`flex items-center justify-center gap-2 w-full py-3 rounded-2xl border-2 text-sm font-semibold transition-all duration-200 hover:shadow-md active:scale-95 group-hover:bg-white ${card.borderColor} ${card.iconColor}`}
                >
                  {card.cta}
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
//  SECTION 3: Emergency QR Highlight
// ═══════════════════════════════════════════════════════════════
function EmergencySection() {
  const navigate = useNavigate(); // 👈 useNavigate එකතු කරන ලදී

  return (
    <section className="py-20 md:py-28" style={{ background: COLORS.lightBg }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="h-1.5 w-full" style={{ background: COLORS.emergency }} />

          <div className="p-8 md:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

              {/* Text Area */}
              <div>
                <div
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
                  style={{ background: `${COLORS.emergency}15`, color: COLORS.emergency }}
                >
                  <AlertTriangle className="w-4 h-4" />
                  Emergency Feature
                </div>

                <h2
                  className="text-3xl md:text-4xl font-bold mb-4"
                  style={{ color: COLORS.navyText }}
                >
                  Your Emergency Public Profile —{" "}
                  <span style={{ color: COLORS.emergency }}>When Every Second Counts</span>
                </h2>

                <p className="text-lg mb-8 leading-relaxed" style={{ color: COLORS.bodyText }}>
                  First responders can scan your MediVault QR code to instantly access
                  your non-confidential critical data — blood type, allergies, emergency
                  contacts — without requiring passwords or authentication.
                </p>

                {[
                  { icon: Shield, text: "Zero authentication required for first responders" },
                  { icon: Eye, text: "Only non-confidential, pre-approved data is shown" },
                  { icon: Lock, text: "Full EHR remains encrypted and access-controlled" },
                  { icon: Phone, text: "Instant emergency contact notification via SMS" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-start gap-3 mb-4">
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: `${COLORS.emergency}15` }}
                    >
                      <Icon className="w-4 h-4" style={{ color: COLORS.emergency }} />
                    </div>
                    <p className="text-sm pt-1.5" style={{ color: COLORS.bodyText }}>{text}</p>
                  </div>
                ))}

                <button
                  onClick={() => navigate('/emergency')} // 👈 Emergency Public පිටුවට රීඩිරෙක්ට් වේ
                  className="mt-4 flex items-center gap-2 text-sm font-semibold transition-all hover:gap-3"
                  style={{ color: COLORS.emergency }}
                >
                  Learn how it saves lives
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex justify-center lg:justify-end">
                <EmergencyMobileMockup />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
//  SECTION 4: How It Works
// ═══════════════════════════════════════════════════════════════
function HowItWorksSection() {
  const navigate = useNavigate(); // 👈 useNavigate එකතු කරන ලදී

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-14">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4"
            style={{ background: `${COLORS.primary}15`, color: COLORS.primary }}
          >
            Simple Process
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: COLORS.navyText }}>
            How MediVault Works
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: COLORS.bodyText }}>
            From registration to your first secure consultation — three simple steps.
          </p>
        </div>

        <div className="relative">
          <div
            className="hidden md:block absolute top-8 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-0.5"
            style={{ background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})` }}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 relative">
            {HOW_IT_WORKS_STEPS.map((step, index) => {
              const StepIcon = step.icon;
              return (
                <div key={step.step} className="flex flex-col items-center text-center">
                  <div className="relative mb-6">
                    <div className={`w-16 h-16 rounded-2xl ${step.bg} border-2 ${step.border} flex items-center justify-center shadow-md z-10 relative`}>
                      <StepIcon className={`w-7 h-7 ${step.color}`} />
                    </div>
                    <span
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full text-xs font-bold text-white flex items-center justify-center z-20"
                      style={{ background: COLORS.primary }}
                    >
                      {index + 1}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold mb-3" style={{ color: COLORS.navyText }}>
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed max-w-xs" style={{ color: COLORS.bodyText }}>
                    {step.description}
                  </p>

                  {index < HOW_IT_WORKS_STEPS.length - 1 && (
                    <div
                      className="md:hidden w-0.5 h-8 mt-6"
                      style={{ background: `linear-gradient(180deg, ${COLORS.primary}, ${COLORS.accent})` }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center mt-14">
          <button
            onClick={() => navigate('/signup')} // 👈 Create Free Account බොත්තම ලින්ක් කරන ලදී
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white rounded-2xl transition-all hover:shadow-xl hover:scale-105 active:scale-95"
            style={{ background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.accent})` }}
          >
            Create Your Free Account
            <ArrowRight className="w-5 h-5" />
          </button>
          <p className="mt-3 text-sm" style={{ color: COLORS.bodyText }}>
            Takes less than 2 minutes · No technical knowledge required
          </p>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
//  SECTION 5: Trust Banner
// ═══════════════════════════════════════════════════════════════
function TrustBanner() {
  const badges = [
    { icon: Shield, label: "HIPAA Compliant" },
    { icon: Lock, label: "AES-256 Encryption" },
    { icon: Star, label: "ISO 27001 Certified" },
    { icon: CheckCircle, label: "GDPR Ready" },
    { icon: FileText, label: "SOC 2 Type II" },
  ];

  return (
    <section
      className="py-12"
      style={{ background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.accent})` }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-white/80 text-sm font-medium mb-8 uppercase tracking-widest">
          Enterprise Security & Compliance
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
          {badges.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-white">
              <Icon className="w-5 h-5 text-white/80" />
              <span className="text-sm font-semibold">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
//  SECTION 6: Footer
// ═══════════════════════════════════════════════════════════════
function Footer() {
  return (
    <footer style={{ background: COLORS.navyText }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.accent})` }}
              >
                <Activity className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-white">MediVault</span>
            </div>
            <p className="text-sm leading-relaxed text-white/60 max-w-xs mb-6">
              The secure, intelligent health data platform trusted by millions of patients
              and thousands of providers worldwide.
            </p>
            <div className="flex gap-3">
              {["twitter", "linkedin", "github"].map((social) => (
                <button
                  key={social}
                  className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white/60 hover:bg-white/20 hover:text-white transition-all text-xs font-semibold uppercase"
                >
                  {social[0]}
                </button>
              ))}
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">
                {col.heading}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} MediVault Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Terms of Service", "Privacy Policy", "Cookie Policy", "Accessibility"].map((legal) => (
              <a
                key={legal}
                href="#"
                className="text-xs text-white/40 hover:text-white/70 transition-colors"
              >
                {legal}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ═══════════════════════════════════════════════════════════════
//  ROOT COMPONENT: App
// ═══════════════════════════════════════════════════════════════
export default function App() {
  return (
    <div
      className="min-h-screen font-sans antialiased"
      style={{ fontFamily: "'Geist', 'Inter', system-ui, sans-serif" }}
    >
      <NavBar />
      <main>
        <HeroSection />
        <EcosystemSection />
        <EmergencySection />
        <HowItWorksSection />
        <TrustBanner />
      </main>
      <Footer />
    </div>
  );
}