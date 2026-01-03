import { PageHeader } from './PageHeader';
import { PageId } from '../App';
import { CheckCircle, FileText, Home } from 'lucide-react';

interface PrescriptionSentConfirmProps {
  onNavigate: (page: PageId) => void;
}

export function PrescriptionSentConfirm({ onNavigate }: PrescriptionSentConfirmProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Prescription Sent"
        onBack={() => onNavigate('doctor_appointments')}
      />
      
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          
          <h2 className="text-gray-900 mb-3">Prescription Sent Successfully!</h2>
          <p className="text-gray-600 mb-6">
            Prescription has been created, PDF generated, and notification sent to parent.
          </p>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-center text-blue-900">
              <FileText className="w-5 h-5 mr-2" />
              <span>PDF prescription has been emailed to the parent</span>
            </div>
          </div>
          
          <div className="space-y-2 text-sm text-gray-600 mb-6">
            <p>✓ Diagnosis recorded</p>
            <p>✓ Prescription generated</p>
            <p>✓ Parent notification sent</p>
            <p>✓ Appointment marked as completed</p>
            <p>✓ Follow-up scheduled</p>
          </div>
          
          <button
            onClick={() => onNavigate('doctor_appointments')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center mx-auto"
          >
            <Home className="w-4 h-4 mr-2" />
            Back to Appointments
          </button>
        </div>
      </div>
    </div>
  );
}
