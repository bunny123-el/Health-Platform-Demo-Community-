import { PageHeader } from './PageHeader';
import { PageId } from '../App';
import { CheckCircle, Calendar, Home } from 'lucide-react';

interface BookingConfirmedProps {
  onNavigate: (page: PageId) => void;
}

export function BookingConfirmed({ onNavigate }: BookingConfirmedProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Appointment Confirmed"
        onBack={() => onNavigate('patient_dashboard')}
      />
      
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          
          <h2 className="text-gray-900 mb-3">Appointment Successfully Booked!</h2>
          <p className="text-gray-600 mb-6">
            Your appointment has been confirmed. A reminder will be sent before your scheduled slot.
          </p>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-blue-900 text-sm">
              You will receive a confirmation SMS and email with appointment details shortly.
            </p>
          </div>
          
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => onNavigate('patient_dashboard')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            >
              <Home className="w-4 h-4 mr-2" />
              Back to Dashboard
            </button>
            <button
              onClick={() => onNavigate('book_appointment')}
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors flex items-center"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Book Another
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
