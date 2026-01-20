import { useState, useEffect } from 'react';
import { PageHeader } from './PageHeader';
import { PageId } from '../App';
import { Video, Eye, CheckCircle, FileText } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000';

interface DoctorAppointmentsProps {
  onNavigate: (page: PageId) => void;
}

interface Appointment {
  _id: string;
  patientName: string;
  patientAge: string;
  patientEmail?: string;
  patientId?: string;
  doctorId?: string;
  consultType: string;
  appointmentTime: string;
  status: string;
  reason: string;
}

export function DoctorAppointments({ onNavigate }: DoctorAppointmentsProps) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [filterStatus, setFilterStatus] = useState<string>('all'); // 'all', 'pending', 'confirmed', 'completed'

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/api/appointments`);
      if (response.ok) {
        const data = await response.json();
        setAppointments(data.items || []);
        console.log('📋 Fetched appointments:', data.items?.length || 0);
      } else {
        console.error('Failed to fetch appointments');
      }
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [refreshTrigger]);

  // Refresh appointments when component mounts or when window gets focus (user returns from modal)
  useEffect(() => {
    // Check if appointment was updated (from prescription modal)
    const appointmentUpdated = sessionStorage.getItem('appointment_updated');
    if (appointmentUpdated === 'true') {
      sessionStorage.removeItem('appointment_updated');
      setRefreshTrigger(prev => prev + 1);
    } else {
      setRefreshTrigger(prev => prev + 1);
    }
    
    const handleFocus = () => {
      setRefreshTrigger(prev => prev + 1);
    };
    
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'confirmed':
        return 'bg-blue-100 text-blue-700';
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const handleCompleteAppointment = async (appointmentId: string) => {
    try {
      const response = await fetch(`${API_BASE}/api/appointments/${appointmentId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: 'completed' }),
      });

      if (response.ok) {
        console.log('✅ Appointment marked as completed');
        // Refresh the appointments list
        setRefreshTrigger(prev => prev + 1);
      } else {
        console.error('Failed to update appointment status');
      }
    } catch (error) {
      console.error('Error updating appointment:', error);
    }
  };

  // Filter appointments based on selected status
  const filteredAppointments = filterStatus === 'all' 
    ? appointments 
    : appointments.filter(apt => apt.status === filterStatus);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <PageHeader
          title="Doctor — Today's Appointments"
          subtitle="Loading appointments..."
          onBack={() => onNavigate('home')}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Doctor — Today's Appointments"
        subtitle={`${appointments.length} appointments scheduled for today`}
        onBack={() => onNavigate('home')}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div 
            className={`bg-white rounded-lg shadow-sm border p-4 cursor-pointer transition-all ${filterStatus === 'all' ? 'ring-2 ring-blue-500' : ''}`}
            onClick={() => setFilterStatus('all')}
          >
            <p className="text-gray-600 text-sm">Total Today</p>
            <p className="text-gray-900 text-2xl mt-1">{appointments.length}</p>
          </div>
          <div 
            className={`bg-yellow-50 border border-yellow-200 rounded-lg p-4 cursor-pointer transition-all ${filterStatus === 'pending' ? 'ring-2 ring-yellow-500' : ''}`}
            onClick={() => setFilterStatus('pending')}
          >
            <p className="text-yellow-600 text-sm">Pending</p>
            <p className="text-yellow-900 text-2xl mt-1">{appointments.filter(apt => apt.status === 'pending').length}</p>
          </div>
          <div 
            className={`bg-blue-50 border border-blue-200 rounded-lg p-4 cursor-pointer transition-all ${filterStatus === 'confirmed' ? 'ring-2 ring-blue-500' : ''}`}
            onClick={() => setFilterStatus('confirmed')}
          >
            <p className="text-blue-600 text-sm">Confirmed</p>
            <p className="text-blue-900 text-2xl mt-1">{appointments.filter(apt => apt.status === 'confirmed').length}</p>
          </div>
          <div 
            className={`bg-green-50 border border-green-200 rounded-lg p-4 cursor-pointer transition-all ${filterStatus === 'completed' ? 'ring-2 ring-green-500' : ''}`}
            onClick={() => setFilterStatus('completed')}
          >
            <p className="text-green-600 text-sm">Completed</p>
            <p className="text-green-900 text-2xl mt-1">{appointments.filter(apt => apt.status === 'completed').length}</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow-sm border mb-4 p-2">
          <div className="flex gap-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'all' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({appointments.length})
            </button>
            <button
              onClick={() => setFilterStatus('pending')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'pending' 
                  ? 'bg-yellow-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Pending ({appointments.filter(apt => apt.status === 'pending').length})
            </button>
            <button
              onClick={() => setFilterStatus('confirmed')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'confirmed' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Confirmed ({appointments.filter(apt => apt.status === 'confirmed').length})
            </button>
            <button
              onClick={() => setFilterStatus('completed')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'completed' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Completed ({appointments.filter(apt => apt.status === 'completed').length})
            </button>
          </div>
        </div>

        {/* Appointments Table */}
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-700">Time</th>
                  <th className="px-6 py-3 text-left text-gray-700">Patient</th>
                  <th className="px-6 py-3 text-left text-gray-700">Age</th>
                  <th className="px-6 py-3 text-left text-gray-700">Type</th>
                  <th className="px-6 py-3 text-left text-gray-700">Status</th>
                  <th className="px-6 py-3 text-left text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredAppointments.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                      No {filterStatus === 'all' ? '' : filterStatus} appointments found
                    </td>
                  </tr>
                ) : (
                  filteredAppointments.map((apt) => (
                  <tr key={apt._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-900">{apt.appointmentTime}</td>
                    <td className="px-6 py-4 text-gray-900">{apt.patientName}</td>
                    <td className="px-6 py-4 text-gray-600">{apt.patientAge}</td>
                    <td className="px-6 py-4 text-gray-700">{apt.consultType}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(apt.status)}`}>
                        {getStatusText(apt.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        {apt.consultType === 'Teleconsult' ? (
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
                            className="text-blue-600 hover:text-blue-800 flex items-center text-sm"
                          >
                            <Video className="w-4 h-4 mr-1" />
                            Start
                          </button>
                        ) : (
                          <>
                            <button
                              onClick={() => onNavigate('patient_profile', {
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
                              title="Call Doctor"
                            >
                              <Video className="w-4 h-4 mr-1" />
                              Call
                            </button>
                          </>
                        )}
                        {apt.status !== 'completed' && (
                          <button
                            onClick={() => onNavigate('add_prescription_modal', { appointment: apt })}
                            className="text-purple-600 hover:text-purple-800 flex items-center text-sm"
                          >
                            <FileText className="w-4 h-4 mr-1" />
                            Add Rx
                          </button>
                        )}
                        {apt.status !== 'completed' && (
                          <button 
                            onClick={() => handleCompleteAppointment(apt._id)}
                            className="text-green-600 hover:text-green-800 flex items-center text-sm"
                          >
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Complete
                          </button>
                        )}
                        {apt.status === 'completed' && (
                          <span className="text-green-600 flex items-center text-sm">
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Completed
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
