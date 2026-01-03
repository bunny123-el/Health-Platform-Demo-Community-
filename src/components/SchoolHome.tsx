import { PageHeader } from './PageHeader';
import { PageId } from '../App';
import { Users, Calendar, ClipboardList, FileText, AlertTriangle, TrendingUp, Activity, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface SchoolHomeProps {
  onNavigate: (page: PageId) => void;
}

export function SchoolHome({ onNavigate }: SchoolHomeProps) {
  const cards = [
    {
      title: 'School Roster',
      desc: 'View and manage students',
      icon: Users,
      link: 'school_roster' as PageId,
      color: 'bg-blue-500',
      lightColor: 'bg-blue-50',
      textColor: 'text-blue-600',
      hoverColor: 'hover:bg-blue-600',
      stat: '247 Students'
    },
    {
      title: 'Schedule Screening',
      desc: 'Create a screening camp',
      icon: Calendar,
      link: 'screening_schedule' as PageId,
      color: 'bg-green-500',
      lightColor: 'bg-green-50',
      textColor: 'text-green-600',
      hoverColor: 'hover:bg-green-600',
      stat: '3 Upcoming'
    },
    {
      title: 'Screening Forms',
      desc: 'Start new screening',
      icon: ClipboardList,
      link: 'screening_form' as PageId,
      color: 'bg-purple-500',
      lightColor: 'bg-purple-50',
      textColor: 'text-purple-600',
      hoverColor: 'hover:bg-purple-600',
      stat: '12 Active'
    },
    {
      title: 'Reports',
      desc: 'School screening reports & analytics',
      icon: FileText,
      link: 'school_reports' as PageId,
      color: 'bg-orange-500',
      lightColor: 'bg-orange-50',
      textColor: 'text-orange-600',
      hoverColor: 'hover:bg-orange-600',
      stat: 'Monthly'
    }
  ];

  const stats = [
    { label: 'Total Screenings', value: '1,247', icon: Activity, color: 'text-blue-600' },
    { label: 'Health Risk Alerts', value: '23', icon: AlertTriangle, color: 'text-red-600' },
    { label: 'Vaccination Rate', value: '94%', icon: Shield, color: 'text-green-600' },
    { label: 'Growth Tracking', value: '+12%', icon: TrendingUp, color: 'text-purple-600' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <PageHeader
        title="School Section Home"
        subtitle="Student health management and screening workflows"
        onBack={() => onNavigate('home')}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Alert */}
        <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200 mb-8 shadow-lg">
          <CardContent className="p-6">
            <div className="flex items-start">
              <div className="p-2 bg-yellow-100 rounded-lg mr-4">
                <AlertTriangle className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                  Health Alerts & Updates
                </h3>
                <p className="text-yellow-700 mb-3">
                  <strong>5 pending screenings</strong> — 2 high-risk students require attention
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                    Priority: High
                  </Badge>
                  <Badge variant="secondary" className="bg-red-100 text-red-800">
                    Risk Level: Elevated
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg bg-gray-50`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card) => (
            <Card 
              key={card.title} 
              className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
              onClick={() => onNavigate(card.link)}
            >
              <CardContent className="p-6">
                <div className="flex flex-col h-full">
                  <div className={`${card.lightColor} p-4 rounded-xl inline-block mb-4 self-start group-hover:scale-110 transition-transform duration-300`}>
                    <card.icon className={`w-8 h-8 ${card.textColor}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className={`${card.lightColor} ${card.textColor} border-0`}>
                      {card.stat}
                    </Badge>
                    <div className="text-gray-400 group-hover:text-gray-600 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <Card className="mt-8 bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-900">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-left group">
                <div className="flex items-center">
                  <Users className="w-5 h-5 text-blue-600 mr-3" />
                  <div>
                    <div className="font-medium text-blue-900">Add New Student</div>
                    <div className="text-sm text-blue-700">Register student to roster</div>
                  </div>
                </div>
              </button>
              <button className="p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-left group">
                <Calendar className="w-5 h-5 text-green-600 mr-3" />
                <div>
                  <div className="font-medium text-green-900">Schedule Screening</div>
                  <div className="text-sm text-green-700">Plan health camp</div>
                </div>
              </button>
              <button className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors text-left group">
                <FileText className="w-5 h-5 text-purple-600 mr-3" />
                <div>
                  <div className="font-medium text-purple-900">Generate Report</div>
                  <div className="text-sm text-purple-700">Health analytics</div>
                </div>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
