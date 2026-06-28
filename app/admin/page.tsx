'use client';

import { useEffect, useState } from 'react';

interface Parking {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  totalSlots: number;
  availableSlots: number;
  price: number;
}

export default function AdminPage() {
  const [parkings, setParkings] = useState<Parking[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingParking, setEditingParking] = useState<Parking | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    latitude: '',
    longitude: '',
    totalSlots: '',
    availableSlots: '',
    price: '',
  });

  useEffect(() => {
    fetchParkings();
  }, []);

  const fetchParkings = async () => {
    try {
      const response = await fetch('/api/parkings');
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
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const url = editingParking
      ? `/api/parkings/${editingParking.id}`
      : '/api/parkings';
    
    const method = editingParking ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setShowForm(false);
        setEditingParking(null);
        setFormData({
          name: '',
          address: '',
          latitude: '',
          longitude: '',
          totalSlots: '',
          availableSlots: '',
          price: '',
        });
        fetchParkings();
      } else {
        alert('Failed to save parking');
      }
    } catch (error) {
      console.error('Error saving parking:', error);
      alert('Failed to save parking');
    }
  };

  const handleEdit = (parking: Parking) => {
    setEditingParking(parking);
    setFormData({
      name: parking.name,
      address: parking.address,
      latitude: parking.latitude.toString(),
      longitude: parking.longitude.toString(),
      totalSlots: parking.totalSlots.toString(),
      availableSlots: parking.availableSlots.toString(),
      price: parking.price.toString(),
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this parking?')) return;

    try {
      const response = await fetch(`/api/parkings/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchParkings();
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to delete parking');
      }
    } catch (error) {
      console.error('Error deleting parking:', error);
      alert('Failed to delete parking');
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingParking(null);
    setFormData({
      name: '',
      address: '',
      latitude: '',
      longitude: '',
      totalSlots: '',
      availableSlots: '',
      price: '',
    });
  };

  if (loading) {
    return <div className="p-4">Loading...</div>;
  }

  return (
    <main className="min-h-screen p-4 bg-gray-100">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">🅿️ Admin - Parking Management</h1>
          <button
            onClick={() => setShowForm(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            + Add Parking
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">
              {editingParking ? 'Edit Parking' : 'Add New Parking'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-2 border rounded"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Address</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full p-2 border rounded"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Latitude</label>
                  <input
                    type="number"
                    step="any"
                    value={formData.latitude}
                    onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Longitude</label>
                  <input
                    type="number"
                    step="any"
                    value={formData.longitude}
                    onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Total Slots</label>
                  <input
                    type="number"
                    value={formData.totalSlots}
                    onChange={(e) => setFormData({ ...formData, totalSlots: e.target.value })}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Available Slots</label>
                  <input
                    type="number"
                    value={formData.availableSlots}
                    onChange={(e) => setFormData({ ...formData, availableSlots: e.target.value })}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Price ($/hour)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                  {editingParking ? 'Update' : 'Create'}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium">Name</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Address</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Lat, Lng</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Slots</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Price</th>
                <th className="px-4 py-3 text-left text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {Array.isArray(parkings) && parkings.map((parking) => (
                <tr key={parking.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{parking.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{parking.address}</td>
                  <td className="px-4 py-3 text-sm">
                    {parking.latitude.toFixed(4)}, {parking.longitude.toFixed(4)}
                  </td>
                  <td className="px-4 py-3 text-sm">
                    {parking.availableSlots}/{parking.totalSlots}
                  </td>
                  <td className="px-4 py-3 text-sm">${parking.price}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(parking)}
                        className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(parking.id)}
                        className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {parkings.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              No parking spots found. Click &apos;Add Parking&apos; to create one.
            </div>
          )}
        </div>

        <div className="mt-6">
          <a href="/" className="text-blue-600 hover:underline">
            ← Back to Home
          </a>
        </div>
      </div>
    </main>
  );
}
