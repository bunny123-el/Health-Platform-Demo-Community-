import { PageHeader } from './PageHeader';
import { PageId } from '../App';
import { Bot, Activity, Building2, FileText, Pill } from 'lucide-react';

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
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Bots Hub — Health AI Assistants"
        subtitle="4 simulated AI bots for various health tasks (demo only)"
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
