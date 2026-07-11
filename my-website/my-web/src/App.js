import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// පිටු 23 ම 'src/pages' ෆෝල්ඩරයෙන් Import කර ගැනීම
import HomePage from './pages/1HomePage';
import LoginPage from './pages/2LoginPage';
import SignUpPage from './pages/3SignUpPage';
import HospitalOverview from './pages/5Hospital-Overview-Dashboard';
import HospitalProfile from './pages/6Hospital-Profile-Management';
import DoctorRecruitment from './pages/7Doctor-Recruitment-&-Staff';
import HospitalBookings from './pages/8Hospital-Bookings-&-Schedule';
import HospitalReviews from './pages/9Hospital-reviews-and-doctor-reviews';
import DoctorOverview from './pages/10Doctor-Overview-Dashboard';
import DoctorProfile from './pages/11Doctor-Profile-Management';
import HospitalAffiliation from './pages/12Hospital-Affiliation-Page';
import PatientConsultationScan from './pages/13Patient-Consultation-&-QR-Scan';
import PatientEhealthRecords from './pages/14Patient-E-Health-Records-EHR';
import DoctorSchedulesBookings from './pages/15Doctor-Schedules-&-Bookings';
import DoctorReviews from './pages/16Doctor-Reviews';
import PatientOverview from './pages/17Patient-Overview';
import DoctorHospitalSearch from './pages/18Doctor-&-Hospital-Search-Channeling';
import AppointmentConfirmation from './pages/19Appointment-Confirmation-&-Checkout';
import PatientMyBookings from './pages/20Patient-My-Bookings-History';
import PatientMedicalRecords from './pages/21Patient-Medical-Records-EHR-History';
import PatientProfileSettings from './pages/22Patient-Profile-&-Settings';
import EmergencyQuick from './pages/23Emergency-Quick';

function App() {
  return (
    <Router>
      <Routes>
        {/* පොදු පිටු (Public Pages) */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />

        {/* රෝහල් පද්ධතිය (Hospital Dashboard) */}
        <Route path="/hospital/overview" element={<HospitalOverview />} />
        <Route path="/hospital/profile" element={<HospitalProfile />} />
        <Route path="/hospital/staff" element={<DoctorRecruitment />} />
        <Route path="/hospital/bookings" element={<HospitalBookings />} />
        <Route path="/hospital/reviews" element={<HospitalReviews />} />

        {/* වෛද්‍ය පද්ධතිය (Doctor Dashboard) */}
        <Route path="/doctor/overview" element={<DoctorOverview />} />
        <Route path="/doctor/profile" element={<DoctorProfile />} />
        <Route path="/doctor/affiliations" element={<HospitalAffiliation />} />
        
        {/* 👈 13 වෙනි පිටුව සඳහා ලිපින 2ම (scan සහ consultation) වැඩ කරන සේ සකසන ලදී */}
        <Route path="/doctor/scan" element={<PatientConsultationScan />} />
        <Route path="/doctor/consultation" element={<PatientConsultationScan />} />
        
        {/* 👈 14 වෙනි පිටුව සඳහා ලිපින 2ම (patient-ehr සහ patient-records) සකසන ලදී */}
        <Route path="/doctor/patient-ehr" element={<PatientEhealthRecords />} />
        <Route path="/doctor/patient-records" element={<PatientEhealthRecords />} />
        
        <Route path="/doctor/schedules" element={<DoctorSchedulesBookings />} />
        <Route path="/doctor/reviews" element={<DoctorReviews />} />

        {/* රෝගී පද්ධතිය (Patient Dashboard) */}
        <Route path="/patient/overview" element={<PatientOverview />} />
        <Route path="/patient/search" element={<DoctorHospitalSearch />} />
        <Route path="/patient/checkout" element={<AppointmentConfirmation />} />
        <Route path="/patient/bookings" element={<PatientMyBookings />} />
        <Route path="/patient/records" element={<PatientMedicalRecords />} />
        <Route path="/patient/profile" element={<PatientProfileSettings />} />

        {/* හදිසි අවස්ථා පොදු පිටුව (Emergency Page) */}
        <Route path="/emergency" element={<EmergencyQuick />} />
        <Route path="/emergency-quick" element={<EmergencyQuick />} />
      </Routes>
    </Router>
  );
}

export default App;