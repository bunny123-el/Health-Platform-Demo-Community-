import React, { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { MainDashboard } from './components/MainDashboard.jsx';
import { SchoolHome } from './components/SchoolHome';
import { StudentRegistration } from './components/StudentRegistration';
import { ScreeningSchedule } from './components/ScreeningSchedule';
import { ScreeningForm } from './components/ScreeningForm';
import { ScreeningResults } from './components/ScreeningResults';
import { SchoolReports } from './components/SchoolReports';
import { PatientDashboard } from './components/PatientDashboard';
import { BookAppointment } from './components/BookAppointment';
import { BookingConfirmed } from './components/BookingConfirmed';
import { PrescriptionList } from './components/PrescriptionList';
import { EmergencyFinder } from './components/EmergencyFinder';
import { NearbyHospitals } from './components/NearbyHospitals';
import { DoctorAppointments } from './components/DoctorAppointments';
import { ScreeningDetails } from './components/ScreeningDetails';
import { PatientProfile } from './components/PatientProfile.jsx';
import { TeleconsultStub } from './components/TeleconsultStub.jsx';
import { BotsHub } from './components/BotsHub';
import Login from './components/Login.jsx';
import Signup from './components/Signup.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { BotBMIDemo } from './components/BotBMIDemo';
import { BotSymptomDemo } from './components/BotSymptomDemo';
import { BotScreeningDemo } from './components/BotScreeningDemo';
import { ReferralBotModal } from './components/ReferralBotModal';
import { AddDiagnosisModal } from './components/AddDiagnosisModal';
import { AddPrescriptionModal } from './components/AddPrescriptionModal';
import { PrescriptionSentConfirm } from './components/PrescriptionSentConfirm';
import StudentList from './components/StudentList';

export type PageId = 
  | 'home'
  | 'school_home'
  | 'student_registration'
  | 'screening_schedule'
  | 'screening_form'
  | 'screening_results'
  | 'school_reports'
  | 'patient_dashboard'
  | 'book_appointment'
  | 'booking_confirmed'
  | 'prescription_list'
  | 'emergency_finder'
  | 'nearby_hospitals'
  | 'doctor_appointments'
  | 'screening_details_ravi'
  | 'patient_profile'
  | 'teleconsult_stub'
  | 'bots_hub'
  | 'bot_bmi_demo'
  | 'bot_symptom_demo'
  | 'bot_screening_demo'
  | 'referral_bot_modal'
  | 'add_diagnosis_modal'
  | 'add_prescription_modal'
  | 'prescription_sent_confirm'
  | 'student_list'
  | 'login'
  | 'signup';

export default function App() {
  // Helper function to validate page IDs
  const isValidPageId = (pageId: string): boolean => {
    const validPages: PageId[] = [
      'home', 'school_home', 'student_registration', 'screening_schedule',
      'screening_form', 'screening_results', 'school_reports', 'patient_dashboard',
      'book_appointment', 'booking_confirmed', 'prescription_list', 'emergency_finder',
      'nearby_hospitals', 'doctor_appointments', 'screening_details_ravi',
      'patient_profile', 'teleconsult_stub', 'bots_hub', 'bot_bmi_demo',
      'bot_symptom_demo', 'bot_screening_demo', 'referral_bot_modal',
      'add_diagnosis_modal', 'add_prescription_modal', 'prescription_sent_confirm',
      'student_list', 'login', 'signup'
    ];
    return validPages.includes(pageId as PageId);
  };

  // Initialize from URL hash if available, otherwise default to 'home'
  const getInitialPage = (): PageId => {
    const hash = window.location.hash.slice(1); // Remove the '#' symbol
    if (hash && isValidPageId(hash)) {
      return hash as PageId;
    }
    return 'home';
  };

  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [formData, setFormData] = useState({});

  // Update URL hash when page changes
  useEffect(() => {
    if (currentPage !== 'home') {
      window.location.hash = currentPage;
    } else {
      // Remove hash for home page to keep URL clean
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname);
      }
    }
  }, [currentPage]);

  // Listen for hash changes (e.g., browser back/forward buttons)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash && isValidPageId(hash)) {
        setCurrentPage(hash as PageId);
      } else if (!hash) {
        setCurrentPage('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (pageId: PageId, data?: any) => {
    if (data) {
      setFormData({ ...formData, ...data });
    }
    setCurrentPage(pageId);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <MainDashboard onNavigate={(link) => navigate(link as PageId)} />;
      case 'school_home':
        return <SchoolHome onNavigate={navigate} />;
      case 'student_registration':
        return <StudentRegistration onNavigate={navigate} />;
      case 'screening_schedule':
        return <ScreeningSchedule onNavigate={navigate} />;
      case 'screening_form':
        return <ScreeningForm onNavigate={navigate} />;
      case 'screening_results':
        return <ScreeningResults onNavigate={navigate} />;
      case 'school_reports':
        return <SchoolReports onNavigate={navigate} />;
      case 'patient_dashboard':
        return <PatientDashboard onNavigate={navigate} />;
      case 'book_appointment':
        return <BookAppointment onNavigate={navigate} />;
      case 'booking_confirmed':
        return <BookingConfirmed onNavigate={navigate} />;
      case 'prescription_list':
        return <PrescriptionList onNavigate={navigate} />;
      case 'emergency_finder':
        return <EmergencyFinder onNavigate={navigate} />;
      case 'nearby_hospitals':
        return <NearbyHospitals onNavigate={navigate} />;
      case 'doctor_appointments':
        return <DoctorAppointments onNavigate={navigate} />;
      case 'screening_details_ravi':
        return <ScreeningDetails onNavigate={navigate} />;
      case 'patient_profile':
        return <PatientProfile onNavigate={navigate} formData={formData} />;
      case 'teleconsult_stub':
        return <TeleconsultStub onNavigate={navigate} formData={formData} />;
      case 'login':
        return <Login onNavigate={navigate} formData={formData} />;
      case 'signup':
        return <Signup onNavigate={navigate} formData={formData} />;
      case 'bots_hub':
        return <BotsHub onNavigate={navigate} />;
      case 'bot_bmi_demo':
        return <BotBMIDemo onNavigate={navigate} />;
      case 'bot_symptom_demo':
        return <BotSymptomDemo onNavigate={navigate} />;
      case 'bot_screening_demo':
        return <BotScreeningDemo onNavigate={navigate} />;
      case 'referral_bot_modal':
        return <ReferralBotModal onNavigate={navigate} />;
      case 'add_diagnosis_modal':
        return <AddDiagnosisModal onNavigate={navigate} formData={formData} />;
      case 'add_prescription_modal':
        return <AddPrescriptionModal onNavigate={navigate} formData={formData} />;
      case 'prescription_sent_confirm':
        return <PrescriptionSentConfirm onNavigate={navigate} />;
      case 'student_list':
        return <StudentList onNavigate={navigate} />;
      default:
        return <MainDashboard onNavigate={(link) => navigate(link as PageId)} />;
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gray-50">
        {renderPage()}
      </div>
    </AuthProvider>
  );
}
