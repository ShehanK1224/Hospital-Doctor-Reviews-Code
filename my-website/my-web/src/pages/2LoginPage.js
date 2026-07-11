import { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 1. React Router එකතු කරන ලදී (UI එකට හානි නොවේ)
import {
  ShieldCheck,
  Lock,
  Mail,
  Eye,
  EyeOff,
  Activity,
  Heart,
  Stethoscope,
  Building2,
  UserRound,
  ChevronRight,
  Fingerprint,
  ArrowRight,
} from "lucide-react";

// ─── ROLE CONFIGURATION ────────────────────────────────────────────────────────
// Defines the three distinct login roles with their icon, label, and placeholder
const ROLES = [
  {
    id: "patient",
    label: "Patient",
    icon: UserRound,
    emailPlaceholder: "patient@example.com",
    welcomeText: "Access your health records",
  },
  {
    id: "doctor",
    label: "Doctor",
    icon: Stethoscope,
    emailPlaceholder: "doctor@clinic.com",
    welcomeText: "Manage your patient portal",
  },
  {
    id: "hospital",
    label: "Hospital",
    icon: Building2,
    emailPlaceholder: "admin@hospital.org",
    welcomeText: "Enterprise health management",
  },
];

// ─── FLOATING SECURITY BADGE ───────────────────────────────────────────────────
// Small pill badge used on the left branding panel
function SecurityBadge({ icon: Icon, text, delay }) {
  return (
    <div
      className="flex items-center gap-2.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-4 py-2.5"
      style={{ animationDelay: `${delay}ms` }}
    >
      <Icon className="w-4 h-4 text-cyan-300 shrink-0" />
      <span className="text-white/90 text-sm font-medium">{text}</span>
    </div>
  );
}

// ─── ROLE TAB BUTTON ───────────────────────────────────────────────────────────
// Individual tab button within the segmented role switcher
function RoleTab({ role, isActive, onClick }) {
  const Icon = role.icon;
  return (
    <button
      onClick={() => onClick(role.id)}
      className={`
        relative flex items-center justify-center gap-1.5 flex-1 py-2.5 px-3 rounded-xl
        text-sm font-semibold transition-all duration-300 z-10
        ${
          isActive
            ? "text-white shadow-md"
            : "text-slate-500 hover:text-slate-700"
        }
      `}
      aria-selected={isActive}
      role="tab"
    >
      {/* Active tab background: slides behind the active button */}
      {isActive && (
        <span
          className="absolute inset-0 rounded-xl"
          style={{ background: "#0052CC" }}
        />
      )}
      <Icon
        className={`w-3.5 h-3.5 relative z-10 transition-colors ${
          isActive ? "text-white" : "text-slate-400"
        }`}
      />
      <span className="relative z-10">{role.label}</span>
    </button>
  );
}

// ─── FORM INPUT FIELD ─────────────────────────────────────────────────────────
// Reusable labeled input with a leading icon and optional trailing element
function FormInput({
  label,
  id,
  type,
  value,
  onChange,
  placeholder,
  leadingIcon: LeadingIcon,
  trailingElement,
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {/* Field label in deep navy for strong readability */}
      <label
        htmlFor={id}
        className="text-sm font-semibold"
        style={{ color: "#1E293B" }}
      >
        {label}
      </label>

      {/* Input wrapper: rounded-2xl per spec, with smooth focus border */}
      <div className="relative flex items-center">
        {/* Leading icon container */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <LeadingIcon className="w-4.5 h-4.5 text-slate-400" style={{ width: 18, height: 18 }} />
        </div>

        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`
            w-full h-12 pl-11 pr-${trailingElement ? "12" : "4"} 
            bg-slate-50/80 border border-slate-200
            rounded-2xl text-sm text-slate-800 placeholder-slate-400
            focus:outline-none focus:border-[#0052CC] focus:bg-white focus:ring-2 focus:ring-[#0052CC]/10
            transition-all duration-200
          `}
          style={{ paddingLeft: 44, paddingRight: trailingElement ? 48 : 16 }}
        />

        {/* Trailing element (e.g., password toggle eye icon) */}
        {trailingElement && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            {trailingElement}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MAIN LOGIN PAGE COMPONENT ────────────────────────────────────────────────
export default function MediVaultLogin() {
  const navigate = useNavigate(); // 👈 2. useNavigate මෙවලම සක්‍රීය කරන ලදී
  
  // ── State: currently selected role tab ──────────────────────────────────────
  const [activeRole, setActiveRole] = useState("patient");

  // ── State: form field values ─────────────────────────────────────────────────
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ── State: password visibility toggle ───────────────────────────────────────
  const [showPassword, setShowPassword] = useState(false);

  // ── State: remember me checkbox ─────────────────────────────────────────────
  const [rememberMe, setRememberMe] = useState(false);

  // ── State: loading simulation for the Sign In button ────────────────────────
  const [isLoading, setIsLoading] = useState(false);

  // Derive the currently active role object from the roles array
  const currentRole = ROLES.find((r) => r.id === activeRole);

  // ── Handler: form submission simulation with Dynamic Routing ─────────────────
  const handleSignIn = () => {
    setIsLoading(true);
    // Simulated async sign-in — redirects based on selected activeRole
    setTimeout(() => {
      setIsLoading(false);
      
      // 👈 3. Role එක අනුව නිවැරදිම Dashboard පාරට ඔයාව auto-මාරු කරයි
      if (activeRole === "patient") {
        navigate('/patient/overview');
      } else if (activeRole === "doctor") {
        navigate('/doctor/overview');
      } else if (activeRole === "hospital") {
        navigate('/hospital/overview');
      }
    }, 1500);
  };

  return (
    /*
     * ROOT LAYOUT WRAPPER
     * Full-screen min-height container with an ultra-light gray-blue background (#F4F7FE).
     * On mobile: single vertical column. On desktop (lg+): horizontal split-screen flex row.
     */
    <div
      className="min-h-screen flex flex-col lg:flex-row"
      style={{ background: "#F4F7FE" }}
    >
      {/* ═══════════════════════════════════════════════════════════════════════
          LEFT PANEL — Branding & Visual Identity
          ═══════════════════════════════════════════════════════════════════════ */}
      <div
        className="
          relative flex flex-col justify-between overflow-hidden
          p-8 min-h-[220px]
          md:min-h-[280px] md:p-10
          lg:w-1/2 lg:min-h-screen lg:p-14
        "
        style={{
          background:
            "linear-gradient(135deg, #003B99 0%, #0052CC 45%, #0066FF 100%)",
        }}
      >
        {/* ── Background decorative circles ── */}
        <div
          className="absolute -top-24 -right-24 w-80 h-80 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #ffffff, transparent)" }}
        />
        <div
          className="absolute -bottom-32 -left-16 w-96 h-96 rounded-full opacity-[0.07]"
          style={{ background: "radial-gradient(circle, #00A3C4, transparent)" }}
        />

        {/* ── Fine grid texture overlay for depth ── */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: "32px 32px",
          }}
        />

        {/* ── Top section: Logo + wordmark ── */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2 cursor-pointer" onClick={() => navigate('/')}>
            {/* Shield icon: core brand mark */}
            <div className="flex items-center justify-center w-11 h-11 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-white text-xl font-bold tracking-tight leading-none">
                MediVault
              </p>
              <p className="text-cyan-300/80 text-xs font-medium mt-0.5 tracking-widest uppercase">
                Health Platform
              </p>
            </div>
          </div>
        </div>

        {/* ── Centre section: Headline & trust badges ── */}
        <div className="relative z-10 hidden sm:flex flex-col gap-6">
          <div>
            <h1 className="text-white font-bold leading-tight mb-3"
              style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}>
              Your health data,
              <br />
              <span style={{ color: "#7DD3FC" }}>protected & private.</span>
            </h1>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Industry-grade AES-256 encryption keeps your medical records
              secure, accessible only to you and your care team.
            </p>
          </div>

          {/* Security badges row */}
          <div className="flex flex-col gap-2.5">
            <SecurityBadge icon={ShieldCheck} text="HIPAA Compliant" delay={0} />
            <SecurityBadge icon={Lock} text="End-to-End Encrypted" delay={100} />
            <SecurityBadge icon={Fingerprint} text="Biometric Auth Ready" delay={200} />
          </div>
        </div>

        {/* ── Bottom section: Stats strip (desktop only) ── */}
        <div className="relative z-10 hidden lg:grid grid-cols-3 gap-4 pt-8 border-t border-white/15">
          {[
            { val: "2.4M+", label: "Patients" },
            { val: "98.9%", label: "Uptime SLA" },
            { val: "ISO 27001", label: "Certified" },
          ].map(({ val, label }) => (
            <div key={label}>
              <p className="text-white font-bold text-lg leading-none">{val}</p>
              <p className="text-white/50 text-xs mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Floating decorative icons */}
        <Activity
          className="absolute top-1/3 right-8 w-5 h-5 text-white/10 hidden lg:block"
          aria-hidden
        />
        <Heart
          className="absolute bottom-1/3 right-16 w-4 h-4 text-cyan-400/20 hidden lg:block"
          aria-hidden
        />
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════
          RIGHT PANEL — Login Form Container
          ═══════════════════════════════════════════════════════════════════════ */}
      <div
        className="
          flex-1 flex items-center justify-center
          p-5 sm:p-8 lg:p-12
        "
      >
        <div
          className="
            w-full max-w-[420px]
            bg-white rounded-3xl border border-slate-100
            p-6 sm:p-8 lg:p-10
          "
          style={{
            boxShadow:
              "0 8px 40px rgba(0, 82, 204, 0.07), 0 2px 12px rgba(0,0,0,0.04)",
          }}
        >
          {/* ── Form header ── */}
          <div className="mb-7">
            <h2
              className="text-2xl font-bold mb-1"
              style={{ color: "#0F172A" }}
            >
              Welcome back
            </h2>
            <p className="text-slate-400 text-sm">
              {currentRole.welcomeText} — sign in below.
            </p>
          </div>

          {/* ── ROLE SWITCHER ── */}
          <div
            className="flex gap-1 p-1 rounded-2xl mb-7"
            style={{ background: "#F1F5F9" }}
            role="tablist"
            aria-label="Select your role"
          >
            {ROLES.map((role) => (
              <RoleTab
                key={role.id}
                role={role}
                isActive={activeRole === role.id}
                onClick={setActiveRole}
              />
            ))}
          </div>

          {/* ── FORM FIELDS ── */}
          <div className="space-y-5 mb-5">
            <FormInput
              label="Email Address"
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={currentRole.emailPlaceholder}
              leadingIcon={Mail}
            />

            <FormInput
              label="Password"
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              leadingIcon={Lock}
              trailingElement={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-slate-600 transition-colors p-0.5"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff style={{ width: 17, height: 17 }} />
                  ) : (
                    <Eye style={{ width: 17, height: 17 }} />
                  )}
                </button>
              }
            />
          </div>

          {/* ── REMEMBER ME + FORGOT PASSWORD ── */}
          <div className="flex items-center justify-between mb-7">
            <label className="flex items-center gap-2 cursor-pointer group">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                  className="sr-only"
                />
                <div
                  className={`
                    w-4 h-4 rounded-[5px] border-2 flex items-center justify-center
                    transition-all duration-200
                    ${
                      rememberMe
                        ? "border-[#0052CC] bg-[#0052CC]"
                        : "border-slate-300 bg-white group-hover:border-[#0052CC]/50"
                    }
                  `}
                >
                  {rememberMe && (
                    <svg
                      className="w-2.5 h-2.5 text-white"
                      viewBox="0 0 10 8"
                      fill="none"
                    >
                      <path
                        d="M1 4L3.5 6.5L9 1"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
              </div>
              <span className="text-sm text-slate-500 select-none">
                Remember me
              </span>
            </label>

            <button
              type="button"
              className="text-sm text-slate-400 hover:text-[#0052CC] hover:underline transition-colors duration-200"
            >
              Forgot password?
            </button>
          </div>

          {/* ── SIGN IN BUTTON Linked ── */}
          <button
            onClick={handleSignIn}
            disabled={isLoading}
            className="
              w-full h-12 rounded-xl font-semibold text-white text-sm
              flex items-center justify-center gap-2
              transition-all duration-300
              hover:shadow-lg hover:bg-[#00829C] active:scale-[0.98]
              disabled:opacity-70 disabled:cursor-not-allowed
            "
            style={{ background: isLoading ? "#00829C" : "#00A3C4" }}
          >
            {isLoading ? (
              <>
                <svg
                  className="animate-spin w-4 h-4 text-white/80"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3" />
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
                Signing in…
              </>
            ) : (
              <>
                Sign In
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-slate-100" />
            <span className="text-xs text-slate-400 font-medium">
              or continue with
            </span>
            <div className="flex-1 h-px bg-slate-100" />
          </div>

          {/* SSO OPTION */}
          <button
            type="button"
            className="
              w-full h-11 rounded-xl border border-slate-200 bg-white
              flex items-center justify-center gap-2.5
              text-sm font-medium text-slate-600
              hover:bg-slate-50 hover:border-slate-300 transition-all duration-200
            "
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Continue with Google
          </button>

          {/* ── SIGN UP LINK Linked ── */}
          <p className="text-center text-sm text-slate-400 mt-7">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => navigate('/signup')} // 👈 සයින්අප් පිටුවට ලින්ක් කරන ලදී
              className="font-semibold text-slate-500 hover:text-[#0052CC] hover:underline transition-colors duration-200"
            >
              Sign Up
            </button>
          </p>

          {/* ── FOOTER ── */}
          <p className="text-center text-[11px] text-slate-300 mt-5 leading-relaxed">
            By signing in, you agree to our{" "}
            <span className="hover:text-[#0052CC] cursor-pointer transition-colors">
              Terms of Service
            </span>{" "}
            and{" "}
            <span className="hover:text-[#0052CC] cursor-pointer transition-colors">
              Privacy Policy
            </span>
            .
          </p>
        </div>
      </div>
    </div>
  );
}