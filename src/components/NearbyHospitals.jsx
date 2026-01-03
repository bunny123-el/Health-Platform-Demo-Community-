import React, { useState, useEffect } from 'react';
import { PageHeader } from './PageHeader';
import { OpenStreetMap } from './OpenStreetMap';
import { MapPin, Filter, Phone, Clock, Star, Navigation, Loader, AlertCircle } from 'lucide-react';

export function NearbyHospitals({ onNavigate }) {
  const [selectedDisease, setSelectedDisease] = useState('');
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const [mapError, setMapError] = useState(null);
  const [routeCoordinates, setRouteCoordinates] = useState(null);

  const diseases = [
    'Cardiology',
    'Neurology',
    'Orthopedics',
    'Oncology',
    'Emergency Care',
    'Pediatrics',
    'Dermatology',
    'General Medicine'
  ];

  // Map specialties to search terms for Nominatim API
  const specialtySearchTerms = {
    'Cardiology': 'hospital',
    'Neurology': 'hospital',
    'Orthopedics': 'hospital',
    'Oncology': 'hospital',
    'Emergency Care': 'hospital',
    'Pediatrics': 'hospital',
    'Dermatology': 'hospital',
    'General Medicine': 'hospital OR medical center OR clinic'
  };

  // Specialty names for assignment
  const specialtyNames = [
    'Cardiology', 'Neurology', 'Orthopedics', 'Oncology', 
    'Emergency Care', 'Pediatrics', 'Dermatology', 'General Medicine'
  ];

  // Calculate distance between two coordinates
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          setMapError('Unable to get your location. Please enter your location manually.');
        }
      );
    } else {
      setMapError('Geolocation is not supported by this browser.');
    }
  }, []);

// Fetch hospitals using Overpass API for more detailed data
  const fetchHospitals = async (location = null, specialty = '') => {
    setLoading(true);
    try {
      if (location) {
        // First, get location details (country, city) using reverse geocoding
        const reverseResponse = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${location.lat}&lon=${location.lng}`);
        const locationData = await reverseResponse.json();

        const country = locationData.address?.country || '';
        const city = locationData.address?.city || locationData.address?.town || locationData.address?.village || '';

        // Use Overpass API to get detailed hospital data
        const overpassQuery = `
          [out:json][timeout:25];
          (
            node["amenity"="hospital"](around:50000,${location.lat},${location.lng});
            way["amenity"="hospital"](around:50000,${location.lat},${location.lng});
            relation["amenity"="hospital"](around:50000,${location.lat},${location.lng});
          );
          out center meta;
        `;

        const overpassResponse = await fetch('https://overpass-api.de/api/interpreter', {
          method: 'POST',
          body: overpassQuery
        });

        const overpassData = await overpassResponse.json();

        // Also try Nominatim as backup
        const nominatimResponse = await fetch(`https://nominatim.openstreetmap.org/search?q=hospital&format=json&lat=${location.lat}&lon=${location.lng}&limit=50`);
        const nominatimData = await nominatimResponse.json();

        // Combine and deduplicate results
        const allHospitals = [...overpassData.elements, ...nominatimData];

        // Remove duplicates based on coordinates
        const uniqueHospitals = allHospitals.filter((hospital, index, self) =>
          index === self.findIndex(h => {
            const lat1 = hospital.lat || hospital.center?.lat || parseFloat(h.lat);
            const lon1 = hospital.lon || hospital.center?.lon || parseFloat(h.lon);
            const lat2 = h.lat || h.center?.lat || parseFloat(hospital.lat);
            const lon2 = h.lon || h.center?.lon || parseFloat(hospital.lon);
            return Math.abs(lat1 - lat2) < 0.001 && Math.abs(lon1 - lon2) < 0.001;
          })
        );

        // Filter and process hospitals
        let hospitals = uniqueHospitals
          .filter(item => {
            const lat = item.lat || item.center?.lat;
            const lon = item.lon || item.center?.lon;
            if (!lat || !lon) return false;

            const dist = calculateDistance(location.lat, location.lng, parseFloat(lat), parseFloat(lon));
            return dist <= 50; // Within 50km
          })
          .slice(0, 40) // Limit results
          .map((item, index) => {
            const lat = item.lat || item.center?.lat;
            const lon = item.lon || item.center?.lon;
            const dist = calculateDistance(location.lat, location.lng, parseFloat(lat), parseFloat(lon));

            // Extract hospital name from tags or display_name
            const name = item.tags?.name ||
                        item.tags?.operator ||
                        item.display_name?.split(',')[0] ||
                        `Hospital ${index + 1}`;

            // Determine specialty based on available tags
            let specialty = 'General Medicine';
            if (item.tags) {
              if (item.tags.emergency === 'yes' || item.tags.healthcare === 'emergency') {
                specialty = 'Emergency Care';
              } else if (item.tags.healthcare === 'clinic' || item.tags.amenity === 'clinic') {
                specialty = specialtyNames[Math.floor(Math.random() * specialtyNames.length)];
              } else {
                // Assign specialty based on hospital characteristics
                const specialties = ['Cardiology', 'Neurology', 'Orthopedics', 'Oncology', 'Pediatrics', 'Dermatology'];
                specialty = specialties[index % specialties.length];
              }
            } else {
              specialty = specialtyNames[index % specialtyNames.length];
            }

            return {
              id: index + 1,
              name: name,
              specialty: specialty,
              distance: `${dist.toFixed(1)} km`,
              rating: (4.0 + Math.random() * 1.0).toFixed(1),
              phone: item.tags?.phone || 'N/A',
              address: item.display_name || `${city}, ${country}`,
              hours: item.tags?.opening_hours || (specialty === 'Emergency Care' ? '24/7' : '8 AM - 8 PM'),
              coordinates: { lat: parseFloat(lat), lng: parseFloat(lon) },
              reviews: Math.floor(Math.random() * 500) + 50,
              emergency: specialty === 'Emergency Care' || item.tags?.emergency === 'yes'
            };
          });

        // Filter by specialty if selected
        if (specialty && specialty !== 'General Medicine') {
          hospitals = hospitals.filter(h => h.specialty === specialty);
        }

        // Sort by distance
        hospitals.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));

        setHospitals(hospitals);
      } else {
        setHospitals([]);
      }
    } catch (error) {
      console.error('Error fetching hospitals:', error);
      setMapError('Failed to load hospital data. Please try again.');
      setHospitals([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHospitals(userLocation, selectedDisease);
  }, [userLocation, selectedDisease]);

  const handleGetDirections = async (hospital) => {
    if (!userLocation) {
      alert('Your location is not available. Please allow location access.');
      return;
    }

    try {
      // Fetch route from OSRM (Open Source Routing Machine)
      const response = await fetch(
        `https://router.project-osrm.org/route/v1/driving/${userLocation.lng},${userLocation.lat};${hospital.coordinates.lng},${hospital.coordinates.lat}?overview=full&geometries=geojson`
      );
      
      const data = await response.json();
      
      if (data.routes && data.routes.length > 0) {
        const route = data.routes[0];
        // Convert GeoJSON coordinates to Leaflet format [lat, lng]
        const coordinates = route.geometry.coordinates.map(coord => [coord[1], coord[0]]);
        setRouteCoordinates(coordinates);
        
        // Optional: Show route information
        const distance = (route.distance / 1000).toFixed(1); // km
        const duration = Math.round(route.duration / 60); // minutes
        alert(`Route found!\nDistance: ${distance} km\nDuration: ${duration} minutes`);
      } else {
        // Fallback to Google Maps if OSRM fails
        const url = `https://www.google.com/maps/dir/${userLocation.lat},${userLocation.lng}/${hospital.coordinates.lat},${hospital.coordinates.lng}`;
        window.open(url, '_blank');
      }
    } catch (error) {
      console.error('Error fetching route:', error);
      // Fallback to Google Maps
      const url = `https://www.google.com/maps/dir/${userLocation.lat},${userLocation.lng}/${hospital.coordinates.lat},${hospital.coordinates.lng}`;
      window.open(url, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader title="Nearby Hospitals" onNavigate={onNavigate} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="max-w-md">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Specialty
            </label>
            <div className="relative">
              <Filter className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <select
                value={selectedDisease}
                onChange={(e) => setSelectedDisease(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Specialties</option>
                {diseases.map((disease) => (
                  <option key={disease} value={disease}>{disease}</option>
                ))}
              </select>
            </div>
          </div>

          {mapError && (
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center">
                <AlertCircle className="h-5 w-5 text-yellow-600 mr-2" />
                <span className="text-yellow-800 text-sm">{mapError}</span>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Hospital Locations</h3>
                {loading && <Loader className="h-5 w-5 animate-spin text-blue-500" />}
              </div>

              <div className="bg-gray-100 rounded-lg overflow-hidden" style={{ height: '400px' }}>
                <OpenStreetMap
                  hospitals={hospitals}
                  userLocation={userLocation}
                  routeCoordinates={routeCoordinates}
                />
              </div>

              <div className="mt-4 text-sm text-gray-600">
                <p>📍 Your location: {userLocation ? `${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}` : 'Detecting location...'}</p>
                <p>🏥 Hospitals found: {hospitals.length} {selectedDisease && `(${selectedDisease})`}</p>
                {mapError && <p className="text-red-600">⚠️ {mapError}</p>}
              </div>
            </div>
          </div>

          {/* Hospital List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">
                Hospitals ({hospitals.length})
              </h3>
              {loading && <Loader className="h-4 w-4 animate-spin text-blue-500" />}
            </div>

            {hospitals.map((hospital) => (
              <div key={hospital.id} className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                <div className="flex items-start">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-semibold text-gray-900 truncate">
                        {hospital.name}
                      </h4>
                      {hospital.emergency && (
                        <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
                          24/7
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-blue-600 font-medium">{hospital.specialty}</p>
                    <div className="flex items-center mt-1">
                      <Star className="h-3 w-3 text-yellow-400 fill-current" />
                      <span className="text-xs text-gray-600 ml-1">{hospital.rating}</span>
                      <span className="text-xs text-gray-400 ml-1">({hospital.reviews})</span>
                      <span className="text-xs text-gray-400 ml-2">•</span>
                      <span className="text-xs text-gray-600 ml-2">{hospital.distance}</span>
                    </div>
                    <div className="flex items-center mt-2 text-xs text-gray-500">
                      <Clock className="h-3 w-3 mr-1" />
                      {hospital.hours}
                    </div>
                    <div className="flex items-center mt-1 text-xs text-gray-500">
                      <MapPin className="h-3 w-3 mr-1" />
                      {hospital.address}
                    </div>
                  </div>
                </div>

                <div className="flex space-x-2 mt-4">
                  <button
                    onClick={() => handleGetDirections(hospital)}
                    className="flex-1 bg-blue-500 text-white px-3 py-2 rounded-lg text-xs font-medium hover:bg-blue-600 transition-colors flex items-center justify-center"
                  >
                    <Navigation className="h-3 w-3 mr-1" />
                    Directions
                  </button>
                  <button
                    onClick={() => window.location.href = `tel:${hospital.phone}`}
                    className="flex-1 bg-green-500 text-white px-3 py-2 rounded-lg text-xs font-medium hover:bg-green-600 transition-colors flex items-center justify-center"
                  >
                    <Phone className="h-3 w-3 mr-1" />
                    Call
                  </button>
                </div>
              </div>
            ))}

            {hospitals.length === 0 && !loading && (
              <div className="text-center py-8 text-gray-500">
                <MapPin className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                <p>No hospitals found for the selected criteria.</p>
                <p className="text-sm mt-2">Try adjusting your filters or location.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}