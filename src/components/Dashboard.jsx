import React from 'react';
import { School, Users, Stethoscope, Bot, ArrowRight, Activity, AlertCircle, TrendingUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export function Dashboard({ onNavigate }) {
  const auth = useAuth();
  const tiles = [
    {
      id: 'school',
      title: 'School Section',
      subtitle: 'Student registration, screenings & school health workflows',
      badge: '5 pending',
      icon: School,
      link: 'school_home',
      color: 'bg-blue-500',
      lightColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      id: 'patient',
      title: 'Patient Section',
      subtitle: 'Patient onboarding, appointments & records',
      badge: '3 appointments',
      icon: Users,
      link: 'patient_dashboard',
      color: 'bg-green-500',
      lightColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      id: 'doctor',
      title: 'Doctor Section',
      subtitle: 'Appointments, teleconsults, student reviews',
      badge: "Today's: 6",
      icon: Stethoscope,
      link: 'doctor_appointments',
      color: 'bg-purple-500',
      lightColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    },
    {
      id: 'bots',
      title: 'Bots Hub',
      subtitle: 'Simulated AI assistants (front-end demo only)',
      badge: '15 bots',
      icon: Bot,
      link: 'bots_hub',
      color: 'bg-orange-500',
      lightColor: 'bg-orange-50',
      textColor: 'text-orange-600'
    }
  ];

  const analytics = [
    { label: 'Appointments Today', value: '6', icon: Activity, color: 'text-blue-600' },
    { label: 'Pending Screenings', value: '5', icon: TrendingUp, color: 'text-green-600' },
    { label: 'High-risk Students', value: '2', icon: AlertCircle, color: 'text-red-600' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div>
            <h1 className="text-gray-900">Health Platform Demo</h1>
            <p className="text-gray-600 mt-1">Comprehensive health management system</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {analytics.map((item, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{item.label}</p>
                  <p className={`text-3xl mt-1 ${item.color}`}>{item.value}</p>
                </div>
                <item.icon className={`w-10 h-10 ${item.color}`} />
              </div>
            </div>
          ))}
        </div>

        {/* Main Section Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tiles.map((tile) => (
            <button
              key={tile.id}
              onClick={() => {
                // Bot hub is public; other sections require auth per-role
                if (tile.id === 'bots') return onNavigate(tile.link);
                const role = tile.id === 'school' ? 'student' : tile.id;
                if (auth.isAuthenticated(role)) {
                  return onNavigate(tile.link);
                }
                return onNavigate('login', { role });
              }}
              className="bg-white rounded-xl shadow-sm border hover:shadow-lg transition-all duration-200 p-6 text-left group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`${tile.lightColor} p-3 rounded-lg`}>
                  <tile.icon className={`w-8 h-8 ${tile.textColor}`} />
                </div>
                {tile.badge && (
                  <span className={`${tile.color} text-white px-3 py-1 rounded-full text-sm`}>
                    {tile.badge}
                  </span>
                )}
              </div>
              
              <h3 className="text-gray-900 mb-2">{tile.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{tile.subtitle}</p>
              
              <div className="flex items-center text-sm group-hover:translate-x-1 transition-transform">
                <span className={tile.textColor}>Open Section</span>
                <ArrowRight className={`w-4 h-4 ml-2 ${tile.textColor}`} />
              </div>
            </button>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-blue-800 text-sm">
            <strong>Note:</strong> This is a front-end demo prototype. All data is simulated and no real backend connections are made.
          </p>
        </div>
      </div>
    </div>
  );
}
