import React, { useState, useEffect } from 'react';
import { PageHeader } from './PageHeader';
import { User, Calendar, FileText, Activity, TrendingUp, Video, Phone } from 'lucide-react';
import PatientRecord from './PatientRecord';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function PatientProfile({ onNavigate, formData }) {
  // Initial data from navigation
  const initialData = formData?.patient || formData?.appointment || {
    name: formData?.patientName || 'Student',
    age: formData?.patientAge || 'N/A',
    email: formData?.patientEmail || '',
    _id: formData?.patientId || formData?._id
  };

  const [patient, setPatient] = useState(initialData);

  // Fetch full patient details on mount
  useEffect(() => {
    async function fetchPatientDetails() {
      if (!initialData._id) return;

      try {
        const response = await fetch(`http://localhost:3000/api/patients/${initialData._id}`);
        if (response.ok) {
          const fullData = await response.json();
          // Merge with initial data (preserve any context specific stuff if needed)
          setPatient(prev => ({ ...prev, ...fullData }));
        }
      } catch (err) {
        console.error('Error fetching patient details:', err);
      }
    }

    fetchPatientDetails();
  }, [initialData._id]);

  const bmiHistory = [
    { month: 'Jan', bmi: 13.8 },
    { month: 'Mar', bmi: 14.2 },
    { month: 'May', bmi: 14.5 },
    { month: 'Jul', bmi: 14.6 },
    { month: 'Sep', bmi: 14.7 },
    { month: 'Nov', bmi: 14.7 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Student Health Record"
        subtitle="Comprehensive institutional health history"
        onBack={() => onNavigate('doctor_appointments')}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Summary */}
          <div className="lg:col-span-1 space-y-6">
            <PatientRecord patient={patient} />

            {/* Call Doctor Button */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-gray-900 mb-4 flex items-center">
                <Phone className="w-5 h-5 mr-2 text-green-600" />
                Quick Actions
              </h3>
              <button
                onClick={() => onNavigate('teleconsult_stub', {
                  patient: patient,
                  patientName: patient.name || patient.patientName,
                  patientAge: patient.age || patient.patientAge,
                  patientEmail: patient.email || patient.patientEmail,
                  patientId: patient._id || patient.patientId,
                  appointment: formData?.appointment,
                  returnTo: 'patient_profile',
                  formData: formData
                })}
                className="w-full bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center shadow-md"
              >
                <Video className="w-5 h-5 mr-2" />
                Call Doctor (Teleconsult)
              </button>
            </div>

            {/* Medical Summary */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-gray-900 mb-4 flex items-center">
                <Activity className="w-5 h-5 mr-2 text-red-500" />
                Medical Summary
              </h3>
              <div className="space-y-3">
                <div>
                  <p className="text-gray-600 text-sm">Chronic Conditions</p>
                  <p className="text-gray-900">None</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Allergies</p>
                  <p className="text-gray-900">None reported</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Current Medications</p>
                  <p className="text-gray-900">None</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Detailed Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Growth Chart */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-gray-900 mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
                Growth Chart - BMI Trend
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={bmiHistory}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="bmi" stroke="#3B82F6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Recent Appointments */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-gray-900 mb-4 flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-green-600" />
                Appointments History
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-gray-900">School Screening</p>
                    <p className="text-gray-600 text-sm">Dr. Kumar - 2025-10-20</p>
                  </div>
                  <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs">
                    Pending Review
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-gray-900">Annual Health Check</p>
                    <p className="text-gray-600 text-sm">Dr. Sharma - 2025-05-15</p>
                  </div>
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                    Completed
                  </span>
                </div>
              </div>
            </div>

            {/* Screening History */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-gray-900 mb-4 flex items-center">
                <FileText className="w-5 h-5 mr-2 text-purple-600" />
                Screening History
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-4 py-2 text-left text-gray-700 text-sm">Date</th>
                      <th className="px-4 py-2 text-left text-gray-700 text-sm">Type</th>
                      <th className="px-4 py-2 text-left text-gray-700 text-sm">Result</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr>
                      <td className="px-4 py-3 text-gray-600 text-sm">2025-10-20</td>
                      <td className="px-4 py-3 text-gray-700 text-sm">Vision & Dental</td>
                      <td className="px-4 py-3">
                        <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs">
                          Action Required
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-gray-600 text-sm">2025-05-15</td>
                      <td className="px-4 py-3 text-gray-700 text-sm">Complete Health</td>
                      <td className="px-4 py-3">
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                          Normal
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
