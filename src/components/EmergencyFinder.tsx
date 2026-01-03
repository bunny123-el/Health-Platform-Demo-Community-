import { useState } from 'react';
import { PageHeader } from './PageHeader';
import { PageId } from '../App';
import { MapPin, Phone, Navigation, Hospital } from 'lucide-react';

interface EmergencyFinderProps {
  onNavigate: (page: PageId) => void;
}

export function EmergencyFinder({ onNavigate }: EmergencyFinderProps) {
  const [useGPS, setUseGPS] = useState(false);
  const [condition, setCondition] = useState('');
  const [radius, setRadius] = useState('10');

  const hospitals = [
    {
      name: 'City General Hospital',
      distance_km: 3.2,
      facilities: ['Emergency Dept', 'ICU', 'Pediatrics'],
      phone: '+91-XXXXXXXXXX',
      address: '123 Main Street, City Center'
    },
    {
      name: "Children's Care Center",
      distance_km: 5.8,
      facilities: ['Pediatrics', 'Ophthalmology', 'Emergency'],
      phone: '+91-XXXXXXXXXX',
      address: '456 Park Avenue, Medical District'
    },
    {
      name: 'Emergency Medical Center',
      distance_km: 7.1,
      facilities: ['24/7 Emergency', 'Trauma Center', 'ICU'],
      phone: '+91-XXXXXXXXXX',
      address: '789 Hospital Road, North City'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Emergency / Nearest Hospital Finder"
        subtitle="Find hospitals and emergency services nearby"
        onBack={() => onNavigate('patient_dashboard')}
      />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Emergency Warning */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-800">
            <strong>Emergency (India):</strong> Call 108 for ambulance or 102 for medical assistance
          </p>
        </div>

        {/* Search Form */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <h3 className="text-gray-900 mb-4">Search Criteria</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="flex items-center text-gray-700 mb-2">
                <input
                  type="checkbox"
                  checked={useGPS}
                  onChange={(e) => setUseGPS(e.target.checked)}
                  className="mr-2"
                />
                Use My Location (Demo)
              </label>
            </div>
            
            <div>
              <label className="block text-gray-700 mb-2">Condition</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                <option value="">Select condition</option>
                <option value="chest_pain">Chest Pain</option>
                <option value="bleeding">Severe Bleeding</option>
                <option value="breathing">Breathing Difficulty</option>
                <option value="child_emergency">Child Emergency</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Search Radius (km)</label>
              <input
                type="number"
                value={radius}
                onChange={(e) => setRadius(e.target.value)}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                min="1"
                max="50"
              />
            </div>
          </div>
        </div>

        {/* Hospital Results */}
        <div className="space-y-4">
          {hospitals.map((hospital, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Hospital className="w-5 h-5 text-red-600" />
                    <h3 className="text-gray-900">{hospital.name}</h3>
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-sm">
                      {hospital.distance_km} km away
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3 flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {hospital.address}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {hospital.facilities.map((facility, i) => (
                      <span key={i} className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
                        {facility}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Hospital
                </button>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center">
                  <Navigation className="w-4 h-4 mr-2" />
                  Navigate
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
