import React from 'react';
import StatCard from './StatCard';
import { TruckIcon, BarChart3Icon, MapPinIcon, UsersIcon } from 'lucide-react';

const StatsOverview = () => {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent mb-4">
          Statistik Real-time
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Pemantauan komprehensif pengelolaan sampah Jakarta Bersih
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Sampah Hari Ini" 
          value="428 ton" 
          icon={<BarChart3Icon className="h-6 w-6" />} 
          change="+5.2% dari kemarin" 
          trend="up" 
          color="blue" 
        />
        <StatCard 
          title="TPS Aktif" 
          value="87" 
          icon={<MapPinIcon className="h-6 w-6" />} 
          change="3 TPS dalam perawatan" 
          trend="neutral" 
          color="green" 
        />
        <StatCard 
          title="Armada Terpantau" 
          value="124" 
          icon={<TruckIcon className="h-6 w-6" />} 
          change="-2 dari kemarin" 
          trend="down" 
          color="yellow" 
        />
        <StatCard 
          title="Laporan Masyarakat" 
          value="38" 
          icon={<UsersIcon className="h-6 w-6" />} 
          change="+12 hari ini" 
          trend="up" 
          color="red" 
        />
      </div>
    </div>
  );
};

export default StatsOverview;