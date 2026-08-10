import { PageHeader } from './PageHeader';
import { Calendar, FileText, AlertCircle, Clock, Video, Heart, MapPin } from 'lucide-react';

export function PatientDashboard({ onNavigate }) {
  const quickActions = [
    {
      label: 'Book Appointment',
      icon: Calendar,
      link: 'book_appointment',
      color: 'bg-blue-500',
      lightColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      label: 'My Prescriptions',
      icon: FileText,
      link: 'prescription_list',
      color: 'bg-green-500',
      lightColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      label: 'Medical History',
      icon: Heart,
      link: 'patient_profile',
      color: 'bg-teal-500',
      lightColor: 'bg-teal-50',
      textColor: 'text-teal-600'
    },
    {
      label: 'Emergency Help',
      icon: AlertCircle,
      link: 'emergency_finder',
      color: 'bg-red-500',
      lightColor: 'bg-red-50',
      textColor: 'text-red-600'
    },
    {
      label: 'Nearby Hospitals',
      icon: MapPin,
      link: 'nearby_hospitals',
      color: 'bg-purple-500',
      lightColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Student Wellness Portal"
        subtitle="Manage your health, screenings & medical requests"
        onBack={() => onNavigate('home')}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Card */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-sm p-6 mb-6 text-white">
          <h2 className="mb-1">Welcome back, Student!</h2>
          <p className="text-blue-100">Here's your health overview</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {quickActions.map((action) => (
            <button
              key={action.label}
              onClick={() => onNavigate(action.link)}
              className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-all p-6 text-left group"
            >
              <div className={`${action.lightColor} p-3 rounded-lg inline-block mb-4`}>
                <action.icon className={`w-6 h-6 ${action.textColor}`} />
              </div>
              <h3 className="text-gray-900">{action.label}</h3>
            </button>
          ))}
        </div>

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <h3 className="text-gray-900 mb-4 flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Upcoming Appointments
          </h3>
          <div className="space-y-3">
            <button
              onClick={() => onNavigate('teleconsult_stub')}
              className="w-full bg-blue-50 border border-blue-200 rounded-lg p-4 hover:bg-blue-100 transition-colors text-left"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-900">Dr. Demo</p>
                  <p className="text-gray-600 text-sm">Teleconsultation</p>
                </div>
                <div className="text-right">
                  <p className="text-blue-600">Today, 10:00 AM</p>
                  <div className="flex items-center text-blue-600 text-sm mt-1">
                    <Video className="w-4 h-4 mr-1" />
                    Join Call
                  </div>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Health Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-gray-900 mb-4 flex items-center">
              <Heart className="w-5 h-5 mr-2 text-red-500" />
              Health Summary
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Chronic Conditions</span>
                <span className="text-gray-900">None</span>
              </div>
              <div className="flex justify-between py-2 border-b">
                <span className="text-gray-600">Last Visit</span>
                <span className="text-gray-900">2025-10-05</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-600">Blood Group</span>
                <span className="text-gray-900">O+</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <div className="bg-green-100 p-2 rounded-full mr-3">
                  <FileText className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-gray-900 text-sm">Prescription received</p>
                  <p className="text-gray-500 text-xs">2 days ago</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-full mr-3">
                  <Calendar className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-gray-900 text-sm">Appointment completed</p>
                  <p className="text-gray-500 text-xs">1 week ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
