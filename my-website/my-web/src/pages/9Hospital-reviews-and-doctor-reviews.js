import { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 1. React Router එකතු කරන ලදී (UI වෙනස් නොවේ)
import {
  LayoutDashboard,
  Building,
  UserPlus,
  Calendar,
  Star,
  LogOut,
  Filter,
  Flag,
  CheckCircle,
  CheckSquare,
  BadgeCheck,
  Menu,
  X,
  TrendingUp,
  Users,
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// STATIC DATA — Hospital reviews and doctor reviews datasets
// Each object represents one patient review entry fed into the Reviews Feed
// ─────────────────────────────────────────────────────────────────────────────
const HOSPITAL_REVIEWS = [
  {
    id: 1,
    patientId: "MV-4091",
    rating: 5,
    date: "2 hours ago",
    body: "Exceptional experience from the moment I walked in. The reception staff were incredibly welcoming, the wards were immaculate, and every department communicated seamlessly. The discharge process was smooth and the nursing team was attentive throughout my stay.",
    acknowledged: false,
  },
  {
    id: 2,
    patientId: "MV-3872",
    rating: 4,
    date: "Yesterday",
    body: "Very clean and well-managed facility. The radiology department is state-of-the-art and the waiting times for emergency care were impressively short. Could improve cafeteria options for outpatient companions.",
    acknowledged: true,
  },
  {
    id: 3,
    patientId: "MV-5103",
    rating: 5,
    date: "2 days ago",
    body: "The hospital's infrastructure and hygiene standards are among the best I have experienced. The pharmacy was well-stocked and the billing process was transparent. Highly recommend for anyone seeking quality care.",
    acknowledged: false,
  },
  {
    id: 4,
    patientId: "MV-2249",
    rating: 3,
    date: "4 days ago",
    body: "Decent facilities overall. The OPD was a bit crowded on my visit but staff managed it professionally. Parking space needs improvement, and the digital queue system had occasional glitches during peak hours.",
    acknowledged: false,
  },
  {
    id: 5,
    patientId: "MV-6781",
    rating: 4,
    date: "1 week ago",
    body: "Good hospital with a strong emphasis on patient dignity and privacy. The signage throughout the building could be improved for first-time visitors. Administrative staff were helpful and patient-focused.",
    acknowledged: true,
  },
];

const DOCTOR_REVIEWS = [
  {
    id: 101,
    patientId: "MV-7721",
    doctor: "Dr. Alwis",
    rating: 5,
    date: "3 hours ago",
    body: "Dr. Alwis took the time to explain my diagnosis in clear, understandable language. She was thorough, compassionate, and never made me feel rushed. The follow-up notes she provided were detailed and genuinely helpful for my recovery.",
    acknowledged: false,
  },
  {
    id: 102,
    patientId: "MV-8834",
    doctor: "Dr. Nishantha",
    rating: 4,
    date: "5 hours ago",
    body: "Dr. Nishantha's expertise in cardiology is evident from the first consultation. He recommended a precise treatment plan and answered all my family's questions with patience and clarity. Recovery has been excellent under his guidance.",
    acknowledged: false,
  },
  {
    id: 103,
    patientId: "MV-4456",
    doctor: "Dr. Alwis",
    rating: 5,
    date: "Yesterday",
    body: "Outstanding physician. Dr. Alwis identified my condition quickly and ordered exactly the right tests. Her bedside manner puts patients at ease during a very stressful time. I would not hesitate to recommend her to anyone.",
    acknowledged: true,
  },
  {
    id: 104,
    patientId: "MV-9012",
    doctor: "Dr. Nishantha",
    rating: 3,
    date: "3 days ago",
    body: "Competent doctor who clearly knows his field. I felt the consultation was slightly shorter than I needed, and follow-up communication through the patient portal could be faster. Overall a positive experience.",
    acknowledged: false,
  },
  {
    id: 105,
    patientId: "MV-3300",
    doctor: "Dr. Alwis",
    rating: 4,
    date: "5 days ago",
    body: "Dr. Alwis has a calm and reassuring presence that made my pre-surgery anxiety much more manageable. The operation went smoothly and her post-operative care was meticulous.",
    acknowledged: false,
  },
  {
    id: 106,
    patientId: "MV-1198",
    doctor: "Dr. Nishantha",
    rating: 5,
    date: "1 week ago",
    body: "Exceptional cardiologist who combines technical skill with genuine empathy. Dr. Nishantha caught an issue that had been missed elsewhere, and his treatment approach has significantly improved my quality of life.",
    acknowledged: true,
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// STAR BREAKDOWN DATA — used for the 5→1 star horizontal bar chart
// percentages represent the distribution of ratings across all 1,420 reviews
// ─────────────────────────────────────────────────────────────────────────────
const STAR_BREAKDOWN = [
  { stars: 5, count: 930, pct: 65 },
  { stars: 4, count: 341, pct: 24 },
  { stars: 3, count: 99, pct: 7 },
  { stars: 2, count: 36, pct: 2.5 },
  { stars: 1, count: 14, pct: 1 },
];

// ─────────────────────────────────────────────────────────────────────────────
// StarDisplay — renders N gold-filled stars and (5-N) empty star outlines
// ─────────────────────────────────────────────────────────────────────────────
function StarDisplay({ rating, size = 16 }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          className={n <= rating ? "text-amber-400 fill-amber-400" : "text-slate-200 fill-slate-200"}
        />
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SidebarNavItem — a single navigation link in the left sidebar
// ─────────────────────────────────────────────────────────────────────────────
function SidebarNavItem({ Icon, label, active, onClick }) { // 👈 onClick prop එකතු කරන ලදී
  return (
    <button
      onClick={onClick} // 👈 බටන් එක ක්ලික් කිරීම සම්බන්ධ කරන ලදී
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left
        ${active
          ? "bg-[#0052CC] text-white shadow-md shadow-blue-200"
          : "text-slate-500 hover:bg-slate-100 hover:text-slate-700"
        }`}
    >
      <Icon size={20} className={active ? "text-white" : "text-slate-400"} />
      <span className="hidden lg:block font-medium text-sm">{label}</span>
    </button>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Sidebar — full left-column navigation panel
// ─────────────────────────────────────────────────────────────────────────────
function Sidebar() {
  const navigate = useNavigate(); // 👈 useNavigate සක්‍රීය කරන ලදී

  const navItems = [
    { Icon: LayoutDashboard, label: "Overview",            path: "/hospital/overview", active: false },
    { Icon: Building,        label: "Hospital Profile",    path: "/hospital/profile",  active: false },
    { Icon: UserPlus,        label: "Doctor Recruitment",  path: "/hospital/staff",    active: false },
    { Icon: Calendar,        label: "Bookings & Schedules",path: "/hospital/bookings", active: false },
    { Icon: Star,            label: "Reviews & Feedback",  path: "/hospital/reviews",  active: true }, 
  ];

  return (
    <aside className="hidden md:flex flex-col md:w-20 lg:w-72 h-screen sticky top-0 bg-white border-r border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
      {/* ── Brand Header Linked ── */}
      <div 
        onClick={() => navigate('/')} 
        className="flex items-center gap-3 px-5 py-6 border-b border-slate-100 cursor-pointer"
      >
        <div className="w-9 h-9 rounded-xl bg-[#0052CC] flex items-center justify-center flex-shrink-0">
          <Star size={18} className="text-white fill-white" />
        </div>
        <span className="hidden lg:block text-[#0A1B3D] font-semibold text-lg tracking-tight">
          MediVault
        </span>
      </div>

      {/* ── Hospital Profile Snippet ── */}
      <div className="flex items-center gap-3 px-4 py-4 mx-3 mt-4 rounded-2xl bg-slate-50 border border-slate-100">
        <div className="w-9 h-9 rounded-full bg-[#0052CC]/10 flex items-center justify-center flex-shrink-0">
          <span className="text-[#0052CC] font-bold text-xs">CC</span>
        </div>
        <div className="hidden lg:flex flex-col min-w-0">
          <span className="text-slate-800 font-semibold text-sm truncate">City Central Hospital</span>
          <div className="flex items-center gap-1 mt-0.5">
            <BadgeCheck size={13} className="text-emerald-500" />
            <span className="text-emerald-600 text-xs font-medium">Verified</span>
          </div>
        </div>
      </div>

      {/* ── Navigation Menu Linked ── */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ Icon, label, active, path }) => (
          <SidebarNavItem 
            key={label} 
            Icon={Icon} 
            label={label} 
            active={active} 
            onClick={() => navigate(path)} // 👈 අදාළ පිටුවට යොමු කිරීම
          />
        ))}
      </nav>

      {/* ── Logout Button Linked ── */}
      <div className="px-3 py-5 border-t border-slate-100">
        <button 
          onClick={() => navigate('/')} // 👈 Logout එක Home පිටුවට සම්බන්ධ කිරීම
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-50 hover:text-red-500 transition-colors duration-200"
        >
          <LogOut size={20} />
          <span className="hidden lg:block font-medium text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MobileTopBar — shown only on mobile (sm)
// ─────────────────────────────────────────────────────────────────────────────
function MobileTopBar({ drawerOpen, setDrawerOpen }) {
  const navigate = useNavigate(); // 👈 useNavigate සක්‍රීය කරන ලදී

  return (
    <header className="md:hidden flex items-center justify-between px-4 py-4 bg-white border-b border-slate-100 sticky top-0 z-30">
      <div 
        onClick={() => navigate('/')} 
        className="flex items-center gap-2 cursor-pointer"
      >
        <div className="w-8 h-8 rounded-xl bg-[#0052CC] flex items-center justify-center">
          <Star size={15} className="text-white fill-white" />
        </div>
        <span className="text-[#0A1B3D] font-semibold text-base">MediVault</span>
      </div>
      <button
        onClick={() => setDrawerOpen(true)}
        className="h-12 w-12 flex items-center justify-center rounded-xl hover:bg-slate-100 transition-colors"
        aria-label="Open navigation menu"
      >
        <Menu size={22} className="text-slate-600" />
      </button>
    </header>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MobileDrawer — full-screen overlay navigation menu for mobile viewports
// ─────────────────────────────────────────────────────────────────────────────
function MobileDrawer({ open, onClose }) {
  const navigate = useNavigate(); // 👈 useNavigate සක්‍රීය කරන ලදී

  const navItems = [
    { Icon: LayoutDashboard, label: "Overview",            path: "/hospital/overview", active: false },
    { Icon: Building,        label: "Hospital Profile",    path: "/hospital/profile",  active: false },
    { Icon: UserPlus,        label: "Doctor Recruitment",  path: "/hospital/staff",    active: false },
    { Icon: Calendar,        label: "Bookings & Schedules",path: "/hospital/bookings", active: false },
    { Icon: Star,            label: "Reviews & Feedback",  path: "/hospital/reviews",  active: true },
  ];

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 bg-black/40 md:hidden"
      onClick={onClose}
    >
      <div
        className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-slate-100">
          <div 
            onClick={() => { navigate('/'); onClose(); }} 
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-[#0052CC] flex items-center justify-center">
              <Star size={15} className="text-white fill-white" />
            </div>
            <span className="text-[#0A1B3D] font-semibold">MediVault</span>
          </div>
          <button onClick={onClose} className="h-10 w-10 flex items-center justify-center rounded-xl hover:bg-slate-100">
            <X size={20} className="text-slate-500" />
          </button>
        </div>

        <div className="flex items-center gap-3 px-4 py-3 mx-3 mt-4 rounded-2xl bg-slate-50 border border-slate-100">
          <div className="w-9 h-9 rounded-full bg-[#0052CC]/10 flex items-center justify-center flex-shrink-0">
            <span className="text-[#0052CC] font-bold text-xs">CC</span>
          </div>
          <div>
            <p className="text-slate-800 font-semibold text-sm">City Central Hospital</p>
            <div className="flex items-center gap-1 mt-0.5">
              <BadgeCheck size={13} className="text-emerald-500" />
              <span className="text-emerald-600 text-xs font-medium">Verified</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(({ Icon, label, active, path }) => (
            <button
              key={label}
              onClick={() => { navigate(path); onClose(); }} // 👈 මොබයිල් මෙනු ක්ලික් කිරීම් ලින්ක් කළා
              className={`w-full flex items-center gap-3 px-4 h-12 rounded-xl transition-colors text-left
                ${active ? "bg-[#0052CC] text-white" : "text-slate-500 hover:bg-slate-100"}`}
            >
              <Icon size={20} />
              <span className="font-medium text-sm">{label}</span>
            </button>
          ))}
        </nav>

        <div className="px-3 py-5 border-t border-slate-100">
          <button 
            onClick={() => { navigate('/'); onClose(); }} // 👈 මොබයිල් Logout ලින්ක් කළා
            className="w-full flex items-center gap-3 px-4 h-12 rounded-xl text-slate-400 hover:bg-red-50 hover:text-red-500 transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// OverallRatingCard — left 40% analytics block
// ─────────────────────────────────────────────────────────────────────────────
function OverallRatingCard() {
  return (
    <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-6 flex flex-col justify-center items-center text-center gap-3">
      <div className="w-20 h-20 rounded-full bg-[#00A3C4]/10 flex items-center justify-center mb-1">
        <span className="text-3xl font-bold text-[#0052CC]">4.8</span>
      </div>
      <p className="text-slate-500 text-sm font-medium">out of 5.0</p>
      <StarDisplay rating={5} size={24} />
      <div className="flex items-center gap-2 mt-1">
        <Users size={15} className="text-slate-400" />
        <span className="text-slate-500 text-sm">Based on <span className="font-semibold text-slate-700">1,420 reviews</span></span>
      </div>
      <div className="mt-2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-100">
        <TrendingUp size={13} className="text-emerald-500" />
        <span className="text-emerald-600 text-xs font-medium">+0.2 vs last quarter</span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// RatingBreakdownCard — right 60% analytics block
// ─────────────────────────────────────────────────────────────────────────────
function RatingBreakdownCard() {
  return (
    <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-6">
      <h3 className="text-slate-700 font-semibold text-sm mb-5">Rating Distribution</h3>
      <div className="space-y-3">
        {STAR_BREAKDOWN.map(({ stars, count, pct }) => (
          <div key={stars} className="flex items-center gap-3">
            <div className="flex items-center gap-1 w-14 flex-shrink-0">
              <span className="text-sm font-medium text-slate-600">{stars}</span>
              <Star size={13} className="text-amber-400 fill-amber-400" />
            </div>
            <div className="flex-1 h-2.5 bg-slate-100 rounded-2xl overflow-hidden">
              <div
                className="h-full rounded-2xl bg-[#00A3C4]"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="flex items-center gap-2 w-24 flex-shrink-0 justify-end">
              <span className="text-slate-500 text-xs">{pct}%</span>
              <span className="text-slate-400 text-xs">({count})</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FilterPanel — horizontal control bar between analytics and reviews feed
// ─────────────────────────────────────────────────────────────────────────────
function FilterPanel({ activeTab, setActiveTab, doctorFilter, setDoctorFilter }) {
  const tabs = ["Hospital Reviews", "Doctor Reviews"];
  const doctors = ["All Doctors", "Dr. Alwis", "Dr. Nishantha"];

  return (
    <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-4 flex flex-wrap items-center gap-3">
      <div className="flex items-center bg-slate-100 rounded-xl p-1 gap-1">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 min-h-[36px]
              ${activeTab === tab
                ? "bg-[#0052CC] text-white shadow-sm"
                : "text-slate-500 hover:text-slate-700"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div
        className={`flex items-center gap-2 transition-opacity duration-200 ml-auto
          ${activeTab === "Doctor Reviews" ? "opacity-100" : "opacity-30 pointer-events-none"}`}
      >
        <Filter size={16} className="text-slate-400 flex-shrink-0" />
        <select
          value={doctorFilter}
          onChange={(e) => setDoctorFilter(e.target.value)}
          className="border border-slate-200 rounded-2xl text-sm text-slate-600 px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-[#0052CC]/30 focus:border-[#0052CC] cursor-pointer min-h-[40px]"
        >
          {doctors.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ReviewCard — single review block in the feed
// ─────────────────────────────────────────────────────────────────────────────
function ReviewCard({ review, showDoctorBadge }) {
  const [flagged, setFlagged] = useState(false);
  const [acked, setAcked] = useState(review.acknowledged);

  const initials = review.patientId.replace("MV-", "").slice(0, 2);

  return (
    <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 p-5 transition-all duration-200 hover:shadow-[0_12px_40px_rgb(0,0,0,0.07)]">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#0052CC]/10 flex items-center justify-center flex-shrink-0">
            <span className="text-[#0052CC] font-bold text-xs">{initials}</span>
          </div>
          <div>
            <p className="text-slate-700 font-semibold text-sm">Patient ID: {review.patientId}</p>
            <StarDisplay rating={review.rating} size={14} />
          </div>
        </div>
        <span className="text-slate-400 text-xs flex-shrink-0 pt-1">{review.date}</span>
      </div>

      {showDoctorBadge && review.doctor && (
        <div className="mt-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#00A3C4]/10 border border-[#00A3C4]/20 text-[#007A94] text-xs font-medium">
            <CheckCircle size={11} />
            Assigned to: {review.doctor}
          </span>
        </div>
      )}

      <p className="mt-3 text-slate-600 text-sm leading-relaxed">{review.body}</p>

      <div className="mt-4 pt-3 border-t border-slate-50 flex items-center gap-3">
        <button
          onClick={() => setAcked(!acked)}
          className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors
            ${acked
              ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
              : "text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 border border-transparent"
            }`}
        >
          <CheckSquare size={13} />
          {acked ? "Acknowledged" : "Acknowledge"}
        </button>

        <button
          onClick={() => setFlagged(!flagged)}
          className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors
            ${flagged
              ? "bg-red-50 text-red-500 border border-red-200"
              : "text-slate-400 hover:text-red-500 hover:bg-red-50 border border-transparent"
            }`}
        >
          <Flag size={13} />
          {flagged ? "Flagged" : "Flag Review"}
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// EmptyState — displayed when the filtered reviews list is empty
// ─────────────────────────────────────────────────────────────────────────────
function EmptyState({ doctorFilter }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-12 flex flex-col items-center text-center gap-4">
      <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center">
        <Star size={28} className="text-slate-300" />
      </div>
      <div>
        <p className="text-slate-700 font-semibold text-base">No Reviews Found</p>
        <p className="text-slate-400 text-sm mt-1">
          {doctorFilter !== "All Doctors"
            ? `There are no reviews for ${doctorFilter} yet.`
            : "No reviews match the current filter."}
        </p>
      </div>
      <div className="mt-2 px-4 py-2 rounded-xl bg-slate-50 border border-slate-100">
        <p className="text-slate-400 text-xs">Reviews will appear here once patients submit feedback.</p>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ReviewsFeed — the scrollable vertical list of ReviewCard components
// ─────────────────────────────────────────────────────────────────────────────
function ReviewsFeed({ activeTab, doctorFilter }) {
  const isDoctor = activeTab === "Doctor Reviews";
  const rawList = isDoctor ? DOCTOR_REVIEWS : HOSPITAL_REVIEWS;

  const filteredList = isDoctor && doctorFilter !== "All Doctors"
    ? rawList.filter((r) => r.doctor === doctorFilter)
    : rawList;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-slate-600 text-sm">
          <span className="font-semibold text-slate-800">{filteredList.length}</span>{" "}
          {filteredList.length === 1 ? "review" : "reviews"} found
        </p>
        {isDoctor && doctorFilter !== "All Doctors" && (
          <span className="text-xs text-[#007A94] font-medium bg-[#00A3C4]/10 px-3 py-1 rounded-full">
            Filtered: {doctorFilter}
          </span>
        )}
      </div>

      {filteredList.length === 0 ? (
        <EmptyState doctorFilter={doctorFilter} />
      ) : (
        <div className="space-y-4">
          {filteredList.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              showDoctorBadge={isDoctor}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// App — root component and state orchestrator
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Hospital Reviews");
  const [doctorFilter, setDoctorFilter] = useState("All Doctors");

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === "Hospital Reviews") setDoctorFilter("All Doctors");
  };

  return (
    <div className="min-h-screen bg-[#F4F7FE] flex">

      {/* Left Column: Sidebar (Wired up) */}
      <Sidebar />

      {/* Mobile Component Canvas */}
      <MobileTopBar drawerOpen={drawerOpen} setDrawerOpen={setDrawerOpen} />
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      {/* Right Column: Main Workspace */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto pt-4 md:pt-8">

          {/* Page Header */}
          <div className="mb-6 md:mb-8">
            <h1 className="text-[#0A1B3D] text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight">
              Reviews & Patient Feedback
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              Monitor ratings and feedback for your hospital and medical staff.
            </p>
          </div>

          {/* Analytics Summary Row */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="w-full md:w-2/5">
              <OverallRatingCard />
            </div>
            <div className="w-full md:w-3/5">
              <RatingBreakdownCard />
            </div>
          </div>

          {/* Interactive Filter Control Panel */}
          <div className="mb-6">
            <FilterPanel
              activeTab={activeTab}
              setActiveTab={handleTabChange}
              doctorFilter={doctorFilter}
              setDoctorFilter={setDoctorFilter}
            />
          </div>

          {/* Reviews Feed */}
          <ReviewsFeed activeTab={activeTab} doctorFilter={doctorFilter} />

          <div className="h-8" />
        </div>
      </main>
    </div>
  );
}