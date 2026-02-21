import React from 'react';
import HeroSection from '@/components/dashboard/HeroSection';

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mt-12">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Dashboard Jakarta Bersih</h2>
            <p className="text-gray-600">
              Sistem monitoring dan pengelolaan sampah terintegrasi untuk Jakarta yang lebih bersih dan berkelanjutan.
            </p>
          </div>
        </div>
        
        {/* Jakarta Clean Initiative Section */}
        <div className="mt-16 bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="p-8 border-b border-gray-100 bg-gradient-to-r from-green-50 to-emerald-50">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Jakarta Bersih Initiative - Gerakan Menuju Nol Sampah
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Jakarta Bersih mengimplementasikan sistem manajemen sampah terpadu
              di seluruh DKI Jakarta sebagai pilot project menuju pengelolaan 
              sampah nasional yang terintegrasi dan berkelanjutan.
            </p>
          </div>
          <div className="p-8">
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 relative overflow-hidden">
              <div className="h-80 relative">
                {/* Indonesia map visualization */}
                <svg viewBox="0 0 800 400" className="w-full h-full">
                  {/* Base map outline */}
                  <path 
                    d="M100,200 C150,150 200,180 250,170 C300,160 350,140 400,150 C450,160 500,180 550,170 C600,160 650,130 700,150" 
                    fill="none" 
                    stroke="#e5e7eb" 
                    strokeWidth="40" 
                    strokeLinecap="round" 
                  />
                  
                  {/* Highlighted provinces with improved styling */}
                  {[
                    { cx: 180, cy: 170, name: 'Sumut' },
                    { cx: 220, cy: 160, name: 'Sumbar' },
                    { cx: 300, cy: 150, name: 'Riau' },
                    { cx: 350, cy: 140, name: 'Jambi' },
                    { cx: 400, cy: 150, name: 'DKI Jakarta' },
                    { cx: 450, cy: 160, name: 'Jabar' },
                    { cx: 500, cy: 170, name: 'Jateng' },
                    { cx: 550, cy: 160, name: 'Jatim' },
                    { cx: 600, cy: 150, name: 'Bali' }
                  ].map((province, index) => (
                    <g key={province.name}>
                      <circle 
                        cx={province.cx} 
                        cy={province.cy} 
                        r="18" 
                        fill="url(#gradient)" 
                        className="drop-shadow-lg"
                      />
                      <circle 
                        cx={province.cx} 
                        cy={province.cy} 
                        r="12" 
                        fill="#10b981" 
                        opacity="0.9"
                      />
                      <text 
                        x={province.cx} 
                        y={province.cy + 35} 
                        textAnchor="middle" 
                        className="text-xs font-semibold fill-gray-700"
                      >
                        {province.name}
                      </text>
                    </g>
                  ))}
                  
                  {/* Special highlight for Jakarta */}
                  <circle cx="400" cy="150" r="25" fill="#3b82f6" opacity="0.2">
                    <animate 
                      attributeName="r" 
                      from="18" 
                      to="35" 
                      dur="2s" 
                      repeatCount="indefinite" 
                    />
                    <animate 
                      attributeName="opacity" 
                      from="0.2" 
                      to="0" 
                      dur="2s" 
                      repeatCount="indefinite" 
                    />
                  </circle>
                  
                  {/* Gradient definition */}
                  <defs>
                    <radialGradient id="gradient" cx="0.5" cy="0.5" r="0.5">
                      <stop offset="0%" stopColor="#34d399" />
                      <stop offset="100%" stopColor="#059669" />
                    </radialGradient>
                  </defs>
                </svg>
              </div>
              
              {/* Province grid */}
              <div className="mt-8 grid grid-cols-3 md:grid-cols-5 gap-4">
                {[
                  'DKI Jakarta', 'Jawa Barat', 'Jawa Tengah', 'Jawa Timur', 'Bali',
                  'Sumatera Utara', 'Sumatera Barat', 'Riau', 'Jambi'
                ].map((province) => (
                  <div 
                    key={province}
                    className="bg-white rounded-lg p-3 text-center shadow-md border border-gray-200 hover:shadow-lg transition-all duration-200 hover:scale-105"
                  >
                    <div className="w-3 h-3 bg-green-500 rounded-full mx-auto mb-2"></div>
                    <span className="text-sm font-medium text-gray-700">
                      {province}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
