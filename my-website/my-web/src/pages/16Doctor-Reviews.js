import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // 👈 1. React Router එකතු කරන ලදී (UI වෙනස් නොවේ)
import {
  LayoutDashboard,
  User,
  Link,
  QrCode,
  Calendar,
  Star,
  LogOut,
  Building,
  ChevronDown,
  ShieldCheck,
  MessageSquareText,
  TrendingUp,
  BadgeCheck,
  Menu,
  X,
  Filter,
  Stethoscope,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────
// DATA LAYER: All static mock data for reviews and rating metrics
// ─────────────────────────────────────────────────────────────────

const ratingBreakdown = [
  { stars: 5, count: 284, pct: 74 },
  { stars: 4, count: 67,  pct: 17 },
  { stars: 3, count: 22,  pct: 6  },
  { stars: 2, count: 9,   pct: 2  },
  { stars: 1, count: 4,   pct: 1  },
];

const hospitals = [
  { id: "all",     label: "All Affiliated Locations"   },
  { id: "cch",     label: "City Central Hospital"       },
  { id: "ghc",     label: "General Healthcare Clinic"   },
  { id: "nlmc",    label: "North Lanka Medical Centre"  },
];

const allReviews = [
  {
    id: 1,
    channelId: "#MV-8820",
    stars: 5,
    time: "Yesterday",
    hospital: "cch",
    hospitalLabel: "City Central Hospital",
    comment:
      "Dr. Alwis was extraordinary. He took the time to explain my diagnosis clearly and patiently addressed every question my family had. The care felt genuinely personalised, not rushed. Highly recommend.",
  },
  {
    id: 2,
    channelId: "#MV-7712",
    stars: 5,
    time: "2 days ago",
    hospital: "ghc",
    hospitalLabel: "General Healthcare Clinic",
    comment:
      "Exceptional consultation. The doctor's attention to detail during the examination was impressive. I left feeling confident about my treatment plan and the follow-up schedule was communicated perfectly.",
  },
  {
    id: 3,
    channelId: "#MV-6593",
    stars: 4,
    time: "3 days ago",
    hospital: "cch",
    hospitalLabel: "City Central Hospital",
    comment:
      "Very professional and knowledgeable. The waiting time was slightly longer than expected but the quality of the consultation more than compensated. Will definitely channel again.",
  },
  {
    id: 4,
    channelId: "#MV-5471",
    stars: 5,
    time: "4 days ago",
    hospital: "nlmc",
    hospitalLabel: "North Lanka Medical Centre",
    comment:
      "I have been visiting Dr. Alwis for two years now. The consistency of care and the warmth shown towards patients is remarkable. He remembers context from previous visits which is very reassuring.",
  },
  {
    id: 5,
    channelId: "#MV-4340",
    stars: 4,
    time: "5 days ago",
    hospital: "ghc",
    hospitalLabel: "General Healthcare Clinic",
    comment:
      "Good experience overall. Clear diagnosis and practical advice. The prescription was explained well and alternatives were discussed. Would appreciate slightly more time during the session.",
  },
  {
    id: 6,
    channelId: "#MV-3218",
    stars: 5,
    time: "1 week ago",
    hospital: "cch",
    hospitalLabel: "City Central Hospital",
    comment:
      "Truly one of the best doctors I have encountered in Sri Lanka. The combination of clinical expertise and genuine compassion is rare. My elderly mother felt completely at ease throughout the consultation.",
  },
];

function StarRow({ filled, total = 5, size = 14 }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: total }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={
            i < filled
              ? "fill-amber-400 text-amber-400"
              : "fill-slate-100 text-slate-200"
          }
        />
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────
// SIDEBAR: Left navigation panel with full menu items
// ─────────────────────────────────────────────────────────────────
function Sidebar({ mobileOpen, onClose }) {
  const navigate = useNavigate(); // 👈 useNavigate සක්‍රීය කරන ලදී

  const navItems = [
    { id: "overview",      label: "Overview",                Icon: LayoutDashboard, path: "/doctor/overview" },
    { id: "profile",       label: "Doctor Profile",          Icon: User,            path: "/doctor/profile" },
    { id: "affiliations",  label: "Hospital Affiliations",   Icon: Link,            path: "/doctor/affiliations" },
    { id: "qr",            label: "Patient Consultation & QR Scan",Icon: QrCode,     path: "/doctor/consultation" },
    { id: "schedules",     label: "Schedules & Bookings",    Icon: Calendar,        path: "/doctor/schedules" },
    { id: "reviews",       label: "My Reviews",              Icon: Star,            path: "/doctor/reviews" },
  ];

  const activeId = "reviews";

  return (
    <>
      {/* Mobile backdrop overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-screen z-40 flex flex-col
          w-72 bg-white border-r border-slate-100
          shadow-[0_8px_30px_rgb(0,0,0,0.06)]
          transition-transform duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static lg:shadow-none
        `}
      >
        {/* Sidebar Header (Linked to Home) */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <div onClick={() => navigate("/")} className="flex items-center gap-2.5 cursor-pointer">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "#0052CC" }}
            >
              <Stethoscope size={16} className="text-white" />
            </div>
            <span className="text-[15px] font-semibold text-slate-800 tracking-tight">
              MediVault
            </span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Doctor Profile Snippet (Linked to Profile Management) */}
        <div onClick={() => navigate("/doctor/profile")} className="px-5 py-4 mx-3 mt-3 rounded-2xl bg-slate-50 border border-slate-100 cursor-pointer hover:opacity-90 transition-opacity">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0"
              style={{ background: "#0052CC" }}
            >
              KA
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-800 truncate">
                Dr. Kasun Alwis
              </p>
              <div className="flex items-center gap-1 mt-0.5">
                <BadgeCheck size={12} className="text-emerald-500 flex-shrink-0" />
                <span className="text-[11px] text-emerald-600 font-medium">
                  Verified Practitioner
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Menu Items */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map(({ id, label, Icon, path }) => {
            const isActive = id === activeId;
            return (
              <button
                key={id}
                onClick={() => navigate(path)}
                className={`
                  w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium
                  transition-all duration-150 text-left
                  ${
                    isActive
                      ? "text-white shadow-sm"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                  }
                `}
                style={isActive ? { background: "#0052CC" } : {}}
              >
                <Icon size={16} className={isActive ? "text-white" : "text-slate-400"} />
                <span className="leading-none">{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="px-3 pb-5">
          <button onClick={() => navigate("/login")} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all duration-150">
            <LogOut size={16} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

function AggregateScoreCard() {
  return (
    <div
      className="bg-white rounded-2xl border border-slate-100 p-6 flex flex-col justify-between
                 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
    >
      <div className="flex items-center gap-2 mb-4">
        <div
          className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
          style={{ background: "#EEF4FF", color: "#0052CC" }}
        >
          <TrendingUp size={11} />
          Top 2% Practitioner this month
        </div>
      </div>

      <div>
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-5xl font-extrabold text-slate-900 tracking-tight">
            4.9
          </span>
          <span className="text-lg text-slate-400 font-medium">/ 5.0</span>
        </div>
        <p className="text-xs text-slate-400 mb-3">Combined rating across all locations</p>

        <StarRow filled={5} size={18} />
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2">
        <MessageSquareText size={14} className="text-slate-400" />
        <span className="text-xs text-slate-500">
          Based on{" "}
          <strong className="text-slate-700">386 verified reviews</strong>
        </span>
      </div>
    </div>
  );
}

function RatingBreakdownCard() {
  return (
    <div
      className="bg-white rounded-2xl border border-slate-100 p-6
                 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
    >
      <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
        Rating Distribution
      </h3>

      <div className="space-y-3">
        {ratingBreakdown.map(({ stars, count, pct }) => (
          <div key={stars} className="flex items-center gap-3">
            <div className="flex items-center gap-1 w-14 flex-shrink-0">
              <span className="text-xs font-semibold text-slate-600">{stars}</span>
              <Star size={11} className="fill-amber-400 text-amber-400" />
            </div>

            <div className="flex-1 bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{ width: `${pct}%`, background: "#0052CC", opacity: pct > 0 ? 1 : 0 }}
              />
            </div>

            <div className="w-20 flex-shrink-0 flex items-center justify-end gap-1.5">
              <span className="text-xs font-semibold text-slate-700">{pct}%</span>
              <span className="text-[10px] text-slate-400">({count})</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HospitalFilterBar({ selectedHospital, setSelectedHospital }) {
  const [open, setOpen] = useState(false);

  const selectedLabel =
    hospitals.find((h) => h.id === selectedHospital)?.label || "All Affiliated Locations";

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
        <Filter size={13} />
        <span>Filter Reviews by Practice Location:</span>
      </div>

      <div className="relative">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200
                     rounded-2xl text-sm font-medium text-slate-700 hover:border-slate-300
                     hover:shadow-sm transition-all duration-150 shadow-[0_2px_8px_rgb(0,0,0,0.04)]"
        >
          <Building size={14} className="text-slate-400" />
          <span>{selectedLabel}</span>
          <ChevronDown
            size={13}
            className={`text-slate-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>

        {open && (
          <div
            className="absolute top-full mt-1.5 left-0 bg-white border border-slate-100
                       rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] z-20 py-1.5 min-w-52"
          >
            {hospitals.map((h) => (
              <button
                key={h.id}
                onClick={() => {
                  setSelectedHospital(h.id);
                  setOpen(false);
                }}
                className={`w-full text-left px-4 py-2 text-sm transition-colors duration-100
                  ${
                    selectedHospital === h.id
                      ? "font-semibold"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                style={selectedHospital === h.id ? { color: "#0052CC" } : {}}
              >
                {h.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ReviewCard({ review }) {
  const { channelId, stars, time, hospitalLabel, comment } = review;

  return (
    <div
      className="bg-white rounded-2xl border border-slate-100 p-5
                 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.07)]
                 transition-shadow duration-200"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={13} className="text-emerald-500 flex-shrink-0" />
            <span className="text-xs font-semibold text-slate-600">
              Verified Patient — Channel ID:{" "}
              <span style={{ color: "#0052CC" }}>{channelId}</span>
            </span>
          </div>
        </div>
        <span className="text-[11px] text-slate-400 flex-shrink-0 font-medium">{time}</span>
      </div>

      <div className="mb-3">
        <StarRow filled={stars} size={13} />
      </div>

      <div className="flex items-center gap-1.5 mb-3">
        <Building size={11} className="text-slate-400 flex-shrink-0" />
        <span className="text-[11px] text-slate-400 font-medium">
          Channeled at:{" "}
          <span className="text-slate-600 font-semibold">{hospitalLabel}</span>
        </span>
      </div>

      <p className="text-sm text-slate-600 leading-relaxed">{comment}</p>
    </div>
  );
}

function EmptyReviews({ hospitalLabel }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
        style={{ background: "#EEF4FF" }}
      >
        <MessageSquareText size={24} style={{ color: "#0052CC" }} />
      </div>
      <h4 className="text-sm font-semibold text-slate-700 mb-1.5">
        No reviews found
      </h4>
      <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
        There are currently no patient reviews for{" "}
        <strong className="text-slate-600">{hospitalLabel}</strong>. Verified
        feedback submitted post-consultation will appear here.
      </p>
    </div>
  );
}

export default function MediVaultReviews() {
  const navigate = useNavigate(); // 👈 useNavigate සක්‍රීය කරන ලදී

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedHospital, setSelectedHospital] = useState("all");

  const filteredReviews =
    selectedHospital === "all"
      ? allReviews
      : allReviews.filter((r) => r.hospital === selectedHospital);

  const selectedHospitalLabel =
    hospitals.find((h) => h.id === selectedHospital)?.label || "";

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setSidebarOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="flex h-screen overflow-hidden" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&display=swap');
        * { font-family: 'DM Sans', sans-serif; box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 99px; }
      `}</style>

      <Sidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main
        className="flex-1 overflow-y-auto min-w-0"
        style={{ background: "#F4F7FE" }}
      >
        {/* Mobile Top Bar */}
        <div className="lg:hidden sticky top-0 z-20 bg-white border-b border-slate-100 px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-slate-500 hover:text-slate-700 transition-colors"
          >
            <Menu size={20} />
          </button>
          <div onClick={() => navigate("/")} className="flex items-center gap-2 cursor-pointer">
            <div
              className="w-6 h-6 rounded-md flex items-center justify-center"
              style={{ background: "#0052CC" }}
            >
              <Stethoscope size={12} className="text-white" />
            </div>
            <span className="text-sm font-semibold text-slate-800">MediVault</span>
          </div>
        </div>

        <div className="px-5 py-6 lg:px-8 lg:py-8 max-w-5xl mx-auto">
          {/* Page Title Header */}
          <div className="mb-7">
            <h1 className="text-xl lg:text-2xl font-extrabold text-slate-900 tracking-tight mb-1">
              Patient Reviews &amp; Performance Analytics
            </h1>
            <p className="text-sm text-slate-400 font-medium">
              Monitor patient satisfaction, track feedback trends, and review verified testimonials.
            </p>
          </div>

          {/* SECTION 1: Aggregate Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
            <div className="md:col-span-2">
              <AggregateScoreCard />
            </div>

            <div className="md:col-span-3">
              <RatingBreakdownCard />
            </div>
          </div>

          {/* SECTION 2: Hospital Filter Control Bar */}
          <div
            className="bg-white rounded-2xl border border-slate-100 px-5 py-4 mb-6
                       shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
          >
            <HospitalFilterBar
              selectedHospital={selectedHospital}
              setSelectedHospital={setSelectedHospital}
            />
          </div>

          {/* SECTION 3: Patient Testimonials Feed */}
          <div>
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h2 className="text-base font-bold text-slate-800 mb-0.5">
                  Recent Patient Testimonials
                </h2>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Verified, encrypted anonymous feedback submitted by patients post-consultation.
                </p>
              </div>
              {filteredReviews.length > 0 && (
                <div
                  className="flex-shrink-0 px-3 py-1 rounded-full text-xs font-bold"
                  style={{ background: "#EEF4FF", color: "#0052CC" }}
                >
                  {filteredReviews.length} Reviews
                </div>
              )}
            </div>

            {filteredReviews.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                <EmptyReviews hospitalLabel={selectedHospitalLabel} />
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filteredReviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            )}
          </div>

          <div className="h-8" />
        </div>
      </main>
    </div>
  );
}