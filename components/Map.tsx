'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in Leaflet with Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapProps {
  userLocation: { lat: number; lng: number };
  parkings: any[];
}

export default function Map({ userLocation, parkings }: MapProps) {
  return (
    <MapContainer
      center={[userLocation.lat, userLocation.lng]}
      zoom={14}
      style={{ height: '250px', width: '100%' }}
      className="md:h-[400px]"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      {/* User location marker */}
      <Marker position={[userLocation.lat, userLocation.lng]}>
        <Popup>You are here</Popup>
      </Marker>

      {/* Parking markers */}
      {Array.isArray(parkings) && parkings.map((parking) => (
        <Marker
          key={parking.id}
          position={[parking.latitude, parking.longitude]}
        >
          <Popup>
            <div>
              <h3 className="font-semibold">{parking.name}</h3>
              <p className="text-sm">{parking.address}</p>
              <p className="text-sm text-blue-600">
                {Math.round(parking.distance)}m away
              </p>
              <p className="text-sm text-green-600">
                {parking.availableSlots} slots available
              </p>
              <p className="text-sm text-purple-600">
                ${parking.price}/hour
              </p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
