import React from 'react';
import Link from 'next/link';
import { ArrowRightIcon, MapIcon, TrendingUpIcon, UsersIcon, ShieldCheckIcon } from 'lucide-react';

const HeroSection = () => {
  return (
    <div 
      className="relative min-h-screen bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{
        backgroundImage: 'url(/begraund.png)',
        backgroundBlendMode: 'overlay'
      }}
    >
      {/* Dark overlay for better text visibility */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70"></div>
      
      {/* Additional gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/30 via-blue-900/30 to-indigo-900/40"></div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* City skyline silhouette */}
      <div className="absolute bottom-0 left-0 right-0 h-32 md:h-48 bg-black/30">
        <svg className="w-full h-full" viewBox="0 0 1200 200" preserveAspectRatio="none">
          <path d="M0,200 L0,160 L20,160 L20,140 L40,140 L40,150 L60,150 L60,130 L80,130 L80,160 L100,160 L100,140 L120,140 L120,150 L140,150 L140,130 L160,130 L160,150 L180,150 L180,120 L200,120 L200,140 L220,140 L220,110 L240,110 L240,140 L260,140 L260,120 L280,120 L280,130 L300,130 L300,100 L320,100 L320,120 L340,120 L340,90 L360,90 L360,110 L380,110 L380,80 L400,80 L400,100 L420,100 L420,70 L440,70 L440,100 L460,100 L460,70 L480,70 L480,90 L500,90 L500,50 L520,50 L520,80 L540,80 L540,60 L560,60 L560,90 L580,90 L580,50 L600,50 L600,70 L620,70 L620,40 L640,40 L640,60 L660,60 L660,30 L680,30 L680,60 L700,60 L700,20 L720,20 L720,50 L740,50 L740,30 L760,30 L760,50 L780,50 L780,10 L800,10 L800,40 L820,40 L820,20 L840,20 L840,50 L860,50 L860,30 L880,30 L880,60 L900,60 L900,30 L920,30 L920,50 L940,50 L940,20 L960,20 L960,50 L980,50 L980,70 L1000,70 L1000,40 L1020,40 L1020,70 L1040,70 L1040,50 L1060,50 L1060,80 L1080,80 L1080,50 L1100,50 L1100,70 L1120,70 L1120,40 L1140,40 L1140,70 L1160,70 L1160,90 L1180,90 L1180,60 L1200,60 L1200,200 Z" fill="currentColor" className="text-black/40" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10">
        <div className="lg:flex lg:justify-between lg:items-center lg:gap-12">
          {/* Left content */}
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-emerald-300 text-sm font-medium mb-6 border border-white/20">
              <ShieldCheckIcon className="w-4 h-4 mr-2" />
              Sistem Terintegrasi & Terpercaya
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              <span className="block">Jakarta</span>
              <span className="block bg-gradient-to-r from-emerald-400 via-green-400 to-blue-400 bg-clip-text text-transparent">
                Bersih
              </span>
            </h1>
            
            <h2 className="text-xl md:text-2xl font-semibold text-emerald-300 mt-4 mb-6">
              Sistem Manajemen Sampah Terintegrasi
            </h2>
            
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed mb-8">
              Platform digital pemantauan dan pengelolaan sampah terintegrasi
              untuk menciptakan Jakarta yang lebih bersih, sehat, dan
              berkelanjutan. Bersama kita wujudkan ibu kota yang ramah lingkungan.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">9</div>
                <div className="text-sm text-gray-300">Provinsi</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">2.5K+</div>
                <div className="text-sm text-gray-300">Laporan</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white">85%</div>
                <div className="text-sm text-gray-300">Efisiensi</div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/distribution" 
                className="group px-8 py-4 bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-600 hover:to-blue-700 text-white font-semibold rounded-xl flex items-center justify-center transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/25 hover:scale-105"
              >
                <MapIcon className="h-5 w-5 mr-2 group-hover:rotate-12 transition-transform" />
                Lihat Peta Distribusi
              </Link>
              <Link 
                href="/community" 
                className="group px-8 py-4 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold rounded-xl flex items-center justify-center transition-all duration-300 border border-white/20 hover:border-white/40"
              >
                Laporkan Sampah
                <ArrowRightIcon className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right content */}
          <div className="lg:w-5/12">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-2xl">
              <div className="relative aspect-video bg-gradient-to-br from-emerald-900/50 to-blue-900/50 rounded-xl mb-6 overflow-hidden">
                {/* Mock dashboard preview */}
                <div className="absolute inset-4">
                  <div className="grid grid-cols-2 gap-3 h-full">
                    <div className="bg-white/20 rounded-lg p-3 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <TrendingUpIcon className="w-6 h-6 text-emerald-400" />
                        <span className="text-xs text-white bg-emerald-500/30 px-2 py-1 rounded">+12%</span>
                      </div>
                      <div>
                        <div className="text-white text-xs opacity-80">Total Sampah</div>
                        <div className="text-white text-lg font-bold">2,340 ton</div>
                      </div>
                    </div>
                    <div className="bg-white/20 rounded-lg p-3 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <UsersIcon className="w-6 h-6 text-blue-400" />
                        <span className="text-xs text-white bg-blue-500/30 px-2 py-1 rounded">Live</span>
                      </div>
                      <div>
                        <div className="text-white text-xs opacity-80">Laporan Aktif</div>
                        <div className="text-white text-lg font-bold">1,247</div>
                      </div>
                    </div>
                    <div className="col-span-2 bg-white/20 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white text-xs opacity-80">Efisiensi Regional</span>
                        <span className="text-emerald-400 text-xs">85%</span>
                      </div>
                      <div className="bg-white/20 rounded-full h-2">
                        <div className="bg-gradient-to-r from-emerald-400 to-blue-400 h-2 rounded-full w-4/5"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Dashboard Real-time
                </h3>
                <p className="text-sm text-gray-300">
                  Pemantauan komprehensif dengan data terkini dan analisis mendalam
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;