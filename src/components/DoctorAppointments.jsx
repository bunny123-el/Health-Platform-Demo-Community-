import React, { useEffect, useState } from 'react';
import { PageHeader } from './PageHeader';
import { Video, Eye, CheckCircle, Pill, Phone } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000';

export function DoctorAppointments({ onNavigate }) {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // FETCH - Get appointments for today
  useEffect(() => {
    async function fetchAppointments() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`${API_BASE}/api/appointments`);
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const data = await res.json();
        
        // For testing, show all appointments (not just today's)
        const todaysAppointments = data.items.filter(apt => apt.status === 'confirmed' || apt.status === 'pending'); // Show confirmed and pending appointments
        
        // Fetch patient phone numbers if not in appointment
        const appointmentsWithPhones = await Promise.all(
          todaysAppointments.map(async (apt) => {
            let phone = apt.patientPhone || apt.phone || '';
            
            // If no phone in appointment, try to fetch from patient record
            if (!phone && apt.patientId) {
              try {
                const patientRes = await fetch(`${API_BASE}/api/patients/${apt.patientId}`);
                if (patientRes.ok) {
                  const patient = await patientRes.json();
                  phone = patient.phone || '';
                }
              } catch (err) {
                console.log('Could not fetch patient phone for', apt.patientId);
              }
            }
            
            return {
              ...apt,
              phone: phone || 'N/A'
            };
          })
        );
        
        const formattedAppointments = appointmentsWithPhones.map((apt, index) => ({
          ...apt, // Include all original appointment data
          id: apt._id,
          time: apt.appointmentTime,
          patient: apt.patientName || 'Unknown Patient',
          age_class: apt.patientAge || 'N/A',
          phone: apt.phone || 'N/A',
          type: apt.consultType,
          status: apt.status === 'confirmed' ? 'Upcoming' : 
                  apt.status === 'pending' ? 'Pending' : 
                  apt.status === 'completed' ? 'Completed' : 'Cancelled',
          statusColor: apt.status === 'confirmed' ? 'bg-blue-100 text-blue-700' :
                       apt.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                       apt.status === 'completed' ? 'bg-green-100 text-green-700' :
                       'bg-red-100 text-red-700',
          link: 'patient_profile'
        }));
        
        setAppointments(formattedAppointments);
      } catch (e) {
        setError(e.message);
        // Fallback to static data if API fails
        setAppointments([
          {
            time: '09:30',
            patient: 'Ravi (Grade 3)',
            age_class: '8 / Class 3',
            type: 'School Screening',
            status: 'Pending',
            statusColor: 'bg-yellow-100 text-yellow-700',
            link: 'screening_details_ravi'
          },
          {
            time: '10:00',
            patient: 'Mr. Kumar',
            age_class: '45',
            type: 'Teleconsult',
            status: 'Upcoming',
            statusColor: 'bg-blue-100 text-blue-700',
            link: 'teleconsult_stub'
          },
          {
            time: '11:00',
            patient: 'Mrs. Sharma',
            age_class: '38',
            type: 'Follow-up',
            status: 'Upcoming',
            statusColor: 'bg-blue-100 text-blue-700',
            link: 'patient_profile'
          },
          {
            time: '14:00',
            patient: 'Ananya (Grade 5)',
            age_class: '10 / Class 5',
            type: 'School Screening',
            status: 'Upcoming',
            statusColor: 'bg-blue-100 text-blue-700',
            link: 'screening_details_ravi'
          },
          {
            time: '15:00',
            patient: 'Mr. Patel',
            age_class: '52',
            type: 'General Consultation',
            status: 'Upcoming',
            statusColor: 'bg-blue-100 text-blue-700',
            link: 'patient_profile'
          },
          {
            time: '16:00',
            patient: 'Ms. Reddy',
            age_class: '29',
            type: 'Nutrition Counseling',
            status: 'Upcoming',
            statusColor: 'bg-blue-100 text-blue-700',
            link: 'patient_profile'
          }
        ]);
      } finally {
        setLoading(false);
      }
    }
    
    fetchAppointments();
  }, []);

  // Helper function to generate time slots
  function generateTimeSlot(index) {
    const baseHour = 9;
    const hour = baseHour + Math.floor(index / 2);
    const minute = (index % 2) * 30;
    return `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
  }

  // Helper function to calculate age from DOB
  function calculateAge(dob) {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age.toString();
  }

  // Helper function to determine appointment type based on patient data
  function getAppointmentType(patient) {
    if (patient.conditions && patient.conditions.length > 0) {
      return 'Follow-up';
    }
    if (patient.lastVisitDate) {
      return 'Check-up';
    }
    return 'General Consultation';
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Doctor — Today's Appointments"
        subtitle={loading ? 'Loading appointments...' : `${appointments.length} appointments scheduled for today`}
        onBack={() => onNavigate('home')}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-700">Error loading appointments: {error}</p>
          </div>
        )}
        
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-sm border p-4">
            <p className="text-gray-600 text-sm">Total Today</p>
            <p className="text-gray-900 text-2xl mt-1">{appointments.length}</p>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-yellow-600 text-sm">Pending</p>
            <p className="text-yellow-900 text-2xl mt-1">
              {appointments.filter(apt => apt.status === 'Pending').length}
            </p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-blue-600 text-sm">Upcoming</p>
            <p className="text-blue-900 text-2xl mt-1">
              {appointments.filter(apt => apt.status === 'Upcoming').length}
            </p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-600 text-sm">Completed</p>
            <p className="text-green-900 text-2xl mt-1">
              {appointments.filter(apt => apt.status === 'Completed').length}
            </p>
          </div>
        </div>

        {/* Appointments Table */}
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
          {loading ? (
            <div className="p-8 text-center">
              <p className="text-gray-600">Loading appointments...</p>
            </div>
          ) : appointments.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-gray-600">No appointments found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-700">Time</th>
                    <th className="px-6 py-3 text-left text-gray-700">Patient</th>
                    <th className="px-6 py-3 text-left text-gray-700">Phone</th>
                    <th className="px-6 py-3 text-left text-gray-700">Age</th>
                    <th className="px-6 py-3 text-left text-gray-700">Type</th>
                    <th className="px-6 py-3 text-left text-gray-700">Status</th>
                    <th className="px-6 py-3 text-left text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {appointments.map((apt, index) => (
                    <tr key={apt.id || index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-900">{apt.time}</td>
                      <td className="px-6 py-4 text-gray-900">{apt.patient}</td>
                      <td className="px-6 py-4 text-gray-600">
                        {apt.phone && apt.phone !== 'N/A' ? (
                          <a 
                            href={`https://wa.me/${apt.phone.replace(/[^0-9]/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-green-600 hover:text-green-800 flex items-center"
                            title="Call on WhatsApp"
                          >
                            <Phone className="w-4 h-4 mr-1" />
                            {apt.phone}
                          </a>
                        ) : (
                          <span className="text-gray-400">N/A</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-gray-600">{apt.age_class}</td>
                      <td className="px-6 py-4 text-gray-700">{apt.type}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs ${apt.statusColor}`}>
                          {apt.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          {apt.type === 'Teleconsult' ? (
                            <button
                              onClick={() => onNavigate('teleconsult_stub')}
                              className="text-blue-600 hover:text-blue-800 flex items-center text-sm"
                            >
                              <Video className="w-4 h-4 mr-1" />
                              Start
                            </button>
                          ) : (
                            <>
                              <button
                                onClick={() => onNavigate(apt.link || 'patient_profile', {
                                  patient: {
                                    name: apt.patientName,
                                    age: apt.patientAge,
                                    email: apt.patientEmail,
                                    _id: apt.patientId
                                  },
                                  appointment: apt,
                                  patientName: apt.patientName,
                                  patientAge: apt.patientAge,
                                  patientEmail: apt.patientEmail,
                                  patientId: apt.patientId
                                })}
                                className="text-blue-600 hover:text-blue-800 flex items-center text-sm"
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                View
                              </button>
                              {apt.phone && apt.phone !== 'N/A' ? (
                                <a
                                  href={`https://wa.me/${apt.phone.replace(/[^0-9]/g, '')}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-green-600 hover:text-green-800 flex items-center text-sm"
                                  title="Call on WhatsApp"
                                >
                                  <Phone className="w-4 h-4 mr-1" />
                                  WhatsApp
                                </a>
                              ) : (
                                <button
                                  onClick={() => onNavigate('teleconsult_stub', {
                                    patient: {
                                      name: apt.patientName,
                                      age: apt.patientAge,
                                      email: apt.patientEmail,
                                      _id: apt.patientId
                                    },
                                    appointment: apt,
                                    patientName: apt.patientName,
                                    patientAge: apt.patientAge,
                                    patientEmail: apt.patientEmail,
                                    patientId: apt.patientId,
                                    doctorId: apt.doctorId,
                                    returnTo: 'doctor_appointments'
                                  })}
                                  className="text-green-600 hover:text-green-800 flex items-center text-sm"
                                  title="Video Call (No phone number)"
                                >
                                  <Video className="w-4 h-4 mr-1" />
                                  Video Call
                                </button>
                              )}
                            </>
                          )}
                          <button
                            onClick={() => onNavigate('add_prescription_modal', { 
                              appointment: apt,
                              patientId: apt.patientId,
                              patientName: apt.patientName,
                              patientAge: apt.patientAge,
                              patientEmail: apt.patientEmail,
                              diagnosis: apt.reason || apt.consultType
                            })}
                            className="text-purple-600 hover:text-purple-800 flex items-center text-sm"
                          >
                            <Pill className="w-4 h-4 mr-1" />
                            Rx
                          </button>
                          <button className="text-green-600 hover:text-green-800 flex items-center text-sm">
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Complete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
