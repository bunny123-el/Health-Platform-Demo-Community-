import { useState } from 'react';
import { PageHeader } from './PageHeader';
import { PageId } from '../App';
import { Calendar, Check } from 'lucide-react';
import { API_BASE } from '../utils/api';

interface BookAppointmentProps {
  onNavigate: (page: PageId) => void;
}

export function BookAppointment({ onNavigate }: BookAppointmentProps) {
  const [formData, setFormData] = useState({
    consult_type: '',
    select_doctor: '',
    select_date: '',
    select_time: '',
    reason: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const appointmentData = {
        doctorId: formData.select_doctor,
        consultType: formData.consult_type,
        appointmentDate: formData.select_date,
        appointmentTime: formData.select_time,
        reason: formData.reason,
        patientName: 'Current Patient', // This should come from user context
        patientAge: '30', // This should come from user context
        status: 'confirmed' // Patient sees this as confirmed, but hospital approval is still pending
      };

      const response = await fetch(`${API_BASE}/api/appointments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(appointmentData),
      });

      if (response.ok) {
        onNavigate('booking_confirmed');
      } else {
        console.error('Failed to book appointment');
        // You might want to show an error message to the user
      }
    } catch (error) {
      console.error('Error booking appointment:', error);
      // You might want to show an error message to the user
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Medical Request Form"
        subtitle="Submit a medical request for school clinical support"
        onBack={() => onNavigate('patient_dashboard')}
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border p-6">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">Grade / Class</label>
                <input
                  type="text"
                  placeholder="e.g. 10-A"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Roll Number</label>
                <input
                  type="text"
                  placeholder="e.g. 42"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Support Type</label>
              <select
                required
                value={formData.consult_type}
                onChange={(e) => setFormData({ ...formData, consult_type: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select type</option>
                <option value="General">General Consultation</option>
                <option value="Follow-up">Follow-up</option>
                <option value="Pediatrics">Pediatrics</option>
                <option value="Nutrition">Nutrition Counseling</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Select Medical Staff</label>
              <select
                required
                value={formData.select_doctor}
                onChange={(e) => setFormData({ ...formData, select_doctor: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Choose staff member</option>
                <option value="dr_demo">Dr. Demo - School Physician</option>
                <option value="dr_kumar">Dr. Kumar - Campus Pediatrician</option>
                <option value="dr_sharma">Dr. Sharma - Wellness Coach</option>
                <option value="dr_patel">Dr. Patel - ENT Specialist</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">Preferred Date</label>
                <input
                  type="date"
                  required
                  value={formData.select_date}
                  onChange={(e) => setFormData({ ...formData, select_date: e.target.value })}
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Preferred Time</label>
                <select
                  required
                  value={formData.select_time}
                  onChange={(e) => setFormData({ ...formData, select_time: e.target.value })}
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Choose time slot</option>
                  <option value="09:00">09:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="15:00">03:00 PM</option>
                  <option value="16:00">04:00 PM</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Reason for Request</label>
              <textarea
                required
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
                placeholder="Briefly describe the student symptoms or reason for the request"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Upload Clearance/Reports (optional)</label>
              <input
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-gray-500 text-sm mt-1">Upload any relevant school medical forms or test results</p>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            >
              <Check className="w-4 h-4 mr-2" />
              Submit Request
            </button>
            <button
              type="button"
              onClick={() => onNavigate('patient_dashboard')}
              className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
