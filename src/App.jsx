import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { MainDashboard } from './components/MainDashboard.jsx';
import { SchoolHome } from './components/SchoolHome';
import { SchoolRoster } from './components/SchoolRoster';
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
import { TeleconsultStub } from './components/TeleconsultStub';
import { BotsHub } from './components/BotsHub';
import { BotBMIDemo } from './components/BotBMIDemo';
import { BotSymptomDemo } from './components/BotSymptomDemo';
import { BotScreeningDemo } from './components/BotScreeningDemo';
import { ReferralBotModal } from './components/ReferralBotModal';
import { AddDiagnosisModal } from './components/AddDiagnosisModal';
import { AddPrescriptionModal } from './components/AddPrescriptionModal';

import { PrescriptionSentConfirm } from './components/PrescriptionSentConfirm';
import PatientList from './components/PatientList';
import StudentList from './components/StudentList';



export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [formData, setFormData] = useState({});

  const navigate = (pageId, data) => {
    if (data) {
      setFormData({ ...formData, ...data });
    }
    setCurrentPage(pageId);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <MainDashboard onNavigate={navigate} />;
      case 'dashboard':
        return <Dashboard onNavigate={navigate} />;
      case 'school_home':
        return <SchoolHome onNavigate={navigate} />;
      case 'school_roster':
        return <SchoolRoster onNavigate={navigate} />;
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
        return <PatientProfile onNavigate={navigate} />;
      case 'teleconsult_stub':
        return <TeleconsultStub onNavigate={navigate} />;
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
      case 'patient_list':
        return <PatientList />;
      case 'student_list':
        return <StudentList />;
      default:
        return <MainDashboard onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderPage()}
    </div>
  );
}
