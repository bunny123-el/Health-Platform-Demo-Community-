import React, { useEffect, useState } from 'react';
import { PageHeader } from './PageHeader';
import { MapPin, Phone, Navigation, Hospital } from 'lucide-react';

// Demo dataset with locations and condition tags
const BASE_HOSPITALS = [
    {
      name: 'City General Hospital',
    baseDistance: 3.2,
    lat: 37.7749,
    lng: -122.4194,
    conditions: ['chest_pain', 'bleeding', 'breathing'],
      facilities: ['Emergency Dept', 'ICU', 'Pediatrics'],
      phone: '+91-XXXXXXXXXX',
      address: '123 Main Street, City Center'
    },
    {
      name: "Children's Care Center",
    baseDistance: 5.8,
    lat: 37.7849,
    lng: -122.4094,
    conditions: ['child_emergency', 'breathing'],
      facilities: ['Pediatrics', 'Ophthalmology', 'Emergency'],
      phone: '+91-XXXXXXXXXX',
      address: '456 Park Avenue, Medical District'
    },
    {
      name: 'Emergency Medical Center',
    baseDistance: 7.1,
    lat: 37.7949,
    lng: -122.3994,
    conditions: ['bleeding', 'chest_pain', 'breathing', 'child_emergency'],
      facilities: ['24/7 Emergency', 'Trauma Center', 'ICU'],
      phone: '+91-XXXXXXXXXX',
      address: '789 Hospital Road, North City'
    }
  ];

// API Configuration - Developer only (not visible to users)
// API key is stored here and never exposed in the UI
const HOSPITAL_API_CONFIG = {
  apiKey: import.meta.env.VITE_HOSPITAL_API_KEY || '5HZUDF15HEADDUCMWUQYJOQFNMLRJL1GVQHUHHXJ4IECWWJC',
  apiEndpoint: import.meta.env.VITE_HOSPITAL_API_ENDPOINT || '', // Set your hospital API endpoint here
  useCustomAPI: false, // Set to true to use your custom API, or set apiEndpoint to auto-enable
};

const toRad = (value) => (value * Math.PI) / 180;
const distanceKm = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export function EmergencyFinder({ onNavigate }) {
  const [useGPS, setUseGPS] = useState(false);
  const [condition, setCondition] = useState('');
  const [radius, setRadius] = useState('10');
  const [userLocation, setUserLocation] = useState(null);
  const [hospitals, setHospitals] = useState(BASE_HOSPITALS);
  const [manualLat, setManualLat] = useState('');
  const [manualLng, setManualLng] = useState('');
  const [loading, setLoading] = useState(false);
  const [realHospitals, setRealHospitals] = useState([]);
  const [apiEndpoint, setApiEndpoint] = useState(HOSPITAL_API_CONFIG.apiEndpoint);
  const [showApiConfig, setShowApiConfig] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Fetch hospitals from custom API
  const fetchFromCustomAPI = async (lat, lng, searchRadius) => {
    try {
      const currentApiKey = HOSPITAL_API_CONFIG.apiKey; // API key is only in code, not exposed to users
      const currentApiEndpoint = apiEndpoint || HOSPITAL_API_CONFIG.apiEndpoint;
      
      if (!currentApiEndpoint || !currentApiKey) {
        throw new Error('API configuration missing');
      }

      // Build API URL - adjust query params based on your API
      const url = new URL(currentApiEndpoint);
      url.searchParams.append('lat', lat);
      url.searchParams.append('lng', lng);
      url.searchParams.append('radius', searchRadius);
      url.searchParams.append('api_key', currentApiKey); // or 'key', 'apikey', etc.

      const response = await fetch(url.toString(), {
        headers: {
          'Authorization': `Bearer ${currentApiKey}`, // or 'X-API-Key': currentApiKey, adjust as needed
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) throw new Error(`API error: ${response.status}`);

      const data = await response.json();
      
      // Transform API response to our format
      // Adjust this mapping based on your API response structure
      const hospitals = (data.results || data.data || data.hospitals || []).map((item, index) => {
        const hospitalLat = item.latitude || item.lat || item.location?.lat;
        const hospitalLng = item.longitude || item.lng || item.location?.lng;
        const dist = distanceKm(lat, lng, hospitalLat, hospitalLng);

        return {
          _id: item.id || item._id || `api-${index}`,
          name: item.name || item.hospital_name || 'Hospital',
          address: item.address || item.full_address || item.location?.address || 'Address not available',
          lat: hospitalLat,
          lng: hospitalLng,
          distance_km: Number(dist.toFixed(1)),
          facilities: item.facilities || item.specialties || item.services || ['General'],
          phone: item.phone || item.contact || item.phone_number || 'N/A',
          conditions: item.conditions || item.emergency_services 
            ? ['chest_pain', 'bleeding', 'breathing', 'child_emergency']
            : ['general'],
          isReal: true
        };
      });

      return hospitals;
    } catch (error) {
      console.error('Custom API error:', error);
      return null; // Return null to trigger fallback
    }
  };

  // Fetch hospitals from OpenStreetMap (fallback)
  const fetchFromOpenStreetMap = async (lat, lng, searchRadius) => {
    try {
      const radiusMeters = searchRadius * 1000;
      // Simplified query for better performance
      const query = `[out:json][timeout:25];
        (
          node["amenity"~"^(hospital|clinic|doctors)$"](around:${radiusMeters},${lat},${lng});
          way["amenity"~"^(hospital|clinic|doctors)$"](around:${radiusMeters},${lat},${lng});
        );
        out center;
        `;
      
      console.log('OpenStreetMap query:', { lat, lng, radiusMeters });
      
      const response = await fetch(
        `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`,
        {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          },
        }
      );
      
      if (!response.ok) {
        throw new Error(`OpenStreetMap API error: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      
      if (!data.elements || data.elements.length === 0) {
        console.log('No hospitals found in OpenStreetMap for this location');
        return [];
      }
      
      console.log('OpenStreetMap returned', data.elements.length, 'elements');
      
      const hospitals = data.elements
        .filter(element => {
          const hospitalLat = element.lat || element.center?.lat;
          const hospitalLng = element.lon || element.center?.lon;
          return hospitalLat && hospitalLng;
        })
        .map((element, index) => {
          const hospitalLat = element.lat || element.center?.lat;
          const hospitalLng = element.lon || element.center?.lon;
          const dist = distanceKm(lat, lng, hospitalLat, hospitalLng);
          const tags = element.tags || {};
          
          return {
            _id: element.id || `osm-${index}`,
            name: tags.name || tags['name:en'] || tags['name:local'] || 'Hospital',
            address: tags['addr:full'] || 
                     `${tags['addr:street'] || ''} ${tags['addr:city'] || ''} ${tags['addr:postcode'] || ''}`.trim() || 
                     tags.address || 
                     'Address not available',
            lat: hospitalLat,
            lng: hospitalLng,
            distance_km: Number(dist.toFixed(1)),
            facilities: tags.emergency === 'yes' ? ['24/7 Emergency'] : 
                       tags['healthcare:speciality'] ? [tags['healthcare:speciality']] : 
                       ['General'],
            phone: tags.phone || tags['contact:phone'] || tags['contact:mobile'] || 'N/A',
            conditions: tags.emergency === 'yes' 
              ? ['chest_pain', 'bleeding', 'breathing', 'child_emergency']
              : ['general'],
            isReal: true
          };
        });
      
      return hospitals;
    } catch (error) {
      console.error('OpenStreetMap API error:', error);
      console.error('Error details:', error.message);
      return [];
    }
  };

  // Main function to fetch real hospitals
  const fetchRealHospitals = async (lat, lng, searchRadius) => {
    setLoading(true);
    try {
      let hospitals = [];
      let errorMessage = '';

      // Try custom API first if configured
      const currentApiKey = HOSPITAL_API_CONFIG.apiKey; // API key is only in code
      const currentApiEndpoint = apiEndpoint || HOSPITAL_API_CONFIG.apiEndpoint;
      const useCustom = HOSPITAL_API_CONFIG.useCustomAPI || (currentApiKey && currentApiEndpoint);
      
      if (useCustom && currentApiKey && currentApiEndpoint) {
        console.log('Attempting to fetch from custom API:', currentApiEndpoint);
        const customHospitals = await fetchFromCustomAPI(lat, lng, searchRadius);
        if (customHospitals && customHospitals.length > 0) {
          console.log('Custom API returned', customHospitals.length, 'hospitals');
          hospitals = customHospitals;
        } else {
          console.log('Custom API returned no hospitals, falling back to OpenStreetMap');
        }
      } else {
        console.log('Custom API not configured, using OpenStreetMap');
      }

      // Fallback to OpenStreetMap if custom API fails or not configured
      if (!hospitals || hospitals.length === 0) {
        console.log('Fetching from OpenStreetMap...');
        hospitals = await fetchFromOpenStreetMap(lat, lng, searchRadius);
        console.log('OpenStreetMap returned', hospitals?.length || 0, 'hospitals');
      }
      
      if (!hospitals || hospitals.length === 0) {
        console.warn('No hospitals found from any source');
      }
      
      setRealHospitals(hospitals || []);
      if (!hospitals || hospitals.length === 0) {
        setErrorMessage('No hospitals found. Try a different location or increase the search radius.');
      } else {
        setErrorMessage('');
      }
    } catch (error) {
      console.error('Error fetching hospitals:', error);
      setRealHospitals([]);
      setErrorMessage(`Error loading hospitals: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Recompute list when filters or location change
  useEffect(() => {
    const allHospitals = [...BASE_HOSPITALS, ...realHospitals];
    const baseList = allHospitals.map((h) => {
      const dist = userLocation
        ? distanceKm(userLocation.lat, userLocation.lng, h.lat, h.lng)
        : h.baseDistance || h.distance_km || 0;
      return { ...h, distance_km: Number(dist.toFixed(1)) };
    });

    let filtered = condition
      ? baseList.filter((h) => h.conditions?.includes(condition))
      : baseList;

    const maxRadius = Number(radius);
    if (!Number.isNaN(maxRadius) && maxRadius > 0) {
      filtered = filtered.filter((h) => h.distance_km <= maxRadius);
    }

    filtered = [...filtered].sort((a, b) => a.distance_km - b.distance_km);
    setHospitals(filtered);
  }, [condition, radius, userLocation, realHospitals]);

  const handleToggleGPS = (checked) => {
    setUseGPS(checked);
    if (!checked) {
      setUserLocation(null);
      return;
    }
    if (!navigator.geolocation) {
      setUserLocation(null);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        };
        setUserLocation(loc);
        fetchRealHospitals(loc.lat, loc.lng, Number(radius) || 10);
      },
      () => setUserLocation(null),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleManualLocation = () => {
    const lat = parseFloat(manualLat);
    const lng = parseFloat(manualLng);
    setErrorMessage('');
    
    if (isNaN(lat) || isNaN(lng)) {
      setErrorMessage('Please enter valid latitude and longitude values');
      return;
    }
    
    if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
      setErrorMessage('Latitude must be between -90 and 90, Longitude must be between -180 and 180');
      return;
    }
    
    const loc = { lat, lng };
    setUserLocation(loc);
    fetchRealHospitals(lat, lng, Number(radius) || 10);
  };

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
                  onChange={(e) => handleToggleGPS(e.target.checked)}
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
          
          {/* Manual Location Input */}
          <div className="mt-4 pt-4 border-t">
            <h4 className="text-gray-700 mb-3">Or Enter Location Manually</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-700 mb-2 text-sm">Latitude</label>
                <input
                  type="number"
                  value={manualLat}
                  onChange={(e) => setManualLat(e.target.value)}
                  placeholder="e.g., 28.6139"
                  step="any"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 text-sm">Longitude</label>
                <input
                  type="number"
                  value={manualLng}
                  onChange={(e) => setManualLng(e.target.value)}
                  placeholder="e.g., 77.2090"
                  step="any"
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
              <div className="flex items-end">
                <button
                  onClick={handleManualLocation}
                  disabled={loading}
                  className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  {loading ? 'Finding...' : 'Find Real Hospitals'}
                </button>
              </div>
            </div>
            
            {/* API Configuration (Hidden from users - Developer only) */}
            {false && (
              <div className="mt-4 pt-4 border-t">
                <div className="mb-3">
                  <h4 className="text-gray-700 text-sm font-semibold mb-1">Hospital API Configuration (Developer Only)</h4>
                  <p className="text-xs text-gray-500">API key is configured in code. Only endpoint can be set here if needed.</p>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2 text-sm">API Endpoint URL (Optional - defaults to OpenStreetMap)</label>
                  <input
                    type="text"
                    value={apiEndpoint}
                    onChange={(e) => setApiEndpoint(e.target.value)}
                    placeholder="https://api.example.com/hospitals"
                    className="w-full border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-xs text-gray-400 mt-1">Leave empty to use OpenStreetMap (free, no API key needed)</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Error Message */}
        {errorMessage && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-yellow-800 text-sm">{errorMessage}</p>
          </div>
        )}

        {/* Hospital Results */}
        <div className="space-y-4">
          {hospitals.length === 0 && !loading && !errorMessage && (
            <div className="bg-white rounded-lg shadow-sm border p-6 text-center text-gray-600">
              No hospitals found. Enter a location and click "Find Real Hospitals" to search.
            </div>
          )}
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
                <button 
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center"
                  onClick={() => hospital.phone && hospital.phone !== 'N/A' && window.open(`tel:${hospital.phone}`)}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Hospital
                </button>
                <button 
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                  onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${hospital.lat},${hospital.lng}`, '_blank')}
                >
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
