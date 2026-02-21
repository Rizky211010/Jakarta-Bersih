import React from 'react';
import { 
  PlusCircleIcon, 
  MapPinIcon, 
  ClockIcon, 
  UserIcon,
  CheckCircleIcon,
  AlertCircleIcon,
  TrendingUpIcon
} from 'lucide-react';

export default function CommunityPage() {
  const reports = [
    {
      id: 1,
      title: 'Sampah Menumpuk di Jl. Kebon Sirih',
      location: 'Jl. Kebon Sirih, Jakarta Pusat',
      reporter: 'Budi Santoso',
      status: 'Diproses',
      time: '25 menit yang lalu',
      priority: 'high',
      description: 'Terdapat tumpukan sampah yang cukup banyak di pinggir jalan...'
    },
    {
      id: 2,
      title: 'TPS Penuh di Pasar Minggu',
      location: 'Pasar Minggu, Jakarta Selatan',
      reporter: 'Ani Wijaya',
      status: 'Selesai',
      time: '1 jam yang lalu',
      priority: 'medium',
      description: 'TPS di area pasar sudah penuh dan perlu segera dikosongkan...'
    },
    {
      id: 3,
      title: 'Sampah B3 di Kemang',
      location: 'Kemang, Jakarta Selatan',
      reporter: 'Deni Pratama',
      status: 'Menunggu',
      time: '2 jam yang lalu',
      priority: 'critical',
      description: 'Ditemukan limbah berbahaya yang dibuang sembarangan...'
    },
    {
      id: 4,
      title: 'Pengangkutan Terlambat',
      location: 'Senayan, Jakarta Pusat',
      reporter: 'Sinta Rini',
      status: 'Diproses',
      time: '3 jam yang lalu',
      priority: 'medium',
      description: 'Jadwal pengangkutan sampah terlambat dari waktu biasanya...'
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Selesai':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
            <CheckCircleIcon className="h-3 w-3 mr-1" />
            {status}
          </span>
        );
      case 'Diproses':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
            <ClockIcon className="h-3 w-3 mr-1" />
            {status}
          </span>
        );
      case 'Menunggu':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 border border-yellow-200">
            <AlertCircleIcon className="h-3 w-3 mr-1" />
            {status}
          </span>
        );
      default:
        return null;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical':
        return 'border-l-red-500';
      case 'high':
        return 'border-l-orange-500';
      case 'medium':
        return 'border-l-yellow-500';
      default:
        return 'border-l-green-500';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mb-8">
          <div className="p-8 bg-gradient-to-r from-purple-50 to-pink-50">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Laporan Masyarakat
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              Platform untuk melaporkan masalah sampah dan memantau penanganannya
            </p>
            <button className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-105">
              <PlusCircleIcon className="h-5 w-5 mr-2" />
              Buat Laporan Baru
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-full">
                <TrendingUpIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Laporan</p>
                <p className="text-2xl font-bold text-gray-900">1,247</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-full">
                <ClockIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Sedang Diproses</p>
                <p className="text-2xl font-bold text-gray-900">38</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-full">
                <CheckCircleIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Selesai Bulan Ini</p>
                <p className="text-2xl font-bold text-gray-900">156</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-full">
                <AlertCircleIcon className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Menunggu Respons</p>
                <p className="text-2xl font-bold text-gray-900">12</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reports List */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-1">
                  Laporan Terbaru
                </h2>
                <p className="text-sm text-gray-600">
                  Pantau status penanganan laporan masyarakat
                </p>
              </div>
              <div className="flex space-x-2">
                <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>Semua Status</option>
                  <option>Menunggu</option>
                  <option>Diproses</option>
                  <option>Selesai</option>
                </select>
                <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>Semua Prioritas</option>
                  <option>Critical</option>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {reports.map((report, index) => (
              <div 
                key={report.id} 
                className={`p-6 hover:bg-gray-50 transition-all duration-200 cursor-pointer border-l-4 ${getPriorityColor(report.priority)}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-purple-600 transition-colors">
                      {report.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {report.description}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <MapPinIcon className="h-4 w-4 mr-1" />
                        {report.location}
                      </div>
                      <div className="flex items-center">
                        <UserIcon className="h-4 w-4 mr-1" />
                        {report.reporter}
                      </div>
                      <div className="flex items-center">
                        <ClockIcon className="h-4 w-4 mr-1" />
                        {report.time}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    {getStatusBadge(report.status)}
                    <span className={`text-xs font-medium px-2 py-1 rounded ${
                      report.priority === 'critical' ? 'bg-red-100 text-red-800' :
                      report.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                      report.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {report.priority.toUpperCase()}
                    </span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="text-xs text-gray-400">
                    ID: {report.id.toString().padStart(4, '0')}
                  </div>
                  <button className="text-purple-600 hover:text-purple-800 text-sm font-medium transition-colors">
                    Lihat Detail →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}