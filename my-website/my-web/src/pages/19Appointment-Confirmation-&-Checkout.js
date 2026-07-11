import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // 👈 React Router එකතු කරන ලදී (UI වෙනස් නොවේ)
import {
  Home, Search, Calendar, FileHeart, User,
  ArrowLeft, ShieldCheck, CreditCard, Wallet,
  QrCode, CheckCircle2, Loader2, Lock,
  ChevronRight, Building2, Stethoscope, Clock,
  BadgeCheck, X
} from "lucide-react";

// ─────────────────────────────────────────────
// BRAND TOKENS — MediVault Design System
// Primary: #0052CC | Teal Accent: #00A3C4
// Background: #F4F7FE | Cards: #FFFFFF
// ─────────────────────────────────────────────

const NAV_ITEMS = [
  { id: "home",     icon: Home,       label: "Home" },
  { id: "search",   icon: Search,     label: "Find a Doctor" },
  { id: "bookings", icon: Calendar,   label: "My Bookings" },
  { id: "records",  icon: FileHeart,  label: "Records" },
  { id: "profile",  icon: User,       label: "Profile" },
];

const PAYMENT_METHODS = [
  { id: "card",   label: "Card",         icon: CreditCard },
  { id: "wallet", label: "Mobile Wallet",icon: Wallet     },
  { id: "qr",     label: "LankaQR",      icon: QrCode     },
];

const FEE_ROWS = [
  { label: "Doctor Fee",                amount: 2500.00 },
  { label: "Hospital Service Charge",   amount:  500.00 },
  { label: "MediVault Platform / VAT",  amount:  150.00 },
];
const TOTAL = 3150.00;

const fmt = (n) => `Rs. ${n.toLocaleString("en-LK", { minimumFractionDigits: 2 })}`;

// ─────────────────────────────────────────────
// DESKTOP SIDEBAR — renders on md+ screens
// ─────────────────────────────────────────────
function DesktopSidebar() {
  const navigate = useNavigate();

  const navPaths = {
    home: "/patient/overview",
    search: "/patient/search",
    bookings: "/patient/bookings",
    records: "/patient/records",
    profile: "/patient/profile"
  };

  return (
    <aside
      className="hidden md:flex flex-col w-72 min-h-screen bg-white border-r border-slate-100"
      style={{ boxShadow: "2px 0 20px rgba(0,82,204,0.04)" }}
    >
      {/* Brand logo block (Linked to Home) */}
      <div className="px-7 py-7 border-b border-slate-100">
        <div onClick={() => navigate("/")} className="flex items-center gap-3 cursor-pointer">
          <div
            className="w-10 h-10 rounded-2xl flex items-center justify-center"
            style={{ background: "#0052CC" }}
          >
            <Stethoscope size={20} color="#fff" />
          </div>
          <div>
            <p className="font-bold text-slate-800 text-base leading-none">MediVault</p>
            <p className="text-xs text-slate-400 mt-0.5">Patient Portal</p>
          </div>
        </div>
      </div>

      {/* Navigation links */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {NAV_ITEMS.map(({ id, icon: Icon, label }) => {
          const isActive = id === "search";
          return (
            <button
              key={id}
              onClick={() => navigate(navPaths[id])}
              className={`
                w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-medium
                transition-all duration-200 text-left
                ${isActive
                  ? "text-white shadow-md"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"}
              `}
              style={isActive ? { background: "#0052CC", boxShadow: "0 4px 14px rgba(0,82,204,0.35)" } : {}}
            >
              <Icon size={19} />
              <span>{label}</span>
              {isActive && <ChevronRight size={15} className="ml-auto opacity-70" />}
            </button>
          );
        })}
      </nav>

      {/* Bottom security badge */}
      <div className="px-5 pb-7">
        <div
          className="rounded-2xl p-4 flex items-start gap-3"
          style={{ background: "#F0F9FF", border: "1px solid #BAE6FD" }}
        >
          <ShieldCheck size={18} style={{ color: "#00A3C4", marginTop: 1, flexShrink: 0 }} />
          <p className="text-xs text-slate-600 leading-relaxed">
            All transactions are protected with{" "}
            <span className="font-semibold" style={{ color: "#00A3C4" }}>256-bit SSL encryption</span>.
          </p>
        </div>
      </div>
    </aside>
  );
}

// ─────────────────────────────────────────────
// MOBILE BOTTOM NAV BAR — fixed, z-50
// ─────────────────────────────────────────────
function MobileBottomNav() {
  const navigate = useNavigate();

  const navPaths = {
    home: "/patient/overview",
    search: "/patient/search",
    bookings: "/patient/bookings",
    records: "/patient/records",
    profile: "/patient/profile"
  };

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-100 flex justify-around items-center z-50"
      style={{ boxShadow: "0 -4px 20px rgba(0,0,0,0.05)" }}
    >
      {NAV_ITEMS.map(({ id, icon: Icon, label }) => {
        const isActive = id === "search";
        return (
          <button
            key={id}
            onClick={() => navigate(navPaths[id])}
            className="flex flex-col items-center justify-center gap-0.5 px-3 py-1 flex-1"
          >
            <Icon
              size={20}
              style={{ color: isActive ? "#0052CC" : "#94a3b8" }}
              strokeWidth={isActive ? 2.2 : 1.8}
            />
            <span
              className="text-[10px] font-medium leading-none"
              style={{ color: isActive ? "#0052CC" : "#94a3b8" }}
            >
              {label}
            </span>
            {isActive && (
              <span
                className="w-1 h-1 rounded-full mt-0.5"
                style={{ background: "#0052CC" }}
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}

function InvoiceCard() {
  return (
    <div
      className="bg-white rounded-3xl border border-slate-100 overflow-hidden"
      style={{ boxShadow: "0 8px 30px rgb(0,0,0,0.03)" }}
    >
      <div
        className="px-6 pt-6 pb-5"
        style={{
          background: "linear-gradient(135deg, #EEF4FF 0%, #F0F9FF 100%)",
          borderBottom: "1px solid #E8F0FE"
        }}
      >
        <span
          className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full mb-4"
          style={{ background: "#0052CC", color: "#fff", letterSpacing: "0.02em" }}
        >
          <BadgeCheck size={12} />
          Estimated Session Token: #12
        </span>

        <div className="flex items-start gap-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 text-white font-bold text-lg"
            style={{ background: "#0052CC" }}
          >
            KA
          </div>
          <div className="min-w-0">
            <h2 className="font-bold text-slate-800 text-lg leading-tight">Dr. Kasun Alwis</h2>
            <p className="text-sm font-medium mt-0.5" style={{ color: "#00A3C4" }}>Cardiologist</p>
            <div className="flex items-center gap-1.5 mt-2">
              <Building2 size={13} className="text-slate-400" />
              <span className="text-xs text-slate-500">City Central Hospital</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {[
            { icon: Calendar, text: "Mon, 09 Jun 2025" },
            { icon: Clock,    text: "10:30 AM" },
          ].map(({ icon: Icon, text }) => (
            <span
              key={text}
              className="flex items-center gap-1.5 text-xs text-slate-600 px-3 py-1.5 rounded-full bg-white border border-slate-200"
            >
              <Icon size={12} />
              {text}
            </span>
          ))}
        </div>
      </div>

      <div className="px-6 py-5">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
          Fee Breakdown
        </p>

        <div className="space-y-3">
          {FEE_ROWS.map(({ label, amount }) => (
            <div key={label} className="flex items-center justify-between">
              <span className="text-sm text-slate-600">{label}</span>
              <span className="text-sm font-medium text-slate-700">{fmt(amount)}</span>
            </div>
          ))}
        </div>

        <div
          className="my-4 border-t border-dashed"
          style={{ borderColor: "#CBD5E1" }}
        />

        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-slate-800">Total Payable</span>
          <span className="text-xl font-extrabold" style={{ color: "#0052CC" }}>
            {fmt(TOTAL)}
          </span>
        </div>

        <div className="flex items-center gap-1.5 mt-4">
          <ShieldCheck size={13} style={{ color: "#00A3C4" }} />
          <span className="text-xs" style={{ color: "#00A3C4" }}>
            Secured &amp; SSL encrypted
          </span>
        </div>
      </div>
    </div>
  );
}

function CardForm({ form, onChange, errors }) {
  const inputBase =
    "w-full rounded-2xl border bg-slate-50 px-4 py-3.5 text-sm text-slate-880 " +
    "placeholder:text-slate-400 outline-none transition-all duration-200 " +
    "focus:bg-white focus:border-blue-400 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">
          Cardholder Name
        </label>
        <input
          className={`${inputBase} ${errors.name ? "border-red-300" : "border-slate-200"}`}
          placeholder="Full name as on card"
          value={form.name}
          onChange={(e) => onChange("name", e.target.value)}
        />
        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">
          Card Number
        </label>
        <div className="relative">
          <input
            className={`${inputBase} pr-12 ${errors.cardNo ? "border-red-300" : "border-slate-200"}`}
            placeholder="1234 5678 9012 3456"
            maxLength={19}
            value={form.cardNo}
            onChange={(e) => {
              const raw = e.target.value.replace(/\D/g, "").slice(0, 16);
              const spaced = raw.replace(/(.{4})/g, "$1 ").trim();
              onChange("cardNo", spaced);
            }}
          />
          <CreditCard
            size={17}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
        </div>
        {errors.cardNo && <p className="text-xs text-red-500 mt-1">{errors.cardNo}</p>}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">
            Expiry Date
          </label>
          <input
            className={`${inputBase} ${errors.expiry ? "border-red-300" : "border-slate-200"}`}
            placeholder="MM / YY"
            maxLength={7}
            value={form.expiry}
            onChange={(e) => {
              const raw = e.target.value.replace(/\D/g, "").slice(0, 4);
              const fmt  = raw.length > 2 ? raw.slice(0,2) + " / " + raw.slice(2) : raw;
              onChange("expiry", fmt);
            }}
          />
          {errors.expiry && <p className="text-xs text-red-500 mt-1">{errors.expiry}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wide">
            CVV
          </label>
          <div className="relative">
            <input
              className={`${inputBase} pr-10 ${errors.cvv ? "border-red-300" : "border-slate-200"}`}
              placeholder="• • •"
              maxLength={4}
              type="password"
              value={form.cvv}
              onChange={(e) => onChange("cvv", e.target.value.replace(/\D/g, "").slice(0, 4))}
            />
            <Lock size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
          </div>
          {errors.cvv && <p className="text-xs text-red-500 mt-1">{errors.cvv}</p>}
        </div>
      </div>
    </div>
  );
}

function WalletPanel() {
  const [selected, setSelected] = useState(null);
  const wallets = [
    { id: "genie",   label: "Genie",   color: "#7C3AED", abbr: "GN" },
    { id: "helapay", label: "Helapay", color: "#059669", abbr: "HP" },
    { id: "frimi",   label: "FriMi",   color: "#EA580C", abbr: "FR" },
  ];
  return (
    <div>
      <p className="text-xs font-semibold text-slate-500 mb-3 uppercase tracking-wide">
        Select your wallet
      </p>
      <div className="grid grid-cols-3 gap-3">
        {wallets.map(({ id, label, color, abbr }) => (
          <button
            key={id}
            onClick={() => setSelected(id)}
            className={`
              flex flex-col items-center gap-2 py-5 rounded-2xl border-2 transition-all duration-200
              ${selected === id ? "border-blue-500 bg-blue-50" : "border-slate-200 bg-slate-50 hover:border-slate-300"}
            `}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm"
              style={{ background: color }}
            >
              {abbr}
            </div>
            <span className="text-xs font-medium text-slate-700">{label}</span>
            {selected === id && (
              <CheckCircle2 size={14} style={{ color: "#0052CC" }} />
            )}
          </button>
        ))}
      </div>
      {selected && (
        <p className="text-xs text-slate-500 mt-3 text-center">
          A payment request will be pushed to your {wallets.find(w => w.id === selected)?.label} app.
        </p>
      )}
    </div>
  );
}

function QRPanel() {
  const cells = [];
  const pattern = [
    [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,1,0,1,0,0,1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,0,1,0,1,0,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,0,1,0,1,0,0,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0,1,1,0,1,0,0,0,0,0,0,0,0,0],
    [1,0,1,1,0,1,1,0,0,0,1,0,1,1,0,1,1,0,1,1,0],
    [0,1,0,0,1,0,0,1,1,0,0,1,0,0,1,0,0,1,0,0,1],
    [1,0,1,1,0,1,1,0,0,1,1,0,1,1,0,1,1,0,1,1,0],
    [0,1,0,0,1,0,0,1,1,0,0,1,0,0,1,0,0,1,0,0,1],
    [1,0,1,1,0,1,1,0,0,0,1,0,1,1,0,1,1,0,1,1,0],
    [0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0],
    [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,1,0,1,0,0,1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,0,1,0,1,0,0,1,0,1,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,0,1,0,1,0,0,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
  ];
  pattern.forEach((row, r) =>
    row.forEach((cell, c) => {
      if (cell) cells.push({ r, c });
    })
  );

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-2">
        <div
          className="px-3 py-1 rounded-full text-xs font-bold text-white"
          style={{ background: "#0052CC" }}
        >
          LankaQR
        </div>
        <span className="text-xs text-slate-500">Instant Bank Transfer</span>
      </div>

      <div
        className="p-4 bg-white rounded-2xl border border-slate-200"
        style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}
      >
        <svg width={168} height={168} viewBox="0 0 168 168">
          {cells.map(({ r, c }) => (
            <rect
              key={`${r}-${c}`}
              x={c * 8}
              y={r * 8}
              width={7}
              height={7}
              rx={1}
              fill="#0052CC"
            />
          ))}
          <rect x={70} y={70} width={28} height={28} rx={4} fill="white" />
          <text x={84} y={88} textAnchor="middle" fill="#0052CC" fontSize={11} fontWeight="bold">MV</text>
        </svg>
      </div>

      <p className="text-xs text-slate-500 text-center max-w-[200px] leading-relaxed">
        Open your bank app and scan this QR to pay{" "}
        <span className="font-semibold text-slate-700">Rs. 3,150.00</span>
      </p>
      <p className="text-xs font-medium" style={{ color: "#00A3C4" }}>
        Valid for 15 minutes
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────
// SUCCESS CONFIRMATION DIALOG
// ─────────────────────────────────────────────
function SuccessModal({ onClose }) {
  const navigate = useNavigate(); // 👈 useNavigate එකතු කරන ලදී

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4"
      style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)" }}
    >
      <div
        className="bg-white rounded-3xl w-full max-w-md overflow-hidden"
        style={{ boxShadow: "0 24px 60px rgba(0,82,204,0.2)" }}
      >
        <div
          className="pt-8 pb-6 px-6 flex flex-col items-center text-center"
          style={{ background: "linear-gradient(135deg, #F0FFF4 0%, #ECFDF5 100%)" }}
        >
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mb-4"
            style={{ background: "#D1FAE5", animation: "popIn 0.4s cubic-bezier(0.34,1.56,0.64,1)" }}
          >
            <CheckCircle2 size={42} style={{ color: "#059669" }} strokeWidth={1.8} />
          </div>
          <h2 className="text-xl font-extrabold text-slate-800">Booking Confirmed!</h2>
          <p className="text-sm text-slate-500 mt-1">
            Your appointment has been successfully secured.
          </p>
        </div>

        <div className="px-6 py-5">
          <div
            className="rounded-2xl border border-dashed border-slate-300 p-4"
            style={{ background: "#F8FAFF" }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Appointment Slip
              </span>
              <span
                className="text-xs font-bold px-2 py-1 rounded-full"
                style={{ background: "#0052CC", color: "#fff" }}
              >
                Token #12
              </span>
            </div>
            {[
              ["Doctor",   "Dr. Kasun Alwis"],
              ["Specialty","Cardiologist"],
              ["Facility", "City Central Hospital"],
              ["Date",     "Mon, 09 Jun 2025"],
              ["Time",     "10:30 AM"],
              ["Paid",     "Rs. 3,150.00"],
            ].map(([key, val]) => (
              <div key={key} className="flex justify-between py-1.5 border-b border-slate-100 last:border-0">
                <span className="text-xs text-slate-500">{key}</span>
                <span className="text-xs font-semibold text-slate-700">{val}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 mt-4 justify-center">
            <ShieldCheck size={14} style={{ color: "#00A3C4" }} />
            <span className="text-xs" style={{ color: "#00A3C4" }}>
              Transaction secured with 256-bit SSL
            </span>
          </div>
        </div>

        {/* Action buttons with navigation links */}
        <div className="px-6 pb-7 space-y-3">
          <button
            onClick={() => {
              onClose();
              navigate("/patient/bookings"); // 👈 My Bookings පිටුවට යයි
            }}
            className="w-full h-14 rounded-2xl text-white font-bold text-sm transition-all duration-200 active:scale-95"
            style={{
              background: "#0052CC",
              boxShadow: "0 6px 20px rgba(0,82,204,0.4)",
            }}
          >
            Go to My Bookings
          </button>
          <button
            onClick={() => {
              onClose();
              navigate("/patient/overview"); // 👈 Patient Overview පිටුවට යයි
            }}
            className="w-full h-12 rounded-2xl text-slate-500 text-sm font-medium border border-slate-200 hover:bg-slate-50 transition-all"
          >
            Back to Home
          </button>
        </div>
      </div>

      <style>{`
        @keyframes popIn {
          0%   { transform: scale(0.6); opacity: 0; }
          100% { transform: scale(1);   opacity: 1; }
        }
      `}</style>
    </div>
  );
}

// ─────────────────────────────────────────────
// PAYMENT GATEWAY HUB CARD
// ─────────────────────────────────────────────
function PaymentGatewayCard({ onPaySuccess }) {
  const [activeMethod, setActiveMethod] = useState("card");
  const [form, setForm] = useState({ name: "", cardNo: "", expiry: "", cvv: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const newErrors = {};
    if (activeMethod === "card") {
      if (!form.name.trim()) newErrors.name = "Cardholder name is required.";
      if (form.cardNo.replace(/\s/g, "").length < 16)
        newErrors.cardNo = "Enter a valid 16-digit card number.";
      if (form.expiry.length < 7) newErrors.expiry = "Enter a valid expiry date.";
      if (form.cvv.length < 3) newErrors.cvv = "CVV must be 3 or 4 digits.";
    }
    return newErrors;
  };

  const handlePay = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onPaySuccess();
    }, 2000);
  };

  return (
    <div
      className="bg-white rounded-3xl border border-slate-100"
      style={{ boxShadow: "0 8px 30px rgb(0,0,0,0.03)" }}
    >
      <div className="px-6 pt-6 pb-4 border-b border-slate-100">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h3 className="font-bold text-slate-800 text-base">Select Payment Method</h3>
          <span
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
            style={{ background: "#F0FFF9", color: "#00A3C4", border: "1px solid #A7F3E3" }}
          >
            <ShieldCheck size={12} />
            256-bit SSL Encrypted
          </span>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="grid grid-cols-3 gap-3 mb-6">
          {PAYMENT_METHODS.map(({ id, label, icon: Icon }) => {
            const isActive = activeMethod === id;
            return (
              <button
                key={id}
                onClick={() => setActiveMethod(id)}
                className={`
                  flex flex-col items-center gap-2 py-4 px-2 rounded-2xl border-2 text-center
                  transition-all duration-200 font-medium
                  ${isActive
                    ? "border-blue-600 bg-blue-50 text-blue-700"
                    : "border-slate-200 bg-slate-50 text-slate-500 hover:border-slate-300 hover:text-slate-700"}
                `}
              >
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.2 : 1.8}
                />
                <span className="text-xs leading-tight">{label}</span>
              </button>
            );
          })}
        </div>

        <div className="min-h-[180px]">
          {activeMethod === "card" && (
            <CardForm form={form} onChange={handleChange} errors={errors} />
          )}
          {activeMethod === "wallet" && <WalletPanel />}
          {activeMethod === "qr"     && <QRPanel />}
        </div>

        {activeMethod !== "qr" && (
          <button
            onClick={handlePay}
            disabled={loading}
            className="
              w-full h-14 rounded-2xl text-white font-bold text-sm mt-6
              transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2
              disabled:opacity-80 disabled:cursor-not-allowed
            "
            style={{
              background: loading ? "#3b82f6" : "#0052CC",
              boxShadow: loading ? "none" : "0 6px 24px rgba(0,82,204,0.38)",
            }}
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Processing payment…
              </>
            ) : (
              <>
                <Lock size={16} />
                Pay &amp; Confirm Booking ({fmt(TOTAL)})
              </>
            )}
          </button>
        )}

        <div className="flex items-center justify-center gap-3 mt-4">
          {["VISA", "MC", "AMEX"].map((brand) => (
            <span
              key={brand}
              className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-500 border border-slate-200"
            >
              {brand}
            </span>
          ))}
          <span className="text-xs text-slate-400">&amp; more</span>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// ROOT APP COMPONENT
// ─────────────────────────────────────────────
export default function MediVaultCheckout() {
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate(); // 👈 useNavigate සක්‍රීය කරන ලදී

  return (
    <div className="min-h-screen" style={{ background: "#F4F7FE", fontFamily: "'DM Sans', sans-serif" }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&display=swap');
        * { box-sizing: border-box; }
        .animate-spin { animation: spin 0.8s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      <div className="flex">
        <DesktopSidebar />

        <main
          className="flex-1 overflow-y-auto"
          style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        >
          {/* Top workspace bar */}
          <div
            className="sticky top-0 z-40 bg-white border-b border-slate-100 px-4 md:px-8 py-4"
            style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
          >
            <div className="flex items-center gap-3 max-w-5xl mx-auto">
              {/* Back to Sessions Button Linked to Search Page */}
              <button onClick={() => navigate("/patient/search")} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors">
                <ArrowLeft size={16} />
                <span className="hidden sm:inline">Back to Sessions</span>
              </button>
              <div className="w-px h-5 bg-slate-200 mx-1" />
              <h1 className="font-bold text-slate-800 text-base md:text-lg flex items-center gap-2">
                <Lock size={16} style={{ color: "#0052CC" }} />
                Secure Appointment Checkout
              </h1>
            </div>
          </div>

          <div className="max-w-5xl mx-auto px-4 md:px-8 py-6">
            {/* Progress stepper micro-strip */}
            <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1">
              {["Find Doctor", "Select Slot", "Checkout"].map((step, i) => (
                <div key={step} className="flex items-center gap-2 flex-shrink-0">
                  <div className="flex items-center gap-1.5">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                      style={
                        i < 2
                          ? { background: "#0052CC", color: "#fff" }
                          : i === 2
                          ? { background: "#0052CC", color: "#fff" }
                          : { background: "#e2e8f0", color: "#94a3b8" }
                      }
                    >
                      {i < 2 ? "✓" : i + 1}
                    </div>
                    <span
                      className="text-xs font-semibold"
                      style={{ color: i <= 2 ? "#0052CC" : "#94a3b8" }}
                    >
                      {step}
                    </span>
                  </div>
                  {i < 2 && (
                    <div
                      className="w-8 h-px"
                      style={{ background: "#0052CC" }}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-col md:flex-row gap-5">
              <div className="w-full md:hidden">
                <InvoiceCard />
              </div>

              <div className="flex-1 md:flex-[6]">
                <PaymentGatewayCard onPaySuccess={() => setShowSuccess(true)} />
              </div>

              <div className="hidden md:block md:flex-[4]">
                <InvoiceCard />
              </div>
            </div>

            <div className="h-20 md:h-0" />
          </div>
        </main>
      </div>

      <MobileBottomNav />

      {showSuccess && <SuccessModal onClose={() => setShowSuccess(false)} />}
    </div>
  );
}