import { PageHeader } from './PageHeader';
import { Users, Calendar, ClipboardList, FileText, AlertTriangle, Syringe, AlertOctagon } from 'lucide-react';

export function SchoolHome({ onNavigate }) {
  const cards = [
    {
      title: 'Student Management',
      desc: 'Search, add, view, and manage all students',
      icon: Users,
      link: 'student_list',
      color: 'bg-blue-500',
      lightColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Vaccination Tracking',
      desc: 'Monitor vaccination records and compliance',
      icon: Syringe,
      link: 'vaccination_dashboard',
      color: 'bg-green-500',
      lightColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Incident Reports',
      desc: 'Report and track health incidents',
      icon: AlertOctagon,
      link: 'incident_timeline',
      color: 'bg-red-500',
      lightColor: 'bg-red-50',
      textColor: 'text-red-600'
    },
    {
      title: 'Schedule Screening',
      desc: 'Create a screening camp',
      icon: Calendar,
      link: 'screening_schedule',
      color: 'bg-teal-500',
      lightColor: 'bg-teal-50',
      textColor: 'text-teal-600'
    },
    {
      title: 'Screening Forms',
      desc: 'Start new screening',
      icon: ClipboardList,
      link: 'screening_form',
      color: 'bg-purple-500',
      lightColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    },
    {
      title: 'Reports',
      desc: 'School screening reports & analytics',
      icon: FileText,
      link: 'school_reports',
      color: 'bg-orange-500',
      lightColor: 'bg-orange-50',
      textColor: 'text-orange-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="School Section Home"
        subtitle="Student health management and screening workflows"
        onBack={() => onNavigate('home')}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Alert */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 flex items-start">
          <AlertTriangle className="w-5 h-5 text-yellow-600 mr-3 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-yellow-800">
              <strong>5 pending screenings</strong> — 2 high-risk students require attention
            </p>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card) => (
            <button
              key={card.title}
              onClick={() => onNavigate(card.link)}
              className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-all p-6 text-left group"
            >
              <div className={`${card.lightColor} p-3 rounded-lg inline-block mb-4`}>
                <card.icon className={`w-6 h-6 ${card.textColor}`} />
              </div>
              <h3 className="text-gray-900 mb-2">{card.title}</h3>
              <p className="text-gray-600 text-sm">{card.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
