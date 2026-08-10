import React, { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { initializeDemoAccounts } from './utils/initDemoAccounts.js';
import { MainDashboard } from './components/MainDashboard.jsx';
import { SchoolHome } from './components/SchoolHome.jsx';
import { StudentRegistration } from './components/StudentRegistration.jsx';
import { ScreeningSchedule } from './components/ScreeningSchedule.jsx';
import { ScreeningForm } from './components/ScreeningForm.jsx';
import { ScreeningResults } from './components/ScreeningResults.jsx';
import { SchoolReports } from './components/SchoolReports.jsx';
import { PatientDashboard } from './components/PatientDashboard.jsx';
import { BookAppointment } from './components/BookAppointment.tsx';
import { BookingConfirmed } from './components/BookingConfirmed.jsx';
import { PrescriptionList } from './components/PrescriptionList.jsx';
import { EmergencyFinder } from './components/EmergencyFinder.jsx';
import { NearbyHospitals } from './components/NearbyHospitals';
import { DoctorAppointments } from './components/DoctorAppointments.jsx';
import { ScreeningDetails } from './components/ScreeningDetails.jsx';
import { PatientProfile } from './components/PatientProfile.jsx';
import { TeleconsultStub } from './components/TeleconsultStub.jsx';
import { BotsHub } from './components/BotsHub.jsx';
import Login from './components/Login.jsx';
import Signup from './components/Signup.jsx';
import { useAuth } from './context/AuthContext.jsx';
import { BotBMIDemo } from './components/BotBMIDemo.jsx';
import { BotSymptomDemo } from './components/BotSymptomDemo.jsx';
import { BotScreeningDemo } from './components/BotScreeningDemo.jsx';
import { ReferralBotModal } from './components/ReferralBotModal';
import { AddDiagnosisModal } from './components/AddDiagnosisModal';
import { AddPrescriptionModal } from './components/AddPrescriptionModal';
import { PrescriptionSentConfirm } from './components/PrescriptionSentConfirm';
import StudentList from './components/StudentList';
import { HospitalDashboard } from './components/HospitalDashboard.jsx';
import { StudentMedicalProfile } from './components/StudentMedicalProfile.jsx';
import { VaccinationDashboard } from './components/VaccinationDashboard.jsx';
import { VaccinationManagement } from './components/VaccinationManagement.jsx';
import { IncidentReportForm } from './components/IncidentReportForm.jsx';
import { IncidentTimeline } from './components/IncidentTimeline.jsx';
import { HealthAnalytics } from './components/HealthAnalytics.jsx';
import { HealthAssistantAI } from './components/HealthAssistantAI.jsx';

export type PageId =
  | 'home'
  | 'hospital_dashboard'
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
  | 'student_medical_profile'
  | 'vaccination_dashboard'
  | 'vaccination_management'
  | 'incident_report_form'
  | 'incident_timeline'
  | 'health_analytics'
  | 'health_assistant_ai'
  | 'login'
  | 'signup';

export default function App() {
  // Helper function to validate page IDs
  const isValidPageId = (pageId: string): boolean => {
    const validPages: PageId[] = [
      'home', 'hospital_dashboard', 'school_home', 'student_registration', 'screening_schedule',
      'screening_form', 'screening_results', 'school_reports', 'patient_dashboard',
      'book_appointment', 'booking_confirmed', 'prescription_list', 'emergency_finder',
      'nearby_hospitals', 'doctor_appointments', 'screening_details_ravi',
      'patient_profile', 'teleconsult_stub', 'bots_hub', 'bot_bmi_demo',
      'bot_symptom_demo', 'bot_screening_demo', 'referral_bot_modal',
      'add_diagnosis_modal', 'add_prescription_modal', 'prescription_sent_confirm',
      'student_list', 'student_medical_profile', 'vaccination_dashboard', 'vaccination_management',
      'incident_report_form', 'incident_timeline', 'health_analytics', 'health_assistant_ai', 'login', 'signup'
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

  // auth and routing helpers must be declared before effects that use them
  const auth: any = useAuth();

  const pageRoleMap: Record<string, string> = React.useMemo(() => ({
    school_home: 'admin',
    student_registration: 'admin',
    screening_schedule: 'admin',
    screening_form: 'admin',
    screening_results: 'admin',
    school_reports: 'admin',
    student_list: 'admin',
    student_medical_profile: 'admin',
    vaccination_dashboard: 'admin',
    vaccination_management: 'admin',
    patient_dashboard: 'patient',
    book_appointment: 'patient',
    booking_confirmed: 'patient',
    prescription_list: 'patient',
    patient_profile: 'patient',
    emergency_finder: 'patient',
    nearby_hospitals: 'patient',
    doctor_appointments: 'doctor',
    teleconsult_stub: 'doctor',
    add_diagnosis_modal: 'doctor',
    add_prescription_modal: 'doctor',
    prescription_sent_confirm: 'doctor',
    hospital_dashboard: 'hospital',
    health_analytics: 'doctor',
    health_assistant_ai: 'patient'
  }), []);

  const navigate = React.useCallback((pageId: PageId, data?: any) => {
    if (data) {
      setFormData(prev => ({ ...prev, ...data }));
    }
    setCurrentPage(pageId);
  }, []);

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

  // Listen for hash changes (use centralized navigate so auth checks run)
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

  // On initial load, guard direct URL hashes that require authentication
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash && isValidPageId(hash)) {
      const requiredRole = pageRoleMap[hash];
      if (requiredRole && !auth.isAuthenticated(requiredRole)) {
        setFormData((f) => ({ ...f, role: requiredRole, returnTo: hash }));
        setCurrentPage('login');
      }
    }
  }, []);

  // If auth changes (logout), ensure current page stays protected
  const loggedRolesKey = JSON.stringify(auth.userRoles || {});
  useEffect(() => {
    const requiredRole = pageRoleMap[currentPage as string];
    if (requiredRole && !auth.isAuthenticated(requiredRole)) {
      setFormData((f) => ({ ...f, role: requiredRole, returnTo: currentPage }));
      setCurrentPage('login');
    }
  }, [loggedRolesKey, currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <MainDashboard onNavigate={(link) => navigate(link as PageId)} />;
      case 'hospital_dashboard':
        return <HospitalDashboard onNavigate={navigate} />;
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
      case 'student_medical_profile':
        return <StudentMedicalProfile onNavigate={navigate} formData={formData} />;
      case 'vaccination_dashboard':
        return <VaccinationDashboard onNavigate={navigate} />;
      case 'vaccination_management':
        return <VaccinationManagement onNavigate={navigate} />;
      case 'incident_report_form':
        return <IncidentReportForm onNavigate={navigate} />;
      case 'incident_timeline':
        return <IncidentTimeline onNavigate={navigate} />;
      case 'health_analytics':
        return <HealthAnalytics onNavigate={navigate} />;
      case 'health_assistant_ai':
        return <HealthAssistantAI onNavigate={navigate} />;
      default:
        return <MainDashboard onNavigate={(link) => navigate(link as PageId)} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderPage()}
    </div>
  );
}
