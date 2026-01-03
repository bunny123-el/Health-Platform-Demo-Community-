import { PageHeader } from './PageHeader';
import { PageId } from '../App';
import { Bot, Activity, Calculator, Building2, FileText, Heart, Calendar, Pill, AlertCircle, GraduationCap, FlaskConical, Syringe, Bell, MessageSquare, Brain } from 'lucide-react';

interface BotsHubProps {
  onNavigate: (page: PageId) => void;
}

export function BotsHub({ onNavigate }: BotsHubProps) {
  const bots = [
    {
      id: 'symptom_checker',
      title: 'Symptom Checker Bot',
      desc: 'Guided questions to suggest next steps',
      icon: Activity,
      color: 'bg-blue-500',
      lightColor: 'bg-blue-50',
      textColor: 'text-blue-600',
      link: 'bot_symptom_demo' as PageId
    },
    {
      id: 'bmi_nutrition',
      title: 'BMI & Nutrition Bot',
      desc: 'Calculate BMI & show sample meal plans',
      icon: Calculator,
      color: 'bg-green-500',
      lightColor: 'bg-green-50',
      textColor: 'text-green-600',
      link: 'bot_bmi_demo' as PageId
    },
    {
      id: 'referral_finder',
      title: 'Referral Finder Bot',
      desc: 'Suggest nearest hospitals (simulated)',
      icon: Building2,
      color: 'bg-orange-500',
      lightColor: 'bg-orange-50',
      textColor: 'text-orange-600',
      link: 'referral_bot_modal' as PageId
    },
    {
      id: 'screening_assistant',
      title: 'Screening Assistant Bot',
      desc: 'Guides staff through screening form',
      icon: FileText,
      color: 'bg-purple-500',
      lightColor: 'bg-purple-50',
      textColor: 'text-purple-600',
      link: 'bot_screening_demo' as PageId
    },
    {
      id: 'med_info',
      title: 'Medication Info Bot',
      desc: 'Explains common medications',
      icon: Pill,
      color: 'bg-pink-500',
      lightColor: 'bg-pink-50',
      textColor: 'text-pink-600',
      link: 'bots_hub' as PageId
    },
    {
      id: 'emergency_triage',
      title: 'Emergency Triage Bot',
      desc: 'Identifies red flags and urgency',
      icon: AlertCircle,
      color: 'bg-red-500',
      lightColor: 'bg-red-50',
      textColor: 'text-red-600',
      link: 'bots_hub' as PageId
    },
    {
      id: 'appointment_booking',
      title: 'Appointment Booking Bot',
      desc: 'Conversational appointment scheduling',
      icon: Calendar,
      color: 'bg-indigo-500',
      lightColor: 'bg-indigo-50',
      textColor: 'text-indigo-600',
      link: 'book_appointment' as PageId
    },
    {
      id: 'parent_faq',
      title: 'Parent FAQ Bot',
      desc: 'Answers common parent questions',
      icon: MessageSquare,
      color: 'bg-cyan-500',
      lightColor: 'bg-cyan-50',
      textColor: 'text-cyan-600',
      link: 'bots_hub' as PageId
    },
    {
      id: 'provider_helper',
      title: 'Provider Assistant Bot',
      desc: 'Generates clinical summaries',
      icon: Heart,
      color: 'bg-rose-500',
      lightColor: 'bg-rose-50',
      textColor: 'text-rose-600',
      link: 'bots_hub' as PageId
    },
    {
      id: 'health_education',
      title: 'Health Education Bot',
      desc: 'Interactive health quizzes',
      icon: GraduationCap,
      color: 'bg-yellow-500',
      lightColor: 'bg-yellow-50',
      textColor: 'text-yellow-600',
      link: 'bots_hub' as PageId
    },
    {
      id: 'lab_interpreter',
      title: 'Lab Results Interpreter',
      desc: 'Explains lab values (demo)',
      icon: FlaskConical,
      color: 'bg-teal-500',
      lightColor: 'bg-teal-50',
      textColor: 'text-teal-600',
      link: 'bots_hub' as PageId
    },
    {
      id: 'immunization_reminder',
      title: 'Immunization Reminder Bot',
      desc: 'Tracks vaccination schedules',
      icon: Syringe,
      color: 'bg-lime-500',
      lightColor: 'bg-lime-50',
      textColor: 'text-lime-600',
      link: 'bots_hub' as PageId
    },
    {
      id: 'med_reminder',
      title: 'Medication Reminder',
      desc: 'UI-only reminder system',
      icon: Bell,
      color: 'bg-amber-500',
      lightColor: 'bg-amber-50',
      textColor: 'text-amber-600',
      link: 'bots_hub' as PageId
    },
    {
      id: 'feedback',
      title: 'Feedback & Survey Bot',
      desc: 'Collects patient feedback',
      icon: MessageSquare,
      color: 'bg-violet-500',
      lightColor: 'bg-violet-50',
      textColor: 'text-violet-600',
      link: 'bots_hub' as PageId
    },
    {
      id: 'mental_support',
      title: 'Mental Health Support Bot',
      desc: 'Basic emotional support (demo)',
      icon: Brain,
      color: 'bg-fuchsia-500',
      lightColor: 'bg-fuchsia-50',
      textColor: 'text-fuchsia-600',
      link: 'bots_hub' as PageId
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Bots Hub — Health AI Assistants"
        subtitle="15 simulated AI bots for various health tasks (demo only)"
        onBack={() => onNavigate('home')}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Disclaimer */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <p className="text-yellow-800">
            <strong>Safety Disclaimer:</strong> All bots are front-end simulated demos for educational purposes only. 
            They are not a substitute for professional medical advice, diagnosis, or treatment.
          </p>
        </div>

        {/* Bots Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bots.map((bot) => (
            <button
              key={bot.id}
              onClick={() => onNavigate(bot.link)}
              className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-all p-6 text-left group"
            >
              <div className={`${bot.lightColor} p-3 rounded-lg inline-block mb-4`}>
                <bot.icon className={`w-6 h-6 ${bot.textColor}`} />
              </div>
              <h3 className="text-gray-900 mb-2">{bot.title}</h3>
              <p className="text-gray-600 text-sm">{bot.desc}</p>
              <div className="mt-4 flex items-center text-sm group-hover:translate-x-1 transition-transform">
                <span className={bot.textColor}>Open Bot</span>
                <Bot className={`w-4 h-4 ml-2 ${bot.textColor}`} />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
