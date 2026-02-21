'use client';

import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { 
  FileTextIcon, 
  DownloadIcon, 
  CalendarIcon, 
  TrendingUpIcon,
  PieChartIcon,
  BarChartIcon,
  ActivityIcon
} from 'lucide-react';

export default function ReportsPage() {
  const monthlyData = [
    { name: 'Jan', collected: 24000, recycled: 18000, disposed: 6000 },
    { name: 'Feb', collected: 26000, recycled: 19500, disposed: 6500 },
    { name: 'Mar', collected: 25000, recycled: 19000, disposed: 6000 },
    { name: 'Apr', collected: 28000, recycled: 21000, disposed: 7000 },
    { name: 'Mei', collected: 30000, recycled: 22500, disposed: 7500 },
    { name: 'Jun', collected: 32000, recycled: 24000, disposed: 8000 },
  ];

  const wasteTypeData = [
    { name: 'Organik', value: 45, color: '#10B981' },
    { name: 'Plastik', value: 25, color: '#3B82F6' },
    { name: 'Kertas', value: 20, color: '#F59E0B' },
    { name: 'Logam', value: 6, color: '#EF4444' },
    { name: 'Kaca', value: 4, color: '#8B5CF6' },
  ];

  const areaData = [
    { area: 'Jakarta Pusat', volume: 45000, efficiency: 92 },
    { area: 'Jakarta Selatan', volume: 52000, efficiency: 89 },
    { area: 'Jakarta Timur', volume: 48000, efficiency: 87 },
    { area: 'Jakarta Barat', volume: 41000, efficiency: 91 },
    { area: 'Jakarta Utara', volume: 38000, efficiency: 94 },
  ];

  const reportTypes = [
    {
      title: 'Laporan Harian',
      description: 'Data pengumpulan sampah harian per wilayah',
      icon: <ActivityIcon className="h-6 w-6" />,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Laporan Mingguan',
      description: 'Analisis tren pengumpulan dan daur ulang mingguan',
      icon: <BarChartIcon className="h-6 w-6" />,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Laporan Bulanan',
      description: 'Ringkasan komprehensif kinerja bulanan',
      icon: <PieChartIcon className="h-6 w-6" />,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Laporan Tahunan',
      description: 'Evaluasi kinerja dan proyeksi tahun depan',
      icon: <TrendingUpIcon className="h-6 w-6" />,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mb-8">
          <div className="p-8 bg-gradient-to-r from-indigo-50 to-blue-50">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  Laporan & Analitik
                </h1>
                <p className="text-lg text-gray-600">
                  Pantau kinerja pengelolaan sampah dengan data real-time dan analisis mendalam
                </p>
              </div>
              <div className="flex space-x-3">
                <button className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <CalendarIcon className="h-4 w-4 mr-2" />
                  Pilih Periode
                </button>
                <button className="flex items-center px-4 py-2 bg-gradient-to-r from-indigo-500 to-blue-500 text-white rounded-lg hover:from-indigo-600 hover:to-blue-600 transition-all duration-300 hover:shadow-lg">
                  <DownloadIcon className="h-4 w-4 mr-2" />
                  Unduh Laporan
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total Sampah Terkumpul</p>
                <p className="text-2xl font-bold text-gray-900">224 Ton</p>
                <p className="text-xs text-green-600 mt-1">+12.5% dari bulan lalu</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <FileTextIcon className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Tingkat Daur Ulang</p>
                <p className="text-2xl font-bold text-gray-900">75%</p>
                <p className="text-xs text-green-600 mt-1">+3.2% dari target</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <TrendingUpIcon className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Efisiensi Pengumpulan</p>
                <p className="text-2xl font-bold text-gray-900">91%</p>
                <p className="text-xs text-yellow-600 mt-1">-1.8% dari bulan lalu</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <ActivityIcon className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Wilayah Terlayani</p>
                <p className="text-2xl font-bold text-gray-900">267</p>
                <p className="text-xs text-green-600 mt-1">+5 wilayah baru</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <BarChartIcon className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Monthly Trend Chart */}
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Tren Pengumpulan Bulanan
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
                  <YAxis stroke="#6b7280" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#ffffff', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Bar dataKey="collected" fill="#3B82F6" name="Terkumpul" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="recycled" fill="#10B981" name="Didaur Ulang" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="disposed" fill="#F59E0B" name="Dibuang" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Waste Type Distribution */}
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Distribusi Jenis Sampah
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={wasteTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {wasteTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#ffffff', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {wasteTypeData.map((item, index) => (
                <div key={index} className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2" 
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-sm text-gray-600">{item.name}: {item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Area Performance Table */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 mb-8">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">
              Kinerja per Wilayah
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Wilayah
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Volume (Ton)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Efisiensi
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {areaData.map((area, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {area.area}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {area.volume.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                          <div 
                            className="bg-green-500 h-2 rounded-full" 
                            style={{ width: `${area.efficiency}%` }}
                          ></div>
                        </div>
                        {area.efficiency}%
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        area.efficiency >= 90 ? 'bg-green-100 text-green-800' :
                        area.efficiency >= 85 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {area.efficiency >= 90 ? 'Excellent' :
                         area.efficiency >= 85 ? 'Good' : 'Needs Improvement'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Report Types */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Unduh Laporan
            </h3>
            <p className="text-sm text-gray-600">
              Pilih jenis laporan yang ingin Anda unduh
            </p>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {reportTypes.map((report, index) => (
                <div key={index} className={`${report.bgColor} rounded-lg p-6 border border-gray-200 hover:shadow-md transition-all duration-200 cursor-pointer group`}>
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${report.color} text-white mb-4`}>
                    {report.icon}
                  </div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-2">
                    {report.title}
                  </h4>
                  <p className="text-xs text-gray-600 mb-4">
                    {report.description}
                  </p>
                  <button className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors group-hover:border-gray-400">
                    <DownloadIcon className="h-4 w-4 inline mr-2" />
                    Unduh
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}