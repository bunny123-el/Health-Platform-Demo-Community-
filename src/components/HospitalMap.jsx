import React, { useEffect, useRef } from 'react';

export function HospitalMap({ hospitals, userLocation, selectedDisease }) {
  const mapRef = useRef(null);
  const googleMapRef = useRef(null);

  useEffect(() => {
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

    if (!apiKey) {
      console.warn('Google Maps API key not found. Please add VITE_GOOGLE_MAPS_API_KEY to your .env file');
      return;
    }

    // Load Google Maps script if not already loaded
    if (!window.google && !document.querySelector('script[src*="maps.googleapis.com"]')) {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);

      script.onload = () => {
        initializeMap();
      };
    } else if (window.google) {
      initializeMap();
    }

    function initializeMap() {
      if (!googleMapRef.current && mapRef.current) {
        // Default center (New York City area)
        const defaultCenter = userLocation || { lat: 40.7128, lng: -74.0060 };

        const map = new window.google.maps.Map(mapRef.current, {
          zoom: 12,
          center: defaultCenter,
          styles: [
            {
              featureType: 'poi',
              elementType: 'labels',
              stylers: [{ visibility: 'off' }]
            }
          ]
        });

        googleMapRef.current = map;

        // Add user location marker if available
        if (userLocation) {
          new window.google.maps.Marker({
            position: userLocation,
            map: map,
            title: 'Your Location',
            icon: {
              url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" fill="#3B82F6" stroke="white" stroke-width="2"/>
                  <circle cx="12" cy="12" r="4" fill="white"/>
                </svg>
              `),
              scaledSize: new window.google.maps.Size(24, 24)
            }
          });
        }

        // Add hospital markers
        hospitals.forEach((hospital) => {
          const marker = new window.google.maps.Marker({
            position: hospital.coordinates,
            map: map,
            title: hospital.name,
            icon: {
              url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 2C11.6 2 8 5.6 8 10c0 8 8 18 8 18s8-10 8-18c0-4.4-3.6-8-8-8z" fill="#EF4444"/>
                  <circle cx="16" cy="10" r="4" fill="white"/>
                </svg>
              `),
              scaledSize: new window.google.maps.Size(32, 32)
            }
          });

          // Add info window
          const infoWindow = new window.google.maps.InfoWindow({
            content: `
              <div style="max-width: 200px;">
                <h3 style="margin: 0 0 8px 0; font-weight: bold;">${hospital.name}</h3>
                <p style="margin: 4px 0; color: #666; font-size: 14px;">${hospital.specialty}</p>
                <p style="margin: 4px 0; color: #666; font-size: 14px;">${hospital.address}</p>
                <p style="margin: 4px 0; color: #666; font-size: 14px;">⭐ ${hospital.rating} • ${hospital.distance}</p>
                <p style="margin: 4px 0; color: #666; font-size: 14px;">${hospital.hours}</p>
              </div>
            `
          });

          marker.addListener('click', () => {
            infoWindow.open(map, marker);
          });
        });

        // Fit bounds to show all markers
        if (hospitals.length > 0) {
          const bounds = new window.google.maps.LatLngBounds();
          hospitals.forEach(hospital => {
            bounds.extend(hospital.coordinates);
          });
          if (userLocation) {
            bounds.extend(userLocation);
          }
          map.fitBounds(bounds);
        }
      }
    }
  }, [hospitals, userLocation]);

  return (
    <div className="w-full h-full relative">
      <div ref={mapRef} className="w-full h-full rounded-lg" />

      {/* API Key Notice */}
      {!window.google && (
        <div className="absolute inset-0 bg-gray-100 rounded-lg flex items-center justify-center">
          <div className="text-center p-6">
            <div className="text-4xl mb-4">🗺️</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Google Maps Integration</h3>
            <p className="text-gray-600 mb-4">
              To enable real maps, add your Google Maps API key to the .env file.
            </p>
            <div className="bg-gray-800 text-white p-3 rounded text-sm font-mono">
              VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Get your API key from the Google Cloud Console
            </p>
          </div>
        </div>
      )}

      {/* Loading overlay */}
      {window.google && !googleMapRef.current && (
        <div className="absolute inset-0 bg-white bg-opacity-80 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
            <p className="text-gray-600">Loading map...</p>
          </div>
        </div>
      )}
    </div>
  );
}