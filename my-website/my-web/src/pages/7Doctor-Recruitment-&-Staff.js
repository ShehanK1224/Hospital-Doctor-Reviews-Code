import { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 1. React Router එකතු කරන ලදී (UI එකට හානි නොවේ)
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Star,
  Search,
  Send,
  FileText,
  X,
  CheckCircle,
  UserX,
  ChevronRight,
  Bell,
  Settings,
  LogOut,
  Menu,
  Stethoscope,
  Mail,
  Shield,
  Briefcase,
  AlertTriangle,
  Eye,
  Filter,
  TrendingUp,
  Hospital,
  Home,
} from "lucide-react";

// ─────────────────────────────────────────────
// MOCK DATA — external doctors available for invitation
// ─────────────────────────────────────────────
const EXTERNAL_DOCTORS = [
  { id: 1, name: "Dr. Priya Nandakumar", specialization: "Cardiothoracic Surgery", rating: 4.9, reviews: 214, avatar: "PN", verified: true },
  { id: 2, name: "Dr. Ruwan Wijesinghe", specialization: "Neurology", rating: 4.8, reviews: 178, avatar: "RW", verified: true },
  { id: 3, name: "Dr. Amara Perera", specialization: "Pediatric Oncology", rating: 4.7, reviews: 130, avatar: "AP", verified: false },
  { id: 4, name: "Dr. Fathima Rizwan", specialization: "Obstetrics & Gynecology", rating: 4.9, reviews: 302, avatar: "FR", verified: true },
  { id: 5, name: "Dr. Sanjay Mehta", specialization: "Orthopedic Surgery", rating: 4.6, reviews: 95, avatar: "SM", verified: true },
];

// ─────────────────────────────────────────────
// MOCK DATA — inbound CV applications from doctors
// ─────────────────────────────────────────────
const CV_APPLICATIONS = [
  {
    id: 1, name: "Dr. Lakshmi Subramaniam", specialization: "Endocrinology", avatar: "LS",
    experience: "12 years", education: "MBBS (Colombo), MD (PGIM)", slmc: "SLMC/2011/4892",
    skills: ["Diabetes Management", "Thyroid Disorders", "Metabolic Syndrome"],
    summary: "Highly experienced endocrinologist with extensive ICU background and research publications in peer-reviewed journals.",
    submittedDate: "June 1, 2026",
  },
  {
    id: 2, name: "Dr. Kasun Jayasuriya", specialization: "Radiology", avatar: "KJ",
    experience: "8 years", education: "MBBS (Kelaniya), MD Radiology (PGIM)", slmc: "SLMC/2015/7231",
    skills: ["MRI Interpretation", "CT Angiography", "Interventional Radiology"],
    summary: "Specialized in diagnostic imaging with a focus on oncological radiology and musculoskeletal imaging.",
    submittedDate: "May 30, 2026",
  },
  {
    id: 3, name: "Dr. Nishara Fernando", specialization: "Anesthesiology", avatar: "NF",
    experience: "6 years", education: "MBBS (Ruhuna), DA (Sri Lanka)", slmc: "SLMC/2018/3341",
    skills: ["Regional Anesthesia", "Pain Management", "ICU Critical Care"],
    summary: "Proficient anesthesiologist experienced in complex surgeries and multi-disciplinary pain management clinics.",
    submittedDate: "June 3, 2026",
  },
];

// ─────────────────────────────────────────────
// MOCK DATA — active medical staff currently enrolled
// ─────────────────────────────────────────────
const ACTIVE_STAFF = [
  { id: 1, name: "Dr. Chamari Dissanayake", department: "Cardiology", slmc: "SLMC/2008/1124", rating: 4.9, reviews: 120, avatar: "CD", joinDate: "Jan 2022" },
  { id: 2, name: "Dr. Naveen Kumar", department: "General Surgery", slmc: "SLMC/2012/5521", rating: 4.7, reviews: 88, avatar: "NK", joinDate: "Mar 2021" },
  { id: 3, name: "Dr. Ayesha Hashim", department: "Dermatology", slmc: "SLMC/2016/9901", rating: 4.8, reviews: 203, avatar: "AH", joinDate: "Jul 2023" },
  { id: 4, name: "Dr. Tharaka Bandara", department: "ENT Surgery", slmc: "SLMC/2014/6677", rating: 4.6, reviews: 67, avatar: "TB", joinDate: "Nov 2022" },
  { id: 5, name: "Dr. Maleesha Silva", department: "Psychiatry", slmc: "SLMC/2010/2234", rating: 4.9, reviews: 154, avatar: "MS", joinDate: "Aug 2020" },
  { id: 6, name: "Dr. Roshan Perera", department: "Neurosurgery", slmc: "SLMC/2007/0891", rating: 4.8, reviews: 311, avatar: "RP", joinDate: "Feb 2019" },
];

// ─────────────────────────────────────────────
// SIDEBAR NAV ITEMS — matches MediVault design system
// ─────────────────────────────────────────────
const NAV_ITEMS = [
  { icon: Home, label: "Overview", id: "overview" },
  { icon: LayoutDashboard, label: "Profile", id: "profile" },
  { icon: UserPlus, label: "Doctor Recruitment", id: "recruitment", active: true },
  { icon: Users, label: "Patients", id: "patients" },
  { icon: TrendingUp, label: "Analytics", id: "analytics" },
  { icon: Settings, label: "Settings", id: "settings" },
];

// ─────────────────────────────────────────────
// HELPER — render star rating visually
// ─────────────────────────────────────────────
function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={12}
          className={s <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-slate-200 fill-slate-200"}
        />
      ))}
      <span className="ml-1 text-xs font-semibold text-slate-600">{rating}</span>
    </div>
  );
}

// ─────────────────────────────────────────────
// HELPER — Avatar initials badge
// ─────────────────────────────────────────────
function Avatar({ initials, size = "md", color = "blue" }) {
  const sizes = { sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-12 h-12 text-base" };
  const colors = {
    blue: "bg-gradient-to-br from-[#0052CC] to-[#00A3C4]",
    teal: "bg-gradient-to-br from-[#00A3C4] to-[#0052CC]",
    purple: "bg-gradient-to-br from-violet-500 to-purple-600",
  };
  return (
    <div className={`${sizes[size]} ${colors[color]} rounded-2xl flex items-center justify-center text-white font-bold flex-shrink-0 shadow-sm`}>
      {initials}
    </div>
  );
}

// ─────────────────────────────────────────────
// DEFAULT POLICY TEXT — pre-filled template for hospital policies
// ─────────────────────────────────────────────
const DEFAULT_POLICY = `MEDIVAULT HOSPITAL — DOCTOR ENGAGEMENT POLICY

Dear Doctor,

We are pleased to extend this formal invitation to join our medical team. Please review the following institutional policies and terms:

1. PROFESSIONAL CONDUCT
   - All doctors must adhere to the SLMC Code of Ethics at all times.
   - Professional attire and conduct is mandatory within hospital premises.

2. APPOINTMENT & SCHEDULING
   - All consultations must be registered via the MediVault platform.
   - A minimum of 48-hour notice is required for schedule modifications.

3. PATIENT PRIVACY & DATA SECURITY
   - All patient records are confidential under the Health Data Protection Act.
   - Unauthorized disclosure of patient information is strictly prohibited.

4. REMUNERATION & BILLING
   - Consultation fees will be processed through MediVault's payment system.
   - Monthly settlements will be processed on the 5th of each calendar month.

5. TERMINATION POLICY
   - Either party may terminate the engagement with 30 days written notice.

By proceeding, you agree to all above terms and conditions.

Sincerely,
Hospital Administration — MediVault`;

// ══════════════════════════════════════════════════════════════════
// MODAL: INVITE DOCTOR — policy text area + send email CTA
// ══════════════════════════════════════════════════════════════════
function InviteModal({ doctor, onClose }) {
  const [policy, setPolicy] = useState(DEFAULT_POLICY);
  const [sent, setSent] = useState(false);

  function handleSend() {
    setSent(true);
    setTimeout(onClose, 1800);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        style={{ boxShadow: "0 25px 80px rgba(0,82,204,0.18)" }}
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#00A3C4] to-[#0052CC] flex items-center justify-center">
              <Mail size={18} className="text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">Send Invitation</h3>
              <p className="text-xs text-slate-500">To {doctor.name}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-slate-100 transition-colors">
            <X size={18} className="text-slate-500" />
          </button>
        </div>

        <div className="px-6 pt-4">
          <div className="flex items-center gap-3 p-4 bg-[#F4F7FE] rounded-2xl border border-slate-100">
            <Avatar initials={doctor.avatar} color="teal" />
            <div>
              <p className="font-semibold text-slate-800">{doctor.name}</p>
              <p className="text-xs text-slate-500">{doctor.specialization}</p>
              <StarRating rating={doctor.rating} />
            </div>
          </div>
        </div>

        <div className="px-6 pt-5">
          <div className="flex items-center gap-2 mb-2">
            <Shield size={14} className="text-[#0052CC]" />
            <label className="text-sm font-semibold text-slate-700">
              Hospital's Terms, Rules & Conditions Policy
            </label>
          </div>
          <p className="text-xs text-slate-400 mb-3">
            Customize and edit your institutional policies below. This will be emailed to the doctor along with their secure joining link.
          </p>
          <textarea
            className="w-full h-64 p-4 text-xs text-slate-700 bg-[#F4F7FE] border border-slate-200 rounded-2xl resize-none focus:outline-none focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/10 transition-all font-mono leading-relaxed"
            value={policy}
            onChange={(e) => setPolicy(e.target.value)}
            placeholder="Type your hospital's terms and conditions here..."
          />
        </div>

        <div className="p-6">
          {sent ? (
            <div className="flex items-center justify-center gap-2 p-4 bg-emerald-50 text-emerald-600 rounded-2xl font-semibold">
              <CheckCircle size={18} />
              Invitation email sent successfully!
            </div>
          ) : (
            <button
              onClick={handleSend}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-[#00A3C4] to-[#0052CC] text-white font-semibold rounded-2xl hover:opacity-90 active:scale-[0.99] transition-all h-12 shadow-lg shadow-[#0052CC]/20"
            >
              <Send size={16} />
              Send Email Invitation Link
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// MODAL: CV REVIEW — detailed CV view + policy + confirmation email
// ══════════════════════════════════════════════════════════════════
function CVReviewModal({ applicant, onClose }) {
  const [policy, setPolicy] = useState(DEFAULT_POLICY);
  const [sent, setSent] = useState(false);
  const [tab, setTab] = useState("cv");

  function handleSendConfirmation() {
    setSent(true);
    setTimeout(onClose, 1800);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        style={{ boxShadow: "0 25px 80px rgba(0,82,204,0.18)" }}
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#0052CC] to-violet-600 flex items-center justify-center">
              <FileText size={18} className="text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">CV Review</h3>
              <p className="text-xs text-slate-500">{applicant.name}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-slate-100 transition-colors">
            <X size={18} className="text-slate-500" />
          </button>
        </div>

        <div className="flex mx-6 mt-4 gap-2 p-1 bg-[#F4F7FE] rounded-2xl">
          {[
            { id: "cv", label: "CV Details", icon: FileText },
            { id: "policy", label: "Offer Policy", icon: Shield },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-sm font-semibold rounded-xl transition-all ${
                tab === id
                  ? "bg-white text-[#0052CC] shadow-sm border border-slate-100"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>

        <div className="px-6 pt-4 pb-2">
          {tab === "cv" && (
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-[#F4F7FE] rounded-2xl border border-slate-100">
                <Avatar initials={applicant.avatar} size="lg" color="blue" />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-800 text-base">{applicant.name}</p>
                  <p className="text-sm text-[#00A3C4] font-medium">{applicant.specialization}</p>
                  <p className="text-xs text-slate-500 mt-0.5">SLMC Reg: {applicant.slmc}</p>
                  <p className="text-xs text-slate-400 mt-1">Applied: {applicant.submittedDate}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-blue-50 rounded-2xl border border-blue-100">
                  <p className="text-xs font-semibold text-[#0052CC] mb-1 flex items-center gap-1">
                    <Briefcase size={11} /> Experience
                  </p>
                  <p className="text-sm font-bold text-slate-800">{applicant.experience}</p>
                </div>
                <div className="p-3 bg-teal-50 rounded-2xl border border-teal-100">
                  <p className="text-xs font-semibold text-[#00A3C4] mb-1 flex items-center gap-1">
                    <Shield size={11} /> SLMC Status
                  </p>
                  <p className="text-xs font-bold text-emerald-600">✓ Verified</p>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">Education</p>
                <p className="text-sm text-slate-700 p-3 bg-slate-50 rounded-2xl border border-slate-100">{applicant.education}</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">Professional Summary</p>
                <p className="text-sm text-slate-700 p-3 bg-slate-50 rounded-2xl border border-slate-100 leading-relaxed">{applicant.summary}</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">Key Skills</p>
                <div className="flex flex-wrap gap-2">
                  {applicant.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs font-semibold bg-blue-50 text-[#0052CC] rounded-2xl border border-blue-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === "policy" && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Shield size={14} className="text-[#0052CC]" />
                <label className="text-sm font-semibold text-slate-700">
                  Hospital's Terms, Rules & Conditions Policy
                </label>
              </div>
              <p className="text-xs text-slate-400 mb-3">
                Customize the institutional policy below. This will be sent alongside the acceptance confirmation email.
              </p>
              <textarea
                className="w-full h-64 p-4 text-xs text-slate-700 bg-[#F4F7FE] border border-slate-200 rounded-2xl resize-none focus:outline-none focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/10 transition-all font-mono leading-relaxed"
                value={policy}
                onChange={(e) => setPolicy(e.target.value)}
                placeholder="Enter your institutional terms and conditions..."
              />
            </div>
          )}
        </div>

        <div className="p-6">
          {sent ? (
            <div className="flex items-center justify-center gap-2 p-4 bg-emerald-50 text-emerald-600 rounded-2xl font-semibold">
              <CheckCircle size={18} />
              Confirmation email sent successfully!
            </div>
          ) : (
            <button
              onClick={handleSendConfirmation}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-[#0052CC] to-[#00A3C4] text-white font-semibold rounded-2xl hover:opacity-90 active:scale-[0.99] transition-all h-12 shadow-lg shadow-[#0052CC]/20"
            >
              <CheckCircle size={16} />
              Send Confirmation Email
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// MODAL: TERMINATE STAFF — formal confirmation before removal
// ══════════════════════════════════════════════════════════════════
function TerminateModal({ doctor, onClose, onConfirm }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-md"
        style={{ boxShadow: "0 25px 80px rgba(229,62,62,0.15)" }}
      >
        <div className="p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-red-50 border-2 border-red-100 flex items-center justify-center mx-auto mb-4">
            <AlertTriangle size={28} className="text-[#E53E3E]" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Confirm Staff Removal</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Are you sure you want to remove{" "}
            <span className="font-bold text-slate-800">{doctor.name}</span> from your active staff? This will immediately revoke their booking access under this hospital.
          </p>
        </div>

        <div className="mx-6 mb-4 p-3 bg-red-50 rounded-2xl border border-red-100 flex items-center gap-3">
          <Avatar initials={doctor.avatar} size="sm" color="blue" />
          <div>
            <p className="text-sm font-semibold text-slate-800">{doctor.name}</p>
            <p className="text-xs text-slate-500">{doctor.department} · {doctor.slmc}</p>
          </div>
        </div>

        <div className="flex gap-3 p-6 pt-2">
          <button
            onClick={onClose}
            className="flex-1 py-3 border border-slate-200 text-slate-600 font-semibold rounded-2xl hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#E53E3E] text-white font-semibold rounded-2xl hover:bg-red-700 transition-colors shadow-lg shadow-red-200"
          >
            <UserX size={16} />
            Confirm Removal
          </button>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// SECTION A: RECRUITMENT HUB — split-panel layout
// ══════════════════════════════════════════════════════════════════
function RecruitmentHub() {
  const [searchQuery, setSearchQuery] = useState("");
  const [inviteDoctor, setInviteDoctor] = useState(null);
  const [reviewApplicant, setReviewApplicant] = useState(null);
  const [filterTopRated, setFilterTopRated] = useState(false);

  const filteredDoctors = EXTERNAL_DOCTORS.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRating = filterTopRated ? d.rating >= 4.8 : true;
    return matchesSearch && matchesRating;
  });

  return (
    <>
      {inviteDoctor && (
        <InviteModal doctor={inviteDoctor} onClose={() => setInviteDoctor(null)} />
      )}
      {reviewApplicant && (
        <CVReviewModal applicant={reviewApplicant} onClose={() => setReviewApplicant(null)} />
      )}

      <div className="flex flex-col lg:flex-row gap-5">
        {/* ── LEFT PANEL: Outbound Invitations (40%) ── */}
        <div className="w-full lg:w-2/5 bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col">
          <div className="p-5 border-b border-slate-100">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#00A3C4] to-[#0052CC] flex items-center justify-center">
                <Mail size={13} className="text-white" />
              </div>
              <h2 className="text-base font-bold text-slate-800">Invite External Doctors</h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Search registered doctors by rating and send an official joining link.
            </p>
          </div>

          <div className="p-4 border-b border-slate-50 space-y-3">
            <div className="relative">
              <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by name or specialty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 text-sm bg-[#F4F7FE] border border-slate-100 rounded-2xl focus:outline-none focus:border-[#0052CC] focus:ring-2 focus:ring-[#0052CC]/10 transition-all placeholder:text-slate-400 h-12"
              />
            </div>
            <button
              onClick={() => filterTopRated && setFilterTopRated(!filterTopRated)}
              className={`flex items-center gap-2 px-3 py-2 rounded-2xl text-xs font-semibold border transition-all ${
                filterTopRated
                  ? "bg-amber-50 border-amber-200 text-amber-700"
                  : "bg-slate-50 border-slate-100 text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Star size={12} className={filterTopRated ? "fill-amber-400 text-amber-400" : ""} />
              Top Reviewed Only (4.8★+)
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {filteredDoctors.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-sm">No doctors match your search.</div>
            ) : (
              filteredDoctors.map((doctor) => (
                <div
                  key={doctor.id}
                  className="flex items-center gap-3 p-3 bg-[#F4F7FE] rounded-2xl border border-slate-100 hover:border-slate-200 transition-all"
                >
                  <Avatar initials={doctor.avatar} size="sm" color="teal" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-semibold text-slate-800 truncate">{doctor.name}</p>
                      {doctor.verified && (
                        <CheckCircle size={11} className="text-[#00A3C4] flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500 truncate">{doctor.specialization}</p>
                    <StarRating rating={doctor.rating} />
                  </div>
                  <button
                    onClick={() => setInviteDoctor(doctor)}
                    className="flex-shrink-0 flex items-center gap-1 px-3 py-2 bg-gradient-to-r from-[#00A3C4] to-[#0052CC] text-white text-xs font-semibold rounded-2xl hover:opacity-90 transition-all h-8 whitespace-nowrap shadow-sm"
                  >
                    <Send size={11} />
                    Invite
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* ── RIGHT PANEL: Inbound CV Applications (60%) ── */}
        <div className="w-full lg:w-3/5 bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col">
          <div className="p-5 border-b border-slate-100">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#0052CC] to-violet-600 flex items-center justify-center">
                    <FileText size={13} className="text-white" />
                  </div>
                  <h2 className="text-base font-bold text-slate-800">Received CV Applications</h2>
                </div>
                <p className="text-xs text-slate-500">
                  Review CVs sent by doctors wanting to practice at your institution.
                </p>
              </div>
              <span className="px-3 py-1 bg-blue-50 text-[#0052CC] text-xs font-bold rounded-2xl border border-blue-100">
                {CV_APPLICATIONS.length} Pending
              </span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {CV_APPLICATIONS.map((applicant) => (
              <div
                key={applicant.id}
                className="flex flex-col sm:flex-row sm:items-center gap-3 p-4 bg-[#F4F7FE] rounded-2xl border border-slate-100 hover:border-slate-200 transition-all"
              >
                <Avatar initials={applicant.avatar} size="md" color="blue" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-800">{applicant.name}</p>
                  <p className="text-xs text-[#00A3C4] font-medium">{applicant.specialization}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Briefcase size={10} /> {applicant.experience}
                    </span>
                    <span className="text-xs text-slate-400">Submitted: {applicant.submittedDate}</span>
                  </div>
                </div>
                <button
                  onClick={() => setReviewApplicant(applicant)}
                  className="flex-shrink-0 flex items-center gap-1.5 px-4 py-2.5 bg-gradient-to-r from-[#0052CC] to-[#00A3C4] text-white text-xs font-semibold rounded-2xl hover:opacity-90 transition-all h-10 whitespace-nowrap shadow-sm"
                >
                  <Eye size={13} />
                  Review & Accept
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

// ══════════════════════════════════════════════════════════════════
// SECTION B: ACTIVE MEDICAL STAFF — management & offboarding table
// ══════════════════════════════════════════════════════════════════
function ActiveStaff() {
  const [staff, setStaff] = useState(ACTIVE_STAFF);
  const [terminatingDoctor, setTerminatingDoctor] = useState(null);

  function confirmRemoval() {
    setStaff((prev) => prev.filter((d) => d.id !== terminatingDoctor.id));
    setTerminatingDoctor(null);
  }

  return (
    <>
      {terminatingDoctor && (
        <TerminateModal
          doctor={terminatingDoctor}
          onClose={() => setTerminatingDoctor(null)}
          onConfirm={confirmRemoval}
        />
      )}

      <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between flex-wrap gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-800">Active Medical Staff</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {staff.length} doctors currently practicing at your institution
            </p>
          </div>
          <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-2xl border border-emerald-100">
            {staff.length} Active
          </span>
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-50">
                {["Doctor", "Department", "SLMC Registration", "Patient Feedback", "Action"].map((col) => (
                  <th key={col} className="px-5 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wide">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {staff.map((doctor) => (
                <tr key={doctor.id} className="hover:bg-[#F4F7FE] transition-colors group">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar initials={doctor.avatar} size="sm" color="blue" />
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{doctor.name}</p>
                        <p className="text-xs text-slate-400">Since {doctor.joinDate}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="px-3 py-1 bg-blue-50 text-[#0052CC] text-xs font-semibold rounded-2xl">
                      {doctor.department}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-xs font-mono text-slate-600 bg-slate-50 px-2 py-1 rounded-xl border border-slate-100">
                      {doctor.slmc}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div>
                      <StarRating rating={doctor.rating} />
                      <p className="text-xs text-slate-400 mt-0.5">based on {doctor.reviews} reviews</p>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => setTerminatingDoctor(doctor)}
                      className="flex items-center gap-1.5 px-3 py-2 bg-red-50 text-[#E53E3E] text-xs font-semibold rounded-2xl border border-red-100 hover:bg-[#E53E3E] hover:text-white hover:border-[#E53E3E] transition-all group-hover:border-red-200 h-9"
                    >
                      <UserX size={13} />
                      Terminate
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {staff.length === 0 && (
            <div className="text-center py-16 text-slate-400">
              <Users size={32} className="mx-auto mb-3 opacity-30" />
              <p className="text-sm">No active staff members.</p>
            </div>
          )}
        </div>

        <div className="md:hidden p-4 space-y-3">
          {staff.map((doctor) => (
            <div
              key={doctor.id}
              className="p-4 bg-[#F4F7FE] rounded-2xl border border-slate-100 space-y-3"
            >
              <div className="flex items-center gap-3">
                <Avatar initials={doctor.avatar} size="md" color="blue" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-800">{doctor.name}</p>
                  <p className="text-xs text-slate-500">{doctor.department}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2 bg-white rounded-xl border border-slate-100">
                  <p className="text-xs text-slate-400 mb-0.5">SLMC Reg.</p>
                  <p className="text-xs font-mono text-slate-700">{doctor.slmc}</p>
                </div>
                <div className="p-2 bg-white rounded-xl border border-slate-100">
                  <p className="text-xs text-slate-400 mb-0.5">Rating</p>
                  <StarRating rating={doctor.rating} />
                </div>
              </div>
              <button
                onClick={() => setTerminatingDoctor(doctor)}
                className="w-full flex items-center justify-center gap-2 py-3 bg-red-50 text-[#E53E3E] text-sm font-semibold rounded-2xl border border-red-100 hover:bg-[#E53E3E] hover:text-white transition-all h-12"
              >
                <UserX size={15} />
                Terminate / Remove
              </button>
            </div>
          ))}
          {staff.length === 0 && (
            <div className="text-center py-12 text-slate-400">
              <Users size={28} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">No active staff members.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// ══════════════════════════════════════════════════════════════════
// ROOT COMPONENT: MediVault Doctor Recruitment & Staff Management Page
// ══════════════════════════════════════════════════════════════════
export default function MediVaultRecruitment() {
  const [activeTab, setActiveTab] = useState("recruitment");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F7FE] flex font-sans">
      {/* ── MOBILE SIDEBAR OVERLAY ── */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        >
          <div
            className="absolute left-0 top-0 bottom-0 w-72 bg-white rounded-r-3xl shadow-2xl p-6 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <MediVaultSidebarContent onClose={() => setMobileSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* ── DESKTOP SIDEBAR ── */}
      <aside className="hidden md:flex flex-col bg-white border-r border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] md:w-20 lg:w-72 flex-shrink-0 transition-all duration-300">
        <MediVaultSidebarContent />
      </aside>

      {/* ── MAIN CONTENT AREA ── */}
      <main className="flex-1 overflow-y-auto">
        {/* ── TOP HEADER BAR ── */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 md:px-6 lg:px-8 py-4 flex items-center justify-between">
          <button
            className="md:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors"
            onClick={() => setMobileSidebarOpen(true)}
          >
            <Menu size={20} className="text-slate-600" />
          </button>

          <div className="flex-1 md:flex-none">
            <h1 className="text-lg font-bold text-slate-800 leading-tight">
              Doctor Recruitment
              <span className="hidden sm:inline text-slate-400 font-normal"> & Staff Management</span>
            </h1>
            <p className="text-xs text-slate-400 hidden sm:block">MediVault Hospital Administration</p>
          </div>

          <div className="flex items-center gap-2">
            <button className="relative p-2 rounded-xl hover:bg-slate-100 transition-colors">
              <Bell size={18} className="text-slate-500" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#E53E3E] rounded-full"></span>
            </button>
            <div className="w-8 h-8 rounded-2xl bg-gradient-to-br from-[#0052CC] to-[#00A3C4] flex items-center justify-center text-white text-xs font-bold">
              HA
            </div>
          </div>
        </header>

        {/* ── MAIN PAGE BODY ── */}
        <div className="p-4 md:p-6 lg:p-8 space-y-6">
          <div className="flex p-1.5 bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] w-full sm:w-auto sm:inline-flex">
            {[
              { id: "staff", label: "Active Medical Staff", icon: Users },
              { id: "recruitment", label: "Recruitment Hub", icon: UserPlus },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === id
                    ? "bg-[#0052CC] text-white shadow-sm"
                    : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Icon size={15} />
                <span className="hidden xs:inline sm:inline">{label}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Active Doctors", value: "06", icon: Stethoscope, color: "from-[#0052CC] to-[#00A3C4]", bg: "bg-blue-50", textColor: "text-[#0052CC]" },
              { label: "Pending Applications", value: "03", icon: FileText, color: "from-violet-500 to-purple-600", bg: "bg-violet-50", textColor: "text-violet-600" },
              { label: "Invitations Sent", value: "12", icon: Mail, color: "from-[#00A3C4] to-teal-500", bg: "bg-teal-50", textColor: "text-teal-600" },
              { label: "Avg. Staff Rating", value: "4.8★", icon: Star, color: "from-amber-400 to-orange-400", bg: "bg-amber-50", textColor: "text-amber-600" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-4 flex items-center gap-3"
              >
                <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center flex-shrink-0`}>
                  <stat.icon size={16} className="text-white" />
                </div>
                <div>
                  <p className="text-xl font-bold text-slate-800 leading-none">{stat.value}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          {activeTab === "recruitment" ? <RecruitmentHub /> : <ActiveStaff />}
        </div>
      </main>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
// SIDEBAR CONTENT — shared between desktop fixed sidebar & mobile drawer
// ══════════════════════════════════════════════════════════════════
function MediVaultSidebarContent({ onClose }) {
  const navigate = useNavigate(); // 👈 2. useNavigate සක්‍රීය කරන ලදී

  // Sidebar මෙනු එකෙහි අදාළ Routes ලින්ක් කිරීම
  const handleNavClick = (id) => {
    if (id === "overview") navigate('/hospital/overview');
    else if (id === "profile") navigate('/hospital/profile');
    else if (id === "recruitment") navigate('/hospital/staff');
    else if (id === "patients") navigate('/hospital/bookings'); // Safe redirection or fallback
    if (onClose) onClose();
  };

  return (
    <>
      {/* Logo / Brand */}
      <div 
        onClick={() => { navigate('/'); if(onClose) onClose(); }} 
        className="flex items-center gap-3 px-2 py-1 mb-8 cursor-pointer"
      >
        <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[#0052CC] to-[#00A3C4] flex items-center justify-center flex-shrink-0">
          <Hospital size={18} className="text-white" />
        </div>
        <span className="hidden lg:block md:hidden text-lg font-bold text-slate-800">
          Medi<span className="text-[#0052CC]">Vault</span>
        </span>
        {onClose && (
          <>
            <span className="text-lg font-bold text-slate-800 flex-1">
              Medi<span className="text-[#0052CC]">Vault</span>
            </span>
            <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-100">
              <X size={16} className="text-slate-500" />
            </button>
          </>
        )}
      </div>

      {/* Navigation Items Linked */}
      <nav className="flex-1 space-y-1">
        {NAV_ITEMS.map(({ icon: Icon, label, id, active }) => (
          <button
            key={id}
            onClick={() => handleNavClick(id)} // 👈 ක්ලික් කළ විට අදාළ පේජ් එකට යයි
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl transition-all text-sm font-medium group ${
              active
                ? "bg-[#0052CC] text-white shadow-lg shadow-[#0052CC]/20"
                : "text-slate-600 hover:bg-[#F4F7FE] hover:text-slate-800"
            }`}
          >
            <Icon size={18} className="flex-shrink-0" />
            <span className={`${onClose ? "block" : "hidden lg:block md:hidden"} truncate`}>{label}</span>
            {active && <ChevronRight size={14} className={`${onClose ? "block" : "hidden lg:block md:hidden"} ml-auto opacity-60`} />}
          </button>
        ))}
      </nav>

      {/* Sidebar Footer: Settings & Logout Linked */}
      <div className="mt-6 pt-4 border-t border-slate-100 space-y-1">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-slate-500 hover:bg-[#F4F7FE] text-sm font-medium transition-all">
          <Settings size={17} className="flex-shrink-0" />
          <span className={`${onClose ? "block" : "hidden lg:block md:hidden"}`}>Settings</span>
        </button>
        <button 
          onClick={() => navigate('/')} // 👈 Logout වූ විට Home පිටුවට යයි
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-[#E53E3E] hover:bg-red-50 text-sm font-medium transition-all"
        >
          <LogOut size={17} className="flex-shrink-0" />
          <span className={`${onClose ? "block" : "hidden lg:block md:hidden"}`}>Log Out</span>
        </button>
      </div>
    </>
  );
}