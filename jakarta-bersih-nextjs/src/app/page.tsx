import React from 'react';
import HeroSectionClean from '@/components/dashboard/HeroSectionClean';

export default function Home() {
  return (
    <div className="min-h-screen">
  <HeroSectionClean />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mt-12">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Dashboard Jakarta Bersih</h2>
            <p className="text-gray-600">
              Sistem monitoring dan pengelolaan sampah terintegrasi untuk Jakarta yang lebih bersih dan berkelanjutan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
