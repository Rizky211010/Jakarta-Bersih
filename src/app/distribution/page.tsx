import React from 'react';
import { 
  TruckIcon, 
  MapPinIcon, 
  ClockIcon, 
  PackageIcon,
  RouteIcon,
  UsersIcon,
  AlertCircleIcon,
  CheckCircleIcon,
  XCircleIcon,
  BarChart3Icon,
  TrendingUpIcon,
  CalendarIcon
} from 'lucide-react';

export default function DistributionPage() {
  const routes = [
    {
      id: 'RT-001',
      name: 'Jakarta Pusat - Zona A',
      driver: 'Ahmad Subagyo',
      vehicle: 'TRK-JKT-001',
      status: 'Aktif',
      progress: 75,
      stops: 12,
      completed: 9,
      nextStop: 'Jl. Kebon Sirih No. 45',
      estimatedTime: '14:30',
      wasteCollected: '2.8 ton'
    },
    {
      id: 'RT-002',
      name: 'Jakarta Selatan - Zona B',
      driver: 'Budi Hartono',
      vehicle: 'TRK-JKT-002',
      status: 'Selesai',
      progress: 100,
      stops: 15,
      completed: 15,
      nextStop: 'Kembali ke depot',
      estimatedTime: '15:00',
      wasteCollected: '3.2 ton'
    },
    {
      id: 'RT-003',
      name: 'Jakarta Timur - Zona C',
      driver: 'Sari Wulandari',
      vehicle: 'TRK-JKT-003',
      status: 'Tertunda',
      progress: 45,
      stops: 18,
      completed: 8,
      nextStop: 'Jl. Matraman Raya',
      estimatedTime: '16:15',
      wasteCollected: '1.9 ton'
    },
    {
      id: 'RT-004',
      name: 'Jakarta Barat - Zona D',
      driver: 'Deni Kurniawan',
      vehicle: 'TRK-JKT-004',
      status: 'Aktif',
      progress: 30,
      stops: 14,
      completed: 4,
      nextStop: 'Jl. Taman Sari',
      estimatedTime: '17:00',
      wasteCollected: '1.1 ton'
    },
  ];

  const vehicles = [
    {
      id: 'TRK-JKT-001',
      type: 'Compactor Truck',
      capacity: '8 ton',
      status: 'Operasional',
      fuel: 85,
      maintenance: 'Baik',
      location: 'Jl. Kebon Sirih'
    },
    {
      id: 'TRK-JKT-002',
      type: 'Compactor Truck',
      capacity: '8 ton',
      status: 'Istirahat',
      fuel: 92,
      maintenance: 'Baik',
      location: 'Depot Utama'
    },
    {
      id: 'TRK-JKT-003',
      type: 'Side Loader',
      capacity: '12 ton',
      status: 'Perbaikan',
      fuel: 45,
      maintenance: 'Perlu Service',
      location: 'Workshop'
    },
    {
      id: 'TRK-JKT-004',
      type: 'Compactor Truck',
      capacity: '8 ton',
      status: 'Operasional',
      fuel: 67,
      maintenance: 'Baik',
      location: 'Jl. Taman Sari'
    },
  ];

  const dailyStats = [
    {
      title: 'Total Rute Aktif',
      value: '24',
      change: '+2',
      icon: <RouteIcon className="h-6 w-6" />,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Sampah Terkumpul',
      value: '45.6 Ton',
      change: '+8.2%',
      icon: <PackageIcon className="h-6 w-6" />,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Kendaraan Aktif',
      value: '18/22',
      change: '82%',
      icon: <TruckIcon className="h-6 w-6" />,
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      title: 'Efisiensi Rute',
      value: '94.2%',
      change: '+1.8%',
      icon: <TrendingUpIcon className="h-6 w-6" />,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50'
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Aktif':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Selesai':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Tertunda':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Istirahat':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'Operasional':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Perbaikan':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Aktif':
      case 'Operasional':
        return <CheckCircleIcon className="h-4 w-4" />;
      case 'Selesai':
        return <CheckCircleIcon className="h-4 w-4" />;
      case 'Tertunda':
      case 'Perbaikan':
        return <XCircleIcon className="h-4 w-4" />;
      case 'Istirahat':
        return <ClockIcon className="h-4 w-4" />;
      default:
        return <AlertCircleIcon className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mb-8">
          <div className="p-8 bg-gradient-to-r from-orange-50 to-red-50">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  Distribusi & Logistik
                </h1>
                <p className="text-lg text-gray-600 mb-6">
                  Pantau dan kelola operasi pengumpulan sampah real-time di seluruh wilayah DKI Jakarta
                </p>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <CalendarIcon className="h-4 w-4 mr-1" />
                    <span>{new Date().toLocaleDateString('id-ID', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</span>
                  </div>
                  <div className="flex items-center">
                    <ClockIcon className="h-4 w-4 mr-1" />
                    <span>Update terakhir: {new Date().toLocaleTimeString('id-ID')}</span>
                  </div>
                </div>
              </div>
              <div className="flex space-x-3">
                <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <BarChart3Icon className="h-4 w-4 inline mr-2" />
                  Laporan
                </button>
                <button className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-300 hover:shadow-lg">
                  <RouteIcon className="h-4 w-4 inline mr-2" />
                  Buat Rute Baru
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dailyStats.map((stat, index) => (
            <div key={index} className={`${stat.bgColor} rounded-xl p-6 border border-gray-100 shadow-lg`}>
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color} text-white`}>
                  {stat.icon}
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  stat.change.startsWith('+') ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {stat.change}
                </span>
              </div>
              <h3 className="text-sm font-medium text-gray-600 mb-1">
                {stat.title}
              </h3>
              <p className="text-2xl font-bold text-gray-900">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
          {/* Active Routes */}
          <div className="xl:col-span-2 bg-white rounded-xl shadow-lg border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-1">
                    Rute Aktif Hari Ini
                  </h2>
                  <p className="text-sm text-gray-600">
                    Monitor progress dan status pengumpulan sampah
                  </p>
                </div>
                <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>Semua Status</option>
                  <option>Aktif</option>
                  <option>Selesai</option>
                  <option>Tertunda</option>
                </select>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-6">
                {routes.map((route, index) => (
                  <div key={route.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all duration-200">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {route.name}
                          </h3>
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(route.status)}`}>
                            {getStatusIcon(route.status)}
                            <span className="ml-1">{route.status}</span>
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                          <div className="flex items-center">
                            <UsersIcon className="h-4 w-4 mr-2" />
                            <span>Driver: {route.driver}</span>
                          </div>
                          <div className="flex items-center">
                            <TruckIcon className="h-4 w-4 mr-2" />
                            <span>Kendaraan: {route.vehicle}</span>
                          </div>
                          <div className="flex items-center">
                            <MapPinIcon className="h-4 w-4 mr-2" />
                            <span>Lokasi: {route.nextStop}</span>
                          </div>
                          <div className="flex items-center">
                            <ClockIcon className="h-4 w-4 mr-2" />
                            <span>ETA: {route.estimatedTime}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-lg font-bold text-gray-900 mb-1">
                          {route.wasteCollected}
                        </div>
                        <div className="text-xs text-gray-500">
                          Sampah terkumpul
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Progress Rute</span>
                        <span className="font-medium">{route.completed}/{route.stops} stops ({route.progress}%)</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            route.status === 'Aktif' ? 'bg-gradient-to-r from-green-400 to-green-600' :
                            route.status === 'Selesai' ? 'bg-gradient-to-r from-blue-400 to-blue-600' :
                            'bg-gradient-to-r from-red-400 to-red-600'
                          }`}
                          style={{ width: `${route.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Vehicle Status */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-1">
                Status Kendaraan
              </h2>
              <p className="text-sm text-gray-600">
                Kondisi armada pengumpul sampah
              </p>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {vehicles.map((vehicle, index) => (
                  <div key={vehicle.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900 text-sm">
                          {vehicle.id}
                        </h3>
                        <p className="text-xs text-gray-600">
                          {vehicle.type} • {vehicle.capacity}
                        </p>
                      </div>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusBadge(vehicle.status)}`}>
                        {getStatusIcon(vehicle.status)}
                        <span className="ml-1">{vehicle.status}</span>
                      </span>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-600">Bahan Bakar</span>
                        <span className="font-medium">{vehicle.fuel}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div 
                          className={`h-1.5 rounded-full ${
                            vehicle.fuel > 70 ? 'bg-green-500' :
                            vehicle.fuel > 30 ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${vehicle.fuel}%` }}
                        ></div>
                      </div>
                      
                      <div className="flex justify-between text-xs pt-2">
                        <span className="text-gray-600">Lokasi:</span>
                        <span className="font-medium text-gray-900">{vehicle.location}</span>
                      </div>
                      
                      <div className="flex justify-between text-xs">
                        <span className="text-gray-600">Maintenance:</span>
                        <span className={`font-medium ${
                          vehicle.maintenance === 'Baik' ? 'text-green-600' :
                          vehicle.maintenance === 'Perlu Service' ? 'text-yellow-600' :
                          'text-red-600'
                        }`}>
                          {vehicle.maintenance}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Peta Real-time Operasi
            </h2>
            <p className="text-sm text-gray-600">
              Lokasi kendaraan dan rute pengumpulan sampah di Jakarta
            </p>
          </div>
          <div className="p-6">
            <div className="bg-gradient-to-br from-blue-100 via-green-100 to-yellow-100 rounded-xl h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🗺️</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Peta Interaktif Jakarta
                </h3>
                <p className="text-gray-600">
                  Tracking real-time semua kendaraan dan rute aktif
                </p>
                <div className="flex justify-center space-x-4 mt-4">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-sm text-gray-600">Kendaraan Aktif</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                    <span className="text-sm text-gray-600">TPS Location</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                    <span className="text-sm text-gray-600">Alert Area</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}