import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom"; // 👈 React Router එකතු කරන ලදී (UI වෙනස් නොවේ)
import {
  Home, Search, Calendar, FileHeart, User,
  CalendarCheck, Star, MapPin, X, ChevronDown,
  Clock, CheckCircle, Stethoscope, Building2,
  ArrowRight, Filter, SlidersHorizontal
} from "lucide-react";

// ─────────────────────────────────────────────
// MOCK DATA: Doctor profiles with multi-hospital
// affiliations and available time slots
// ─────────────────────────────────────────────
const DOCTORS = [
  {
    id: 1,
    name: "Dr. Amara Silva",
    specialization: "Cardiologist",
    rating: 4.9,
    reviews: 247,
    hospitals: ["City Central Hospital", "HeartCare Clinic"],
    experience: "14 yrs",
    avatar: "AS",
    avatarColor: "from-blue-500 to-blue-700",
    fee: "LKR 3,500",
    slots: [
      { date: "Mon, June 09", time: "10:00 AM", hospital: "City Central Hospital" },
      { date: "Mon, June 09", time: "02:30 PM", hospital: "HeartCare Clinic" },
      { date: "Wed, June 11", time: "09:00 AM", hospital: "City Central Hospital" },
      { date: "Thu, June 12", time: "04:00 PM", hospital: "HeartCare Clinic" },
      { date: "Fri, June 13", time: "11:30 AM", hospital: "City Central Hospital" },
    ],
  },
  {
    id: 2,
    name: "Dr. Rajan Perera",
    specialization: "Pediatrician",
    rating: 4.8,
    reviews: 183,
    hospitals: ["General Clinic", "Sunrise Children's Hospital"],
    experience: "10 yrs",
    avatar: "RP",
    avatarColor: "from-teal-500 to-teal-700",
    fee: "LKR 2,800",
    slots: [
      { date: "Tue, June 10", time: "08:30 AM", hospital: "General Clinic" },
      { date: "Tue, June 10", time: "05:00 PM", hospital: "Sunrise Children's Hospital" },
      { date: "Thu, June 12", time: "10:00 AM", hospital: "General Clinic" },
      { date: "Sat, June 14", time: "09:00 AM", hospital: "Sunrise Children's Hospital" },
    ],
  },
  {
    id: 3,
    name: "Dr. Nishani Weerasinghe",
    specialization: "Dermatologist",
    rating: 4.7,
    reviews: 156,
    hospitals: ["SkinCare Institute"],
    experience: "8 yrs",
    avatar: "NW",
    avatarColor: "from-rose-400 to-rose-600",
    fee: "LKR 3,200",
    slots: [
      { date: "Mon, June 09", time: "01:00 PM", hospital: "SkinCare Institute" },
      { date: "Wed, June 11", time: "03:30 PM", hospital: "SkinCare Institute" },
      { date: "Fri, June 13", time: "10:00 AM", hospital: "SkinCare Institute" },
    ],
  },
  {
    id: 4,
    name: "Dr. Lahiru Fernando",
    specialization: "General Practitioner",
    rating: 4.9,
    reviews: 312,
    hospitals: ["City Central Hospital", "Colombo Medical Center", "WestMed Clinic"],
    experience: "18 yrs",
    avatar: "LF",
    avatarColor: "from-violet-500 to-violet-700",
    fee: "LKR 1,800",
    slots: [
      { date: "Mon, June 09", time: "08:00 AM", hospital: "City Central Hospital" },
      { date: "Mon, June 09", time: "06:00 PM", hospital: "WestMed Clinic" },
      { date: "Tue, June 10", time: "11:00 AM", hospital: "Colombo Medical Center" },
      { date: "Wed, June 11", time: "02:00 PM", hospital: "City Central Hospital" },
      { date: "Thu, June 12", time: "07:00 PM", hospital: "WestMed Clinic" },
      { date: "Fri, June 13", time: "09:30 AM", hospital: "Colombo Medical Center" },
    ],
  },
  {
    id: 5,
    name: "Dr. Priya Mendis",
    specialization: "Cardiologist",
    rating: 4.6,
    reviews: 98,
    hospitals: ["National Heart Institute", "City Central Hospital"],
    experience: "11 yrs",
    avatar: "PM",
    avatarColor: "from-amber-500 to-orange-600",
    fee: "LKR 4,000",
    slots: [
      { date: "Wed, June 11", time: "10:30 AM", hospital: "National Heart Institute" },
      { date: "Fri, June 13", time: "03:00 PM", hospital: "City Central Hospital" },
      { date: "Sat, June 14", time: "08:30 AM", hospital: "National Heart Institute" },
    ],
  },
  {
    id: 6,
    name: "Dr. Kasun Jayawardena",
    specialization: "Pediatrician",
    rating: 4.8,
    reviews: 201,
    hospitals: ["Sunrise Children's Hospital"],
    experience: "12 yrs",
    avatar: "KJ",
    avatarColor: "from-green-500 to-emerald-700",
    fee: "LKR 2,500",
    slots: [
      { date: "Mon, June 09", time: "11:00 AM", hospital: "Sunrise Children's Hospital" },
      { date: "Thu, June 12", time: "02:00 PM", hospital: "Sunrise Children's Hospital" },
      { date: "Sat, June 14", time: "10:00 AM", hospital: "Sunrise Children's Hospital" },
    ],
  },
];

const NAV_ITEMS = [
  { id: "home", label: "Home", Icon: Home },
  { id: "find", label: "Find Doctor", Icon: Search },
  { id: "bookings", label: "My Bookings", Icon: Calendar },
  { id: "records", label: "Records", Icon: FileHeart },
  { id: "profile", label: "Profile", Icon: User },
];

const SPECIALIZATIONS = [
  "All", "Cardiologist", "Pediatrician", "Dermatologist", "General Practitioner",
];

const SPEC_COLORS = {
  Cardiologist: "bg-red-50 text-red-700 border border-red-100",
  Pediatrician: "bg-teal-50 text-teal-700 border border-teal-100",
  Dermatologist: "bg-rose-50 text-rose-700 border border-rose-100",
  GeneralPractitioner: "bg-violet-50 text-violet-700 border border-violet-100",
};

// ─────────────────────────────────────────────
// MAIN APP COMPONENT
// ─────────────────────────────────────────────
export default function MediVault() {
  const navigate = useNavigate(); // 👈 useNavigate සක්‍රීය කරන ලදී

  const [activeNav, setActiveNav] = useState("find");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSpec, setActiveSpec] = useState("All");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedHospital, setSelectedHospital] = useState("");
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Paths mapping for navigation
  const navPaths = {
    home: "/patient/overview",
    find: "/patient/search",
    bookings: "/patient/bookings",
    records: "/patient/records",
    profile: "/patient/profile"
  };

  const filteredDoctors = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return DOCTORS.filter((doc) => {
      const matchesSpec = activeSpec === "All" || doc.specialization === activeSpec;
      const matchesSearch =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.specialization.toLowerCase().includes(q) ||
        doc.hospitals.some((h) => h.toLowerCase().includes(q));
      return matchesSpec && matchesSearch;
    });
  }, [searchQuery, activeSpec]);

  const visibleSlots = useMemo(() => {
    if (!selectedDoctor) return [];
    if (!selectedHospital) return selectedDoctor.slots;
    return selectedDoctor.slots.filter((s) => s.hospital === selectedHospital);
  }, [selectedDoctor, selectedHospital]);

  function openModal(doctor) {
    setSelectedDoctor(doctor);
    setSelectedHospital(doctor.hospitals.length === 1 ? doctor.hospitals[0] : "");
    setSelectedSlot(null);
    setBookingConfirmed(false);
  }

  function closeModal() {
    setSelectedDoctor(null);
    setSelectedHospital("");
    setSelectedSlot(null);
    setBookingConfirmed(false);
  }

  function handleProceed() {
    if (selectedSlot === null) return;
    // 👈 Checkout පිටුවට (`19Appointment-Confirmation-&-Checkout`) යොමු කරයි
    navigate("/patient/checkout"); 
  }

  return (
    <div className="min-h-screen bg-[#F4F7FE] font-sans">

      {/* LEFT SIDEBAR — desktop only */}
      <aside className="hidden md:flex fixed top-0 left-0 h-full w-72 flex-col bg-white border-r border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.03)] rounded-r-3xl z-40">
        
        {/* Logo Header (Linked to Home) */}
        <div onClick={() => navigate("/")} className="flex items-center gap-3 px-6 pt-8 pb-6 border-b border-slate-50 cursor-pointer">
          <div className="w-10 h-10 rounded-2xl bg-[#0052CC] flex items-center justify-center shadow-lg shadow-blue-200">
            <Stethoscope className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-base font-bold text-slate-800 tracking-tight">MediVault</p>
            <p className="text-xs text-slate-400 font-medium">Healthcare Platform</p>
          </div>
        </div>

        {/* Navigation menu items */}
        <nav className="flex-1 px-4 py-6 space-y-1">
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const isActive = activeNav === id;
            return (
              <button
                key={id}
                onClick={() => {
                  setActiveNav(id);
                  navigate(navPaths[id]);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200 text-left
                  ${isActive
                    ? "bg-[#0052CC]/10 text-[#0052CC]"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                  }`}
              >
                <span className={`w-8 h-8 flex items-center justify-center rounded-xl transition-all
                  ${isActive ? "bg-[#0052CC] text-white shadow-md shadow-blue-200" : "text-slate-400"}`}>
                  <Icon className="w-4 h-4" />
                </span>
                {label}
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#0052CC]" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="px-4 pb-6">
          <div className="bg-slate-50 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#0052CC] to-[#00A3C4] flex items-center justify-center text-white text-xs font-bold">
              PU
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-800 truncate">Patient User</p>
              <p className="text-xs text-slate-400">Premium Plan</p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="md:ml-72 pb-24 md:pb-0 min-h-screen">

        {/* Top Header & Command Section */}
        <div className="sticky top-0 z-30 bg-[#F4F7FE]/90 backdrop-blur-md px-4 md:px-8 pt-6 pb-4">
          <div className="mb-5">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">
              Find Your Medical Specialist
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Search registered medical practitioners and certified hospitals.
            </p>
          </div>

          {/* Omnibar search input */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#0052CC]" />
            <input
              type="text"
              placeholder="Search doctor, hospital, or specialization..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-14 pl-12 pr-5 rounded-2xl bg-white border border-slate-100
                shadow-[0_8px_30px_rgb(0,0,0,0.03)] text-slate-700 placeholder-slate-400
                text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0052CC]/20
                focus:border-[#0052CC]/30 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center
                  justify-center rounded-full bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                <X className="w-3.5 h-3.5 text-slate-500" />
              </button>
            )}
          </div>

          {/* Horizontal Scrollable Specialization Filter Pills */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide -mx-1 px-1">
            {SPECIALIZATIONS.map((spec) => {
              const isActive = activeSpec === spec;
              return (
                <button
                  key={spec}
                  onClick={() => setActiveSpec(spec)}
                  className={`flex-shrink-0 h-10 px-4 rounded-2xl text-xs font-semibold transition-all duration-200
                    ${isActive
                      ? "bg-[#00A3C4] text-white shadow-md shadow-teal-200"
                      : "bg-white text-slate-500 border border-slate-100 hover:border-[#00A3C4]/40 hover:text-[#00A3C4]"
                    }`}
                >
                  {spec}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Section Header */}
        <div className="px-4 md:px-8 mt-4 mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-800">Available Specialists &amp; Sessions</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              <span className="text-[#00A3C4] font-semibold">{filteredDoctors.length}</span> doctors found
            </p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-white border border-slate-100 flex items-center justify-center">
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
          </div>
        </div>

        {/* DOCTOR CARDS GRID */}
        <div className="px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredDoctors.length === 0 ? (
            <div className="col-span-2 py-20 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                <Search className="w-7 h-7 text-slate-300" />
              </div>
              <p className="text-slate-700 font-semibold">No specialists found</p>
              <p className="text-slate-400 text-sm mt-1">Try adjusting your search or filters</p>
            </div>
          ) : (
            filteredDoctors.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.03)]
                  p-5 flex flex-col gap-4 hover:shadow-[0_12px_40px_rgb(0,82,204,0.08)]
                  hover:border-[#0052CC]/20 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${doc.avatarColor}
                    flex items-center justify-center text-white font-bold text-lg flex-shrink-0
                    shadow-lg`}>
                    {doc.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-slate-800 leading-tight">{doc.name}</h3>
                    <span className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-semibold
                      ${SPEC_COLORS[doc.specialization] || "bg-slate-100 text-slate-600"}`}>
                      {doc.specialization}
                    </span>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                      <span className="text-xs font-bold text-slate-700">{doc.rating}</span>
                      <span className="text-xs text-slate-400">({doc.reviews} reviews)</span>
                    </div>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <span className="text-xs text-slate-500 font-medium">{doc.experience}</span>
                    <p className="text-[10px] text-slate-400">experience</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {doc.hospitals.map((h) => (
                    <span
                      key={h}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-50
                        border border-slate-100 text-xs text-slate-600 font-medium"
                    >
                      <Building2 className="w-3 h-3 text-slate-400" />
                      {h}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-slate-50">
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase tracking-wide">Consultation</p>
                    <p className="text-sm font-bold text-slate-800">{doc.fee}</p>
                  </div>
                  <button
                    onClick={() => openModal(doc)}
                    className="flex items-center gap-2 h-11 px-5 rounded-2xl bg-[#0052CC] text-white
                      text-sm font-semibold hover:bg-[#003d99] active:scale-95 transition-all
                      shadow-md shadow-blue-200"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    Book Appointment
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="h-8" />
      </main>

      {/* BOTTOM NAVIGATION BAR — mobile only */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-100
        flex justify-around items-center z-50 shadow-[0_-8px_30px_rgb(0,0,0,0.04)]">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeNav === id;
          return (
            <button
              key={id}
              onClick={() => {
                setActiveNav(id);
                navigate(navPaths[id]);
              }}
              className="flex flex-col items-center justify-center gap-1 flex-1 h-full
                active:scale-90 transition-transform"
            >
              <div className={`w-8 h-8 flex items-center justify-center rounded-xl transition-all
                ${isActive ? "bg-[#0052CC] text-white" : "text-slate-400"}`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className={`text-[9px] font-semibold tracking-wide transition-all
                ${isActive ? "text-[#0052CC]" : "text-slate-400"}`}>
                {isActive ? label : ""}
              </span>
            </button>
          );
        })}
      </nav>

      {/* BOOKING MODAL */}
      {selectedDoctor && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-end md:items-center
            justify-center p-0 md:p-4"
          onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
        >
          <div className="w-full md:max-w-xl bg-white rounded-t-3xl md:rounded-3xl
            shadow-[0_20px_60px_rgb(0,0,0,0.15)] overflow-hidden
            max-h-[92vh] md:max-h-[85vh] flex flex-col">

            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-slate-50">
              <div>
                <p className="text-xs text-[#00A3C4] font-semibold uppercase tracking-widest mb-0.5">
                  Schedule Appointment
                </p>
                <h2 className="text-lg font-bold text-slate-800 leading-tight">
                  {selectedDoctor.name}
                </h2>
                <p className="text-sm text-slate-500">{selectedDoctor.specialization}</p>
              </div>
              <button
                onClick={closeModal}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-slate-100
                  hover:bg-slate-200 transition-colors active:scale-90"
              >
                <X className="w-4 h-4 text-slate-600" />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">

              {bookingConfirmed ? (
                <div className="flex flex-col items-center text-center py-8 gap-4">
                  <div className="w-20 h-20 rounded-full bg-green-50 border-4 border-green-100
                    flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">Appointment Confirmed!</h3>
                    <p className="text-slate-500 text-sm mt-1.5">
                      Your session with <span className="font-semibold text-slate-700">{selectedDoctor.name}</span> has been booked.
                    </p>
                  </div>
                  <div className="bg-[#0052CC]/5 border border-[#0052CC]/10 rounded-2xl px-5 py-3 text-sm text-[#0052CC] font-medium w-full">
                    <p>{visibleSlots[selectedSlot]?.date} at {visibleSlots[selectedSlot]?.time}</p>
                    <p className="text-xs text-slate-500 font-normal mt-0.5">{visibleSlots[selectedSlot]?.hospital}</p>
                  </div>
                  <button
                    onClick={closeModal}
                    className="w-full h-13 py-3 rounded-2xl bg-[#0052CC] text-white font-semibold
                      hover:bg-[#003d99] transition-colors mt-2"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  {/* Hospital Choice Dropdown */}
                  {selectedDoctor.hospitals.length > 1 && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                        Select Hospital / Venue
                      </label>
                      <div className="relative">
                        <select
                          value={selectedHospital}
                          onChange={(e) => {
                            setSelectedHospital(e.target.value);
                            setSelectedSlot(null);
                          }}
                          className="w-full h-12 pl-4 pr-10 rounded-2xl border border-slate-200 bg-slate-50
                            text-slate-700 text-sm font-medium appearance-none focus:outline-none
                            focus:ring-2 focus:ring-[#0052CC]/20 focus:border-[#0052CC]/30 cursor-pointer"
                        >
                          <option value="">— All Hospitals —</option>
                          {selectedDoctor.hospitals.map((h) => (
                            <option key={h} value={h}>{h}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>
                  )}

                  {/* Available Sessions Matrix Grid */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Available Sessions
                      </label>
                      <span className="text-xs text-[#00A3C4] font-semibold">
                        {visibleSlots.length} slots available
                      </span>
                    </div>

                    {visibleSlots.length === 0 ? (
                      <p className="text-sm text-slate-400 text-center py-6">
                        No sessions available for this selection.
                      </p>
                    ) : (
                      <div className="grid grid-cols-2 gap-2.5">
                        {visibleSlots.map((slot, idx) => {
                          const isSelected = selectedSlot === idx;
                          return (
                            <button
                              key={idx}
                              onClick={() => setSelectedSlot(idx)}
                              className={`flex flex-col items-start p-3.5 rounded-2xl border text-left
                                transition-all duration-200 active:scale-95
                                ${isSelected
                                  ? "bg-[#0052CC] border-[#0052CC] shadow-md shadow-blue-200"
                                  : "bg-slate-50 border-slate-100 hover:border-[#0052CC]/30 hover:bg-[#0052CC]/5"
                                }`}
                            >
                              <span className={`text-xs font-semibold leading-tight
                                ${isSelected ? "text-blue-100" : "text-slate-500"}`}>
                                {slot.date}
                              </span>
                              <span className={`text-sm font-bold mt-0.5
                                ${isSelected ? "text-white" : "text-slate-800"}`}>
                                <Clock className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />
                                {slot.time}
                              </span>
                              <span className={`text-[10px] mt-1 font-medium truncate w-full
                                ${isSelected ? "text-blue-200" : "text-slate-400"}`}>
                                {slot.hospital}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Consultation Fee summary row */}
                  <div className="bg-slate-50 rounded-2xl px-4 py-3 flex items-center justify-between">
                    <span className="text-sm text-slate-500 font-medium">Consultation Fee</span>
                    <span className="text-base font-bold text-slate-800">{selectedDoctor.fee}</span>
                  </div>
                </>
              )}
            </div>

            {/* Modal Footer */}
            {!bookingConfirmed && (
              <div className="px-6 pb-6 pt-3 border-t border-slate-50">
                <button
                  onClick={handleProceed}
                  disabled={selectedSlot === null}
                  className={`w-full h-13 py-3.5 rounded-2xl text-white font-bold text-sm
                    flex items-center justify-center gap-2 transition-all duration-200
                    ${selectedSlot !== null
                      ? "bg-[#0052CC] hover:bg-[#003d99] shadow-lg shadow-blue-200 active:scale-95"
                      : "bg-slate-200 text-slate-400 cursor-not-allowed"
                    }`}
                >
                  <CalendarCheck className="w-4 h-4" />
                  Proceed to Checkout
                  {selectedSlot !== null && <ArrowRight className="w-4 h-4 ml-1" />}
                </button>
                {selectedSlot === null && (
                  <p className="text-center text-xs text-slate-400 mt-2">
                    Select a session above to continue
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}