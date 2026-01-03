import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons
const userIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const hospitalIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

// Component to fit map bounds
function FitBounds({ hospitals, userLocation }) {
  const map = useMap();

  useEffect(() => {
    if (hospitals.length > 0 && userLocation) {
      const bounds = L.latLngBounds(
        hospitals.map(h => [h.coordinates.lat, h.coordinates.lng])
      );
      bounds.extend([userLocation.lat, userLocation.lng]);
      map.fitBounds(bounds, { padding: [20, 20] });
    } else if (userLocation) {
      map.setView([userLocation.lat, userLocation.lng], 13);
    }
  }, [hospitals, userLocation, map]);

  return null;
}

export function OpenStreetMap({ hospitals, userLocation, routeCoordinates = null }) {
  const defaultCenter = [12.9716, 77.5946]; // Bangalore coordinates as default
  const defaultZoom = 13;

  const center = userLocation ? [userLocation.lat, userLocation.lng] : defaultCenter;
  const zoom = userLocation ? 13 : 10;

  return (
    <div className="h-full w-full relative" style={{ position: 'relative' }}>
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%', position: 'relative', zIndex: 1 }}
        className="rounded-lg"
        key={`${center[0]}-${center[1]}-${zoom}`} // Force re-render when center/zoom changes
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {userLocation && (
          <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
            <Popup>
              <div className="text-center">
                <strong>Your Location</strong><br />
                {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
              </div>
            </Popup>
          </Marker>
        )}

        {hospitals.map((hospital) => (
          <Marker
            key={hospital.id}
            position={[hospital.coordinates.lat, hospital.coordinates.lng]}
            icon={hospitalIcon}
          >
            <Popup>
              <div className="text-center">
                <strong>{hospital.name}</strong><br />
                <span className="text-blue-600">{hospital.specialty}</span><br />
                <span className="text-sm text-gray-600">{hospital.distance}</span><br />
                <span className="text-sm">{hospital.address}</span><br />
                {hospital.phone !== 'N/A' && (
                  <span className="text-sm">📞 {hospital.phone}</span>
                )}
              </div>
            </Popup>
          </Marker>
        ))}

        {routeCoordinates && routeCoordinates.length > 0 && (
          <Polyline
            positions={routeCoordinates}
            color="blue"
            weight={5}
            opacity={0.7}
          />
        )}

        <FitBounds hospitals={hospitals} userLocation={userLocation} />
      </MapContainer>
    </div>
  );
}