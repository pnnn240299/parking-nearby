'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const Map = dynamic(() => import('@/components/Map'), { 
  ssr: false,
  loading: () => <div className="h-96 bg-gray-200 flex items-center justify-center">Loading map...</div>
});

export default function Home() {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [radius, setRadius] = useState<number>(1000);
  const [parkings, setParkings] = useState<any[]>([]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          // Default to HCMC center if geolocation fails
          setUserLocation({ lat: 10.776, lng: 106.700 });
        }
      );
    } else {
      setUserLocation({ lat: 10.776, lng: 106.700 });
    }
  }, []);

  const handleSearch = async () => {
    if (!userLocation) return;

    try {
      const response = await fetch(
        `/api/parkings/nearby?lat=${userLocation.lat}&lng=${userLocation.lng}&radius=${radius}`
      );
      const data = await response.json();
      
      if (Array.isArray(data)) {
        setParkings(data);
      } else {
        console.error('Expected array but got:', data);
        setParkings([]);
      }
    } catch (error) {
      console.error('Error fetching parkings:', error);
      setParkings([]);
    }
  };

  return (
    <main className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Parking Nearby</h1>
          <a
            href="/admin"
            className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-900"
          >
            Admin
          </a>
        </div>

        <div className="mb-6 p-4 bg-white rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Current Location</h2>
          {userLocation ? (
            <p className="text-gray-600">
              Lat: {userLocation.lat.toFixed(4)}, Lng: {userLocation.lng.toFixed(4)}
            </p>
          ) : (
            <p className="text-gray-600">Getting location...</p>
          )}
        </div>

        <div className="mb-6 p-4 bg-white rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Radius</h2>
          <div className="flex gap-4 flex-wrap">
            {[
              { value: 500, label: '500m' },
              { value: 1000, label: '1km' },
              { value: 3000, label: '3km' },
              { value: 5000, label: '5km' },
            ].map((option) => (
              <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="radius"
                  value={option.value}
                  checked={radius === option.value}
                  onChange={(e) => setRadius(Number(e.target.value))}
                  className="w-4 h-4"
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
          <button
            onClick={handleSearch}
            disabled={!userLocation}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            Search
          </button>
        </div>

        <div className="mb-6 p-4 bg-white rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Map</h2>
          {userLocation ? (
            <Map userLocation={userLocation} parkings={parkings} />
          ) : (
            <div className="h-96 bg-gray-200 flex items-center justify-center">
              Getting location...
            </div>
          )}
        </div>

        <div className="p-4 bg-white rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Nearby Parking</h2>
          {parkings.length === 0 ? (
            <p className="text-gray-600">No parking spots found. Click Search to find nearby parking.</p>
          ) : (
            <div className="space-y-4">
              {parkings.map((parking) => (
                <div key={parking.id} className="p-4 border rounded-lg">
                  <h3 className="font-semibold text-lg">{parking.name}</h3>
                  <p className="text-gray-600">{parking.address}</p>
                  <div className="mt-2 flex gap-4 text-sm">
                    <span className="text-blue-600">
                      {Math.round(parking.distance)}m away
                    </span>
                    <span className="text-green-600">
                      {parking.availableSlots} slots available
                    </span>
                    <span className="text-purple-600">
                      ${parking.price}/hour
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
