import React from 'react';
import { TruckIcon, MapPinIcon, ClockIcon, UserIcon } from 'lucide-react';

export default function TrackingPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mb-8">
          <div className="p-8 bg-gradient-to-r from-blue-50 to-indigo-50">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Tracking Armada Sampah
            </h1>
            <p className="text-lg text-gray-600">
              Pantau pergerakan armada pengangkut sampah secara real-time di seluruh Jakarta
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-full">
                <TruckIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Armada</p>
                <p className="text-2xl font-bold text-gray-900">124</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-full">
                <TruckIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Sedang Beroperasi</p>
                <p className="text-2xl font-bold text-gray-900">98</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-full">
                <ClockIcon className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Dalam Maintenance</p>
                <p className="text-2xl font-bold text-gray-900">15</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center">
              <div className="p-3 bg-red-100 rounded-full">
                <TruckIcon className="h-6 w-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Tidak Aktif</p>
                <p className="text-2xl font-bold text-gray-900">11</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-900">
                  Peta Tracking Real-time
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Lokasi armada sampah saat ini
                </p>
              </div>
              <div className="h-96 bg-gradient-to-br from-blue-100 to-green-100 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPinIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">Peta tracking akan dimuat di sini</p>
                    <p className="text-sm text-gray-400">Integrasi dengan Google Maps/Leaflet</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Vehicle List */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-1">
                Daftar Armada Aktif
              </h2>
              <p className="text-sm text-gray-600">
                Status armada saat ini
              </p>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {[
                { id: 'TRK-001', driver: 'Budi Santoso', status: 'Bergerak', location: 'Jl. Sudirman', time: '5 menit lalu' },
                { id: 'TRK-002', driver: 'Agus Wijaya', status: 'Mengumpulkan', location: 'Menteng', time: '8 menit lalu' },
                { id: 'TRK-003', driver: 'Dedi Kurnia', status: 'Menuju TPS', location: 'Kebayoran', time: '12 menit lalu' },
                { id: 'TRK-004', driver: 'Rini Suryani', status: 'Istirahat', location: 'Senayan', time: '15 menit lalu' },
                { id: 'TRK-005', driver: 'Tono Ahmad', status: 'Bergerak', location: 'Tanah Abang', time: '18 menit lalu' },
              ].map((vehicle, index) => (
                <div key={vehicle.id} className="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{vehicle.id}</h3>
                      <div className="flex items-center text-sm text-gray-600 mt-1">
                        <UserIcon className="h-4 w-4 mr-1" />
                        {vehicle.driver}
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      vehicle.status === 'Bergerak' ? 'bg-green-100 text-green-800' :
                      vehicle.status === 'Mengumpulkan' ? 'bg-blue-100 text-blue-800' :
                      vehicle.status === 'Menuju TPS' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {vehicle.status}
                    </span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500 mb-1">
                    <MapPinIcon className="h-4 w-4 mr-1" />
                    {vehicle.location}
                  </div>
                  <div className="flex items-center text-xs text-gray-400">
                    <ClockIcon className="h-3 w-3 mr-1" />
                    Update terakhir: {vehicle.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}