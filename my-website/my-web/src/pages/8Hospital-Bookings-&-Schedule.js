/**
 * MediVault — Hospital Bookings & Master Schedules Page
 * A premium, fully responsive schedule management dashboard for hospital administrators.
 * Stack: React + Tailwind CSS + lucide-react
 *
 * Layout:
 *  - Vertical Sidebar (Desktop: w-72 | Tablet: icon-only w-20 | Mobile: hidden + bottom nav)
 *  - Main Workspace: Top-bar filters + Schedule Grid (70%) + Live Stream (30%)
 *  - Modal overlay for booking detail on slot click
 */

import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom"; // 👈 1. React Router එකතු කරන ලදී (UI වෙනස් නොවේ)
import {
  LayoutDashboard, UserCircle2, Briefcase, CalendarClock,
  Search, ChevronDown, Clock, Activity, X, User, Stethoscope,
  CalendarDays, ArrowRight, Bell, Settings, LogOut, Filter,
  Menu, XCircle, CheckCircle2, AlertCircle, Layers
} from "lucide-react";

// ─────────────────────────────────────────────
// BRAND DESIGN TOKENS (MediVault Design System)
// ─────────────────────────────────────────────
const BRAND = {
  primary: "#0052CC",       // Theme Blue — active nav, grid highlights, selected slots
  teal: "#00A3C4",          // Accent Teal — metrics, filters
  bgWrapper: "#F4F7FE",     // Soft Gray-Blue page background
  cardBg: "#FFFFFF",        // Pure White card surfaces
  bookedBg: "#EDF2FF",      // Soft blue tint for booked slots
  bookedBorder: "#ADC8FF",  // Booked slot border
  availHover: "#E6FCFF",    // Available slot hover teal tint
  amber: "#FFF3CD",         // Amber tint for unavailable
  amberBorder: "#FFD966",
};

// ─────────────────────────────────────────────
// STATIC DATA — Doctors, Departments, Patients
// ─────────────────────────────────────────────

/** List of doctors with their department, avatar initials, and specialty */
const DOCTORS = [
  { id: "D1", name: "Dr. Alwis",   dept: "Cardiology",  initials: "DA", color: "#0052CC" },
  { id: "D2", name: "Dr. Perera",  dept: "Pediatrics",  initials: "DP", color: "#00A3C4" },
  { id: "D3", name: "Dr. Silva",   dept: "General",     initials: "DS", color: "#6B7BE8" },
  { id: "D4", name: "Dr. Fernando",dept: "Cardiology",  initials: "DF", color: "#0052CC" },
  { id: "D5", name: "Dr. Mendis",  dept: "Pediatrics",  initials: "DM", color: "#00A3C4" },
];

/** Time slots from 08:00 to 20:00 at 1-hour intervals */
const TIME_SLOTS = [
  "08:00","09:00","10:00","11:00","12:00","13:00",
  "14:00","15:00","16:00","17:00","18:00","19:00",
];

/** 
 * Pre-populated booking data.
 * Key format: `${doctorId}_${timeSlot}`
 * Each booking includes channel number, patient name, room, and notes.
 */
const BOOKINGS_DATA = {
  "D1_08:00": { ch:"CH-101", patient:"R. Karunaratne", room:"Room 01", time:"08:00–08:30", notes:"Follow-up ECG review" },
  "D1_09:00": { ch:"CH-102", patient:"L. Perera",      room:"Room 01", time:"09:00–09:30", notes:"Hypertension consult" },
  "D1_11:00": { ch:"CH-103", patient:"S. Jayasuriya",  room:"Room 01", time:"11:00–11:30", notes:"Cardiac stress test" },
  "D1_14:00": { ch:"CH-104", patient:"P. Wickrama",    room:"Room 01", time:"14:00–14:30", notes:"Post-op check" },
  "D1_16:00": { ch:"CH-105", patient:"N. Amarasinghe", room:"Room 01", time:"16:00–16:30", notes:"Routine checkup" },
  "D2_08:00": { ch:"CH-201", patient:"T. Madushan",    room:"Room 02", time:"08:00–08:30", notes:"Vaccination schedule" },
  "D2_10:00": { ch:"CH-202", patient:"A. Weerasekara", room:"Room 02", time:"10:00–10:30", notes:"Growth assessment" },
  "D2_12:00": { ch:"CH-203", patient:"D. Rathnayake",  room:"Room 02", time:"12:00–12:30", notes:"Pediatric consult" },
  "D2_15:00": { ch:"CH-204", patient:"M. Senarath",    room:"Room 02", time:"15:00–15:30", notes:"Fever checkup" },
  "D3_09:00": { ch:"CH-301", patient:"K. Dissanayake", room:"Room 03", time:"09:00–09:30", notes:"General consultation" },
  "D3_11:00": { ch:"CH-302", patient:"V. Ranasinghe",  room:"Room 03", time:"11:00–11:30", notes:"Blood report review" },
  "D3_13:00": { ch:"CH-303", patient:"C. Bandara",     room:"Room 03", time:"13:00–13:30", notes:"Chronic care plan" },
  "D3_17:00": { ch:"CH-304", patient:"F. Gunasekera",  room:"Room 03", time:"17:00–17:30", notes:"Annual physical" },
  "D4_10:00": { ch:"CH-401", patient:"H. Kumara",      room:"Room 04", time:"10:00–10:30", notes:"Arrhythmia follow-up" },
  "D4_14:00": { ch:"CH-402", patient:"I. Samaraweera", room:"Room 04", time:"14:00–14:30", notes:"Angioplasty pre-op" },
  "D4_16:00": { ch:"CH-403", patient:"J. Thilakarathne",room:"Room 04",time:"16:00–16:30", notes:"Echo results" },
  "D5_08:00": { ch:"CH-501", patient:"B. Yatawara",    room:"Room 05", time:"08:00–08:30", notes:"Infant checkup" },
  "D5_10:00": { ch:"CH-502", patient:"G. Herath",      room:"Room 05", time:"10:00–10:30", notes:"Immunization" },
  "D5_14:00": { h:"CH-503", patient:"E. Liyanage",    room:"Room 05", time:"14:00–14:30", notes:"Developmental milestone" },
  "D5_18:00": { ch:"CH-504", patient:"O. Chandrasena", room:"Room 05", time:"18:00–18:30", notes:"Late evening consult" },
};

/** Live booking stream entries */
const INITIAL_STREAM = [
  { id:1,  time:"07:58 AM", doctor:"Dr. Alwis",   room:"Room 01", patient:"R. Karunaratne", status:"confirmed",  ago:"2m ago" },
  { id:2,  time:"08:14 AM", doctor:"Dr. Perera",  room:"Room 02", patient:"T. Madushan",    status:"confirmed",  ago:"5m ago" },
  { id:3,  time:"08:31 AM", doctor:"Dr. Fernando",room:"Room 04", patient:"H. Kumara",      status:"pending",    ago:"11m ago" },
  { id:4,  time:"08:45 AM", doctor:"Dr. Silva",   room:"Room 03", patient:"K. Dissanayake", status:"confirmed",  ago:"17m ago" },
  { id:5,  time:"09:02 AM", doctor:"Dr. Mendis",  room:"Room 05", patient:"B. Yatawara",    status:"confirmed",  ago:"30m ago" },
  { id:6,  time:"09:20 AM", doctor:"Dr. Alwis",   room:"Room 01", patient:"L. Perera",      status:"cancelled",  ago:"44m ago" },
  { id:7,  time:"09:38 AM", doctor:"Dr. Perera",  room:"Room 02", patient:"A. Weerasekara", status:"confirmed",  ago:"58m ago" },
  { id:8,  time:"09:55 AM", doctor:"Dr. Fernando",room:"Room 04", patient:"H. Kumara",      status:"pending",    ago:"1h ago" },
];

// ─────────────────────────────────────────────
// HELPER COMPONENTS
// ─────────────────────────────────────────────
function DocAvatar({ doctor, size = "sm" }) {
  const sz = size === "sm" ? "w-7 h-7 text-xs" : "w-9 h-9 text-sm";
  return (
    <div
      className={`${sz} rounded-full flex items-center justify-center font-semibold text-white flex-shrink-0`}
      style={{ backgroundColor: doctor.color }}
    >
      {doctor.initials}
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    confirmed: { label:"Confirmed", bg:"bg-emerald-50", text:"text-emerald-700", icon:<CheckCircle2 size={11}/> },
    pending:   { label:"Pending",   bg:"bg-amber-50",   text:"text-amber-700",   icon:<AlertCircle  size={11}/> },
    cancelled: { label:"Cancelled", bg:"bg-red-50",     text:"text-red-500",     icon:<XCircle      size={11}/> },
  };
  const s = map[status] || map.confirmed;
  return (
    <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${s.bg} ${s.text}`}>
      {s.icon}{s.label}
    </span>
  );
}

function CustomSelect({ label, options, value, onChange }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="appearance-none pl-3 pr-8 py-2 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200 cursor-pointer min-w-[130px] h-9"
      >
        <option value="">{label}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown size={13} className="absolute right-2.5 top-2.5 text-slate-400 pointer-events-none"/>
    </div>
  );
}

// ─────────────────────────────────────────────
// SIDEBAR NAVIGATION COMPONENT (Linked via React Router)
// ─────────────────────────────────────────────
function Sidebar({ mobileOpen, onClose }) {
  const navigate = useNavigate(); // 👈 2. useNavigate මෙවලම එකතු කරන ලදී

  const navItems = [
    { icon:<LayoutDashboard size={20}/>, label:"Overview",          path:"/hospital/overview", active:false },
    { icon:<UserCircle2     size={20}/>, label:"Profile",           path:"/hospital/profile",  active:false },
    { icon:<Briefcase       size={20}/>, label:"Recruitment",       path:"/hospital/staff",    active:false },
    { icon:<CalendarClock   size={20}/>, label:"Bookings & Schedules", path:"/hospital/bookings", active:true  },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* ── Brand Logo Linked ── */}
      <div 
        onClick={() => { navigate('/'); if(onClose) onClose(); }}
        className="flex items-center gap-3 px-5 pt-7 pb-8 cursor-pointer"
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center shadow-md flex-shrink-0"
          style={{ backgroundColor: BRAND.primary }}
        >
          <Stethoscope size={18} color="#fff"/>
        </div>
        <span className="md:hidden lg:block font-bold text-slate-800 text-base tracking-tight">MediVault</span>
      </div>

      {/* ── Navigation Links Linked ── */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map(item => (
          <a
            key={item.label}
            href={item.path}
            onClick={(e) => { e.preventDefault(); navigate(item.path); if(onClose) onClose(); }} // 👈 පේජස් මාරුවීම සක්‍රීය කිරීම
            className={`
              flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group
              ${item.active
                ? "text-white shadow-md"
                : "text-slate-500 hover:text-slate-700 hover:bg-slate-100"
              }
            `}
            style={item.active ? { backgroundColor: BRAND.primary } : {}}
          >
            <span className={`flex-shrink-0 ${item.active ? "text-white" : "text-slate-400 group-hover:text-slate-600"}`}>
              {item.icon}
            </span>
            <span className="md:hidden lg:block truncate">{item.label}</span>
          </a>
        ))}
      </nav>

      {/* ── Bottom Actions Linked ── */}
      <div className="px-3 pb-6 space-y-1">
        <a href="#" className="flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all">
          <Settings size={18}/><span className="md:hidden lg:block">Settings</span>
        </a>
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); navigate('/'); }} // 👈 Logout එක මුල් පිටුවට සම්බන්ධ කිරීම
          className="flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
        >
          <LogOut size={18}/><span className="md:hidden lg:block">Logout</span>
        </a>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className="
          hidden md:flex flex-col flex-shrink-0
          md:w-20 lg:w-72
          bg-white border-r border-slate-100
          shadow-[0_8px_30px_rgb(0,0,0,0.04)]
          rounded-3xl m-3 mr-0
          transition-all duration-300
        "
      >
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}/>
          <aside className="relative z-10 w-72 bg-white h-full flex flex-col shadow-2xl">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1"
            >
              <X size={20}/>
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}

// ─────────────────────────────────────────────
// BOOKING DETAIL MODAL
// ─────────────────────────────────────────────
function BookingModal({ booking, doctor, onClose }) {
  if (!booking || !doctor) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 relative animate-in fade-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-300 hover:text-slate-500 transition-colors"
        >
          <X size={18}/>
        </button>

        <div className="flex items-start gap-3 mb-5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: `${BRAND.primary}15` }}
          >
            <CalendarDays size={18} style={{ color: BRAND.primary }}/>
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-widest text-slate-400 uppercase mb-0.5">
              {booking.ch}
            </p>
            <h3 className="text-base font-bold text-slate-800 leading-tight">
              {booking.patient}
            </h3>
          </div>
        </div>

        <div className="space-y-3 mb-5">
          {[
            { icon:<User       size={14}/>, label:"Doctor",    value:doctor.name },
            { icon:<Clock      size={14}/>, label:"Time",      value:booking.time },
            { icon:<Layers     size={14}/>, label:"Room",      value:booking.room },
            { icon:<Activity   size={14}/>, label:"Notes",     value:booking.notes },
          ].map(({ icon, label, value }) => (
            <div key={label} className="flex items-start gap-3">
              <span className="mt-0.5 flex-shrink-0 text-slate-400">{icon}</span>
              <div>
                <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wide">{label}</p>
                <p className="text-sm text-slate-700 font-medium">{value}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: BRAND.primary }}
        >
          View Full Patient Profile
          <ArrowRight size={15}/>
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// SCHEDULE GRID COMPONENT
// ─────────────────────────────────────────────
function ScheduleGrid({ doctors, bookings, search, onSlotClick }) {
  const [hoveredSlot, setHoveredSlot] = useState(null);

  return (
    <>
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full border-separate border-spacing-0 min-w-[640px]">
          <thead>
            <tr>
              <th className="text-left py-2.5 pr-3 pl-1 text-[11px] font-semibold text-slate-400 uppercase tracking-widest w-28 sticky left-0 bg-white z-10">
                Doctor
              </th>
              {TIME_SLOTS.map(t => (
                <th
                  key={t}
                  className="text-center py-2.5 px-1 text-[10px] font-semibold text-slate-400 tracking-wide whitespace-nowrap min-w-[72px]"
                >
                  {parseInt(t) < 12
                    ? `${t.split(":")[0]} AM`
                    : parseInt(t) === 12
                    ? "12 PM"
                    : `${parseInt(t)-12} PM`
                  }
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {doctors.map((doctor, di) => (
              <tr key={doctor.id} className={di % 2 === 0 ? "" : "bg-slate-50/50"}>
                <td className="py-1.5 pr-3 sticky left-0 z-10 bg-inherit">
                  <div className="flex items-center gap-2">
                    <DocAvatar doctor={doctor}/>
                    <div className="hidden lg:block">
                      <p className="text-xs font-semibold text-slate-700 leading-tight">{doctor.name}</p>
                      <p className="text-[10px] text-slate-400">{doctor.dept}</p>
                    </div>
                  </div>
                </td>

                {TIME_SLOTS.map(time => {
                  const key     = `${doctor.id}_${time}`;
                  const booking = bookings[key];
                  const isHov   = hoveredSlot === key;
                  const matchesSearch = !search ||
                    (booking &&
                      (booking.ch.toLowerCase().includes(search.toLowerCase()) ||
                       booking.patient.toLowerCase().includes(search.toLowerCase())));
                  const dim = search && booking && !matchesSearch;

                  return (
                    <td key={time} className="py-1.5 px-0.5">
                      {booking ? (
                        <button
                          onClick={() => onSlotClick(booking, doctor)}
                          onMouseEnter={() => setHoveredSlot(key)}
                          onMouseLeave={() => setHoveredSlot(null)}
                          className={`
                            w-full min-h-[52px] rounded-xl px-2 py-1.5 text-left border transition-all duration-150
                            ${dim ? "opacity-30" : "opacity-100"}
                            ${isHov ? "shadow-md scale-[1.03]" : ""}
                          `}
                          style={{
                            backgroundColor: isHov ? "#DBEAFE" : BRAND.bookedBg,
                            borderColor: isHov ? BRAND.primary : BRAND.bookedBorder,
                          }}
                        >
                          <p className="text-[9px] font-bold uppercase tracking-wider" style={{ color: BRAND.primary }}>
                            {booking.ch}
                          </p>
                          <p className="text-[11px] font-semibold text-slate-700 leading-tight truncate">
                            {booking.patient}
                          </p>
                        </button>
                      ) : (
                        <div
                          onMouseEnter={() => setHoveredSlot(key)}
                          onMouseLeave={() => setHoveredSlot(null)}
                          className="w-full min-h-[52px] rounded-xl border-2 border-dashed transition-all duration-150 cursor-default"
                          style={{
                            borderColor: isHov ? BRAND.teal : "#E2E8F0",
                            backgroundColor: isHov ? BRAND.availHover : "transparent",
                          }}
                        />
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="sm:hidden space-y-4">
        {doctors.map(doctor => {
          const doctorBookings = TIME_SLOTS
            .map(t => ({ time: t, booking: bookings[`${doctor.id}_${t}`] }))
            .filter(({ booking }) => booking);

          return (
            <div
              key={doctor.id}
              className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100">
                <DocAvatar doctor={doctor} size="md"/>
                <div>
                  <p className="text-sm font-bold text-slate-800">{doctor.name}</p>
                  <p className="text-xs text-slate-400">{doctor.dept}</p>
                </div>
                <span
                  className="ml-auto text-xs font-semibold px-2.5 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: BRAND.teal }}
                >
                  {doctorBookings.length} booked
                </span>
              </div>

              <div className="p-3 space-y-2">
                {doctorBookings.length === 0 ? (
                  <p className="text-xs text-slate-400 py-2 text-center">No bookings today</p>
                ) : (
                  doctorBookings.map(({ time, booking }) => (
                    <button
                      key={time}
                      onClick={() => onSlotClick(booking, doctor)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left border transition-all h-12"
                      style={{ backgroundColor: BRAND.bookedBg, borderColor: BRAND.bookedBorder }}
                    >
                      <Clock size={13} style={{ color: BRAND.teal }} className="flex-shrink-0"/>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-bold uppercase" style={{ color: BRAND.primary }}>
                          {time} · {booking.ch}
                        </p>
                        <p className="text-xs font-semibold text-slate-700 truncate">{booking.patient}</p>
                      </div>
                      <ArrowRight size={13} className="text-slate-300 flex-shrink-0"/>
                    </button>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

// ─────────────────────────────────────────────
// LIVE BOOKINGS STREAM PANEL
// ─────────────────────────────────────────────
function LiveStream({ entries }) {
  return (
    <div className="space-y-2.5">
      {entries.map((entry, i) => {
        const doctor = DOCTORS.find(d => d.name === entry.doctor) || DOCTORS[0];
        return (
          <div
            key={entry.id}
            className="flex gap-3 items-start p-3 rounded-2xl border border-slate-100 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all hover:shadow-md"
          >
            <div className="relative mt-1 flex-shrink-0">
              <span
                className={`block w-2 h-2 rounded-full ${
                  entry.status === "confirmed" ? "bg-emerald-400" :
                  entry.status === "pending"   ? "bg-amber-400"   :
                                                 "bg-red-400"
                }`}
              />
              {i < 3 && entry.status === "confirmed" && (
                <span
                  className="absolute inset-0 rounded-full animate-ping opacity-50 bg-emerald-400"
                  style={{ animationDuration:"2s" }}
                />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-1 mb-0.5">
                <span className="text-[11px] font-semibold text-slate-700 truncate">
                  New Booking: {entry.room} — {entry.doctor}
                </span>
              </div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <DocAvatar doctor={doctor}/>
                <p className="text-[10px] text-slate-500 truncate">{entry.patient}</p>
              </div>
              <div className="flex items-center justify-between">
                <StatusBadge status={entry.status}/>
                <span className="text-[9px] text-slate-300 font-medium">{entry.ago}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────
// METRIC CARD COMPONENT
// ─────────────────────────────────────────────
function MetricCard({ label, value, icon, color }) {
  return (
    <div className="flex-1 min-w-0 bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] px-4 py-3 flex items-center gap-3">
      <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${color}18` }}>
        <span style={{ color }}>{icon}</span>
      </div>
      <div className="min-w-0">
        <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wide truncate">{label}</p>
        <p className="text-lg font-bold text-slate-800 leading-tight">{value}</p>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// ROOT PAGE COMPONENT
// ─────────────────────────────────────────────
export default function MediVaultBookings() {
  const navigate = useNavigate(); // 👈 3. මුල් Component එක තුළද useNavigate සක්‍රීය කරන ලදී

  const [deptFilter,   setDeptFilter]   = useState("");   
  const [doctorFilter, setDoctorFilter] = useState("");   
  const [searchQuery,  setSearchQuery]  = useState("");   
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalBooking, setModalBooking] = useState(null);
  const [modalDoctor,  setModalDoctor]  = useState(null);
  const [streamEntries, setStreamEntries] = useState(INITIAL_STREAM);
  const streamCounter = useRef(INITIAL_STREAM.length + 1);

  useEffect(() => {
    const simulatedDoctors = ["Dr. Alwis","Dr. Perera","Dr. Fernando","Dr. Silva","Dr. Mendis"];
    const simulatedPatients = ["U. Seneviratne","W. Premaratne","X. Jayawardene","Y. Gunawardena","Z. Rathnasiri"];
    const rooms = ["Room 01","Room 02","Room 03","Room 04","Room 05"];
    const statuses = ["confirmed","pending","confirmed","confirmed"];

    const interval = setInterval(() => {
      const now = new Date();
      const time = now.toLocaleTimeString("en-US", { hour:"2-digit", minute:"2-digit" });
      const doctor  = simulatedDoctors[Math.floor(Math.random() * simulatedDoctors.length)];
      const patient = simulatedPatients[Math.floor(Math.random() * simulatedPatients.length)];
      const room    = rooms[Math.floor(Math.random() * rooms.length)];
      const status  = statuses[Math.floor(Math.random() * statuses.length)];

      setStreamEntries(prev => [
        { id: streamCounter.current++, time, doctor, room, patient, status, ago:"just now" },
        ...prev.slice(0, 14), 
      ]);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const filteredDoctors = DOCTORS.filter(d => {
    if (deptFilter   && d.dept !== deptFilter)   return false;
    if (doctorFilter && d.name !== doctorFilter) return false;
    return true;
  });

  const deptOptions   = [...new Set(DOCTORS.map(d => d.dept))];
  const doctorOptions = DOCTORS.map(d => d.name);
  const totalBookings = Object.keys(BOOKINGS_DATA).length;
  const totalDoctors  = DOCTORS.length;

  const handleSlotClick = (booking, doctor) => {
    setModalBooking(booking);
    setModalDoctor(doctor);
  };

  const handleCloseModal = () => {
    setModalBooking(null);
    setModalDoctor(null);
  };

  return (
    <div
      className="min-h-screen flex"
      style={{ backgroundColor: BRAND.bgWrapper, fontFamily:"'Inter', system-ui, sans-serif" }}
    >
      {/* SIDEBAR NAVIGATION */}
      <Sidebar mobileOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)}/>

      {/* MAIN WORKSPACE */}
      <main className="flex-1 min-w-0 flex flex-col p-3 md:p-4 gap-4 overflow-hidden">

        {/* ── Mobile Top Bar Linked ── */}
        <div className="md:hidden flex items-center justify-between bg-white rounded-2xl px-4 h-14 border border-slate-100 shadow-sm">
          <div 
            onClick={() => navigate('/')} 
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: BRAND.primary }}>
              <Stethoscope size={14} color="#fff"/>
            </div>
            <span className="font-bold text-slate-800 text-sm">MediVault</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell size={18}/>
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-400"/>
            </button>
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 text-slate-500 hover:text-slate-700 h-12 w-12 flex items-center justify-center"
            >
              <Menu size={20}/>
            </button>
          </div>
        </div>

        {/* ── Page Header ── */}
        <div className="rounded-3xl bg-white border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] px-5 md:px-7 py-5">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div>
              <h1 className="text-lg md:text-xl font-extrabold text-slate-800 tracking-tight">
                Hospital Bookings & Master Schedules
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                Manage channeling slots and active bookings across all departments
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <button className="relative p-2 text-slate-400 hover:text-slate-500 transition-colors">
                <Bell size={18}/>
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-400"/>
              </button>
            </div>
          </div>

          {/* ── KPI Metric Strip ── */}
          <div className="flex gap-3 flex-wrap mb-4">
            <MetricCard
              label="Total Bookings Today"
              value={totalBookings}
              icon={<CalendarClock size={16}/>}
              color={BRAND.primary}
            />
            <MetricCard
              label="Active Doctors"
              value={totalDoctors}
              icon={<Stethoscope size={16}/>}
              color={BRAND.teal}
            />
            <MetricCard
              label="Slots Available"
              value={TIME_SLOTS.length * DOCTORS.length - totalBookings}
              icon={<CheckCircle2 size={16}/>}
              color="#10B981"
            />
            <MetricCard
              label="Live Updates"
              value={streamEntries.length}
              icon={<Activity size={16}/>}
              color="#F59E0B"
            />
          </div>

          {/* ── Global Filter Controls Row ── */}
          <div className="flex flex-wrap items-center gap-2">
            <Filter size={13} className="text-slate-400 flex-shrink-0"/>
            <span className="text-xs text-slate-400 font-medium mr-1">Filter:</span>

            <CustomSelect
              label="All Departments"
              options={deptOptions}
              value={deptFilter}
              onChange={v => { setDeptFilter(v); setDoctorFilter(""); }}
            />

            <CustomSelect
              label="All Doctors"
              options={
                deptFilter
                  ? DOCTORS.filter(d => d.dept === deptFilter).map(d => d.name)
                  : doctorOptions
              }
              value={doctorFilter}
              onChange={setDoctorFilter}
            />

            <div className="relative flex-1 min-w-[160px] max-w-xs">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
              <input
                type="text"
                placeholder="Search CH-XXX or Patient Name…"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-2 text-xs text-slate-600 placeholder-slate-400 bg-white border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 h-9"
                style={{ "--tw-ring-color": `${BRAND.primary}30` }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500"
                >
                  <X size={11}/>
                </button>
              )}
            </div>

            {(deptFilter || doctorFilter || searchQuery) && (
              <button
                onClick={() => { setDeptFilter(""); setDoctorFilter(""); setSearchQuery(""); }}
                className="text-xs font-medium px-3 py-1.5 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 transition-all h-9"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* CONTENT: Grid + Stream */}
        <div className="flex gap-4 flex-1 min-h-0 flex-col xl:flex-row">
          {/* Section 1: Master Schedule Grid */}
          <div className="xl:flex-[7] bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-5 md:px-7 pt-5 pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-sm font-bold text-slate-700">Weekly Schedule Board</h2>
                <p className="text-[10px] text-slate-400 mt-0.5">Click any booked slot to view full details</p>
              </div>
              <div className="hidden sm:flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded border-2 border-dashed border-slate-300"/>
                  <span className="text-[10px] text-slate-400">Available</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded" style={{ backgroundColor: BRAND.bookedBg, border:`1.5px solid ${BRAND.bookedBorder}` }}/>
                  <span className="text-[10px] text-slate-400">Booked</span>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-4 md:p-6">
              {filteredDoctors.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-40 gap-2 text-slate-400">
                  <CalendarDays size={28} className="opacity-40"/>
                  <p className="text-sm">No doctors match the current filters</p>
                </div>
              ) : (
                <ScheduleGrid
                  doctors={filteredDoctors}
                  bookings={BOOKINGS_DATA}
                  search={searchQuery}
                  onSlotClick={handleSlotClick}
                />
              )}
            </div>
          </div>

          {/* Section 2: Live Bookings Stream */}
          <div className="xl:flex-[3] bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col overflow-hidden">
            <div className="px-5 pt-5 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: BRAND.teal }}/>
                  <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: BRAND.teal }}/>
                </span>
                <h2 className="text-sm font-bold text-slate-700">Real-time Appointment Stream</h2>
              </div>
              <p className="text-[10px] text-slate-400 pl-4">
                Live feed of bookings happening across the platform
              </p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-0">
              <LiveStream entries={streamEntries}/>
            </div>
          </div>
        </div>

        {/* ── Mobile Bottom Navigation Strip Linked ── */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-100 flex">
          {[
            { icon:<LayoutDashboard size={20}/>, label:"Overview",   path:"/hospital/overview", active:false },
            { icon:<UserCircle2     size={20}/>, label:"Profile",    path:"/hospital/profile", active:false },
            { icon:<CalendarClock   size={20}/>, label:"Bookings",   path:"/hospital/bookings", active:true  },
            { icon:<Settings        size={20}/>, label:"Settings",   path:"/hospital/bookings", active:false },
          ].map(item => (
            <button
              key={item.label}
              onClick={() => navigate(item.path)} // 👈 මොබයිල් Bottom Nav එක ලින්ක් කිරීම
              className={`flex-1 flex flex-col items-center justify-center py-2.5 gap-0.5 h-16 text-[10px] font-semibold transition-colors
                ${item.active ? "" : "text-slate-400"}`}
              style={item.active ? { color: BRAND.primary } : {}}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="md:hidden h-16"/>
      </main>

      {/* BOOKING DETAIL MODAL */}
      <BookingModal
        booking={modalBooking}
        doctor={modalDoctor}
        onClose={handleCloseModal}
      />
    </div>
  );
}