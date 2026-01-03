import { PageId } from '../App';
import { X, MapPin, Building2 } from 'lucide-react';

interface ReferralBotModalProps {
  onNavigate: (page: PageId) => void;
}

export function ReferralBotModal({ onNavigate }: ReferralBotModalProps) {
  const suggestions = [
    {
      hospital: 'City Eye Clinic',
      distance_km: 4.2,
      notes: 'Pediatric Ophthalmology, evening OP available',
      specialties: ['Ophthalmology', 'Pediatrics']
    },
    {
      hospital: "Children's Hospital",
      distance_km: 6.8,
      notes: 'Pediatrics + Eye services',
      specialties: ['Ophthalmology', 'Pediatrics', 'General Medicine']
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-white">
          <div>
            <h2 className="text-gray-900">Referral Recommendation Bot</h2>
            <p className="text-gray-600 text-sm mt-1">AI-powered hospital suggestions</p>
          </div>
          <button
            onClick={() => onNavigate('screening_details_ravi')}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-blue-800 text-sm">
              Based on the screening findings (vision impairment), here are recommended referral options:
            </p>
          </div>

          <div className="space-y-4">
            {suggestions.map((suggestion, index) => (
              <div key={index} className="border rounded-lg p-5 hover:border-blue-500 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-lg mr-3">
                      <Building2 className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-gray-900">{suggestion.hospital}</h3>
                      <p className="text-gray-600 text-sm flex items-center mt-1">
                        <MapPin className="w-4 h-4 mr-1" />
                        {suggestion.distance_km} km away
                      </p>
                    </div>
                  </div>
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                    Available
                  </span>
                </div>

                <p className="text-gray-700 text-sm mb-3">{suggestion.notes}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {suggestion.specialties.map((specialty, i) => (
                    <span key={i} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                      {specialty}
                    </span>
                  ))}
                </div>

                <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Select & Create Referral
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t bg-gray-50">
          <button
            onClick={() => onNavigate('screening_details_ravi')}
            className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
