import React from 'react';
import { 
  MapIcon, 
  TrendingUpIcon, 
  AwardIcon, 
  UsersIcon,
  RecycleIcon,
  TruckIcon,
  FactoryIcon,
  LeafIcon,
  BarChart3Icon,
  GlobeIcon,
  ShieldIcon,
  HeartIcon
} from 'lucide-react';

export default function NationalPage() {
  const provinces = [
    { name: 'DKI Jakarta', waste: 7200, recycling: 78, efficiency: 94, rank: 1 },
    { name: 'Jawa Barat', waste: 12500, recycling: 72, efficiency: 88, rank: 2 },
    { name: 'Jawa Tengah', waste: 9800, recycling: 69, efficiency: 85, rank: 3 },
    { name: 'Jawa Timur', waste: 11200, recycling: 65, efficiency: 82, rank: 4 },
    { name: 'Sumatera Utara', waste: 6500, recycling: 58, efficiency: 78, rank: 5 },
    { name: 'Sulawesi Selatan', waste: 4800, recycling: 54, efficiency: 75, rank: 6 },
  ];

  const nationalStats = [
    {
      title: 'Total Sampah Nasional',
      value: '68.5 Juta Ton',
      change: '+2.3%',
      icon: <TruckIcon className="h-8 w-8" />,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Tingkat Daur Ulang',
      value: '65.2%',
      change: '+5.1%',
      icon: <RecycleIcon className="h-8 w-8" />,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Fasilitas TPS',
      value: '12,845',
      change: '+187',
      icon: <FactoryIcon className="h-8 w-8" />,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Daerah Terlayani',
      value: '485 Kota',
      change: '+23',
      icon: <MapIcon className="h-8 w-8" />,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50'
    },
  ];

  const initiatives = [
    {
      title: 'Program Indonesia Bebas Sampah 2025',
      description: 'Inisiatif nasional untuk mencapai zero waste di semua kota besar Indonesia',
      status: 'Aktif',
      progress: 68,
      participants: '15 Provinsi',
      icon: <GlobeIcon className="h-6 w-6" />,
      color: 'from-blue-500 to-indigo-500'
    },
    {
      title: 'Ekonomi Sirkular Nasional',
      description: 'Transformasi sistem ekonomi menuju model berkelanjutan dan ramah lingkungan',
      status: 'Berlangsung',
      progress: 45,
      participants: '8 Sektor',
      icon: <RecycleIcon className="h-6 w-6" />,
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Digital Waste Management',
      description: 'Implementasi teknologi digital dalam pengelolaan sampah nasional',
      status: 'Pilot',
      progress: 32,
      participants: '25 Kota',
      icon: <BarChart3Icon className="h-6 w-6" />,
      color: 'from-purple-500 to-violet-500'
    },
  ];

  const achievements = [
    {
      title: 'Penghargaan UN-Habitat',
      description: 'Indonesia meraih penghargaan Best Practice dalam pengelolaan sampah perkotaan',
      date: '2024',
      icon: <AwardIcon className="h-8 w-8 text-yellow-500" />
    },
    {
      title: 'Sertifikasi ISO 14001',
      description: 'Standar internasional untuk sistem manajemen lingkungan telah diterapkan',
      date: '2023',
      icon: <ShieldIcon className="h-8 w-8 text-green-500" />
    },
    {
      title: 'Clean City Initiative',
      description: 'Program kerjasama internasional untuk kota-kota bersih dan berkelanjutan',
      date: '2023',
      icon: <HeartIcon className="h-8 w-8 text-red-500" />
    },
  ];

  const getRankBadge = (rank: number) => {
    if (rank === 1) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    if (rank === 2) return 'bg-gray-100 text-gray-800 border-gray-200';
    if (rank === 3) return 'bg-orange-100 text-orange-800 border-orange-200';
    return 'bg-blue-100 text-blue-800 border-blue-200';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mb-8">
          <div className="p-8 bg-gradient-to-r from-red-50 via-white to-red-50">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center mr-6">
                <GlobeIcon className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  Dashboard Nasional
                </h1>
                <p className="text-lg text-gray-600">
                  Pemantauan pengelolaan sampah skala nasional dan pencapaian target pembangunan berkelanjutan
                </p>
              </div>
            </div>
            
            {/* Indonesia Map Placeholder */}
            <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-xl p-8 text-center">
              <div className="text-6xl mb-4">🇮🇩</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Republik Indonesia
              </h3>
              <p className="text-gray-600">
                17,508 Pulau • 34 Provinsi • 514 Kota/Kabupaten
              </p>
            </div>
          </div>
        </div>

        {/* National Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {nationalStats.map((stat, index) => (
            <div key={index} className={`${stat.bgColor} rounded-xl p-6 border border-gray-100 shadow-lg`}>
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color} text-white`}>
                  {stat.icon}
                </div>
                <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                  stat.change.startsWith('+') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Provincial Rankings */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Peringkat Provinsi
              </h2>
              <p className="text-sm text-gray-600">
                Kinerja pengelolaan sampah berdasarkan efisiensi dan tingkat daur ulang
              </p>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {provinces.map((province, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold border ${getRankBadge(province.rank)}`}>
                        {province.rank}
                      </span>
                      <div>
                        <h3 className="font-semibold text-gray-900">{province.name}</h3>
                        <p className="text-sm text-gray-600">{province.waste.toLocaleString()} ton/bulan</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6">
                      <div className="text-center">
                        <p className="text-sm font-medium text-gray-900">{province.recycling}%</p>
                        <p className="text-xs text-gray-500">Daur Ulang</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium text-gray-900">{province.efficiency}%</p>
                        <p className="text-xs text-gray-500">Efisiensi</p>
                      </div>
                      <div className="w-20">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full" 
                            style={{ width: `${province.efficiency}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Pencapaian Nasional
              </h2>
              <p className="text-sm text-gray-600">
                Penghargaan dan sertifikasi internasional
              </p>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      {achievement.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-gray-900 text-sm">
                          {achievement.title}
                        </h3>
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {achievement.date}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* National Initiatives */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Inisiatif Nasional
            </h2>
            <p className="text-sm text-gray-600">
              Program-program strategis pengelolaan sampah di tingkat nasional
            </p>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {initiatives.map((initiative, index) => (
                <div key={index} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all duration-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${initiative.color} text-white`}>
                      {initiative.icon}
                    </div>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      initiative.status === 'Aktif' ? 'bg-green-100 text-green-800' :
                      initiative.status === 'Berlangsung' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {initiative.status}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {initiative.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    {initiative.description}
                  </p>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium">{initiative.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full bg-gradient-to-r ${initiative.color}`}
                        style={{ width: `${initiative.progress}%` }}
                      ></div>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <UsersIcon className="h-4 w-4 mr-1" />
                      {initiative.participants}
                    </div>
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