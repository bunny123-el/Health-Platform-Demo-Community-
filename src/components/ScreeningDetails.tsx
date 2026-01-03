import { PageHeader } from './PageHeader';
import { PageId } from '../App';
import { CheckCircle, AlertTriangle, Plus, Send } from 'lucide-react';

interface ScreeningDetailsProps {
  onNavigate: (page: PageId) => void;
}

export function ScreeningDetails({ onNavigate }: ScreeningDetailsProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Screening Details — Ravi (Grade 3)"
        subtitle="Review and take action on student screening"
        onBack={() => onNavigate('doctor_appointments')}
      />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Student Info Card */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <h3 className="text-gray-900 mb-4">Student Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="text-gray-600 text-sm">Name</p>
              <p className="text-gray-900">Ravi Kumar</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Class</p>
              <p className="text-gray-900">3</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Screening Date</p>
              <p className="text-gray-900">2025-10-20</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Age</p>
              <p className="text-gray-900">8 years</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Parent Contact</p>
              <p className="text-gray-900">+91-9876543210</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Risk Level</p>
              <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs">High</span>
            </div>
          </div>
        </div>

        {/* Vitals */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <h3 className="text-gray-900 mb-4">Quick Vitals</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-600 text-sm">Height</p>
              <p className="text-blue-900 text-xl mt-1">125 cm</p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-600 text-sm">Weight</p>
              <p className="text-blue-900 text-xl mt-1">23 kg</p>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-yellow-600 text-sm">BMI</p>
              <p className="text-yellow-900 text-xl mt-1">14.7 (12th pct)</p>
            </div>
          </div>
        </div>

        {/* Findings */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <h3 className="text-gray-900 mb-4">Findings</h3>
          <div className="space-y-3">
            <div className="flex items-start">
              <AlertTriangle className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-gray-900">Vision left abnormal</p>
                <p className="text-gray-600 text-sm">Left eye: 6/18 (Refer to ophthalmologist)</p>
              </div>
            </div>
            <div className="flex items-start">
              <AlertTriangle className="w-5 h-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-gray-900">Dental: Mild cavities</p>
                <p className="text-gray-600 text-sm">2 cavities detected on molars</p>
              </div>
            </div>
            <div className="flex items-start">
              <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-gray-900">Hearing normal</p>
                <p className="text-gray-600 text-sm">Both ears responding well</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          <button className="bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center">
            <CheckCircle className="w-4 h-4 mr-2" />
            Approve Screening
          </button>
          <button
            onClick={() => onNavigate('referral_bot_modal')}
            className="bg-orange-600 text-white px-4 py-3 rounded-lg hover:bg-orange-700 transition-colors flex items-center justify-center"
          >
            <AlertTriangle className="w-4 h-4 mr-2" />
            Refer / Triage
          </button>
          <button
            onClick={() => onNavigate('add_diagnosis_modal')}
            className="bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Diagnosis
          </button>
          <button
            onClick={() => onNavigate('add_prescription_modal')}
            className="bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Prescription
          </button>
          <button className="bg-gray-600 text-white px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors flex items-center justify-center">
            <Send className="w-4 h-4 mr-2" />
            Send to Parent
          </button>
        </div>
      </div>
    </div>
  );
}
