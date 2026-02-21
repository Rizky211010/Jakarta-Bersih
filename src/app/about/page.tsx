import React from 'react';
import { 
  HeartIcon, 
  TargetIcon, 
  EyeIcon, 
  UsersIcon,
  RecycleIcon,
  GlobeIcon,
  AwardIcon,
  TrendingUpIcon,
  MailIcon,
  PhoneIcon,
  MapPinIcon,
  LinkedinIcon,
  TwitterIcon,
  FacebookIcon
} from 'lucide-react';

export default function AboutPage() {
  const teamMembers = [
    {
      name: 'Dr. Sari Wijayanti',
      role: 'Direktur Utama',
      image: '/api/placeholder/150/150',
      description: 'Ahli lingkungan dengan pengalaman 15+ tahun dalam pengelolaan sampah berkelanjutan'
    },
    {
      name: 'Budi Santoso, M.T.',
      role: 'CTO & Head of Innovation',
      image: '/api/placeholder/150/150',
      description: 'Teknolog dengan fokus pada smart city dan digital waste management solutions'
    },
    {
      name: 'Ani Kusuma, MBA',
      role: 'Head of Operations',
      image: '/api/placeholder/150/150',
      description: 'Spesialis operasi dan manajemen dengan keahlian dalam optimasi proses bisnis'
    },
    {
      name: 'Deni Pratama',
      role: 'Head of Community',
      image: '/api/placeholder/150/150',
      description: 'Community builder yang berpengalaman dalam program edukasi dan engagement masyarakat'
    },
  ];

  const values = [
    {
      icon: <RecycleIcon className="h-8 w-8" />,
      title: 'Berkelanjutan',
      description: 'Komitmen terhadap solusi ramah lingkungan yang dapat dipertahankan jangka panjang',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <UsersIcon className="h-8 w-8" />,
      title: 'Kolaboratif',
      description: 'Membangun kemitraan strategis dengan semua stakeholder untuk dampak maksimal',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <TrendingUpIcon className="h-8 w-8" />,
      title: 'Inovatif',
      description: 'Menggunakan teknologi terdepan untuk menciptakan solusi pengelolaan sampah modern',
      color: 'from-purple-500 to-violet-500'
    },
    {
      icon: <HeartIcon className="h-8 w-8" />,
      title: 'Peduli',
      description: 'Mengutamakan kepentingan masyarakat dan kelestarian lingkungan dalam setiap keputusan',
      color: 'from-red-500 to-pink-500'
    },
  ];

  const achievements = [
    {
      icon: <TargetIcon className="h-6 w-6" />,
      title: '500+ Komunitas',
      description: 'Terhubung dalam platform ORDERS'
    },
    {
      icon: <RecycleIcon className="h-6 w-6" />,
      title: '2.5 Juta Ton',
      description: 'Sampah berhasil didaur ulang'
    },
    {
      icon: <GlobeIcon className="h-6 w-6" />,
      title: '50+ Kota',
      description: 'Telah menggunakan sistem kami'
    },
    {
      icon: <AwardIcon className="h-6 w-6" />,
      title: '25 Penghargaan',
      description: 'Inovasi dan dampak lingkungan'
    },
  ];

  const timeline = [
    {
      year: '2019',
      title: 'Pendirian Perusahaan',
      description: 'Jakarta Bersih didirikan dengan visi menciptakan Jakarta bebas sampah'
    },
    {
      year: '2020',
      title: 'Pilot Project Jakarta',
      description: 'Implementasi pertama sistem smart waste management di DKI Jakarta'
    },
    {
      year: '2021',
      title: 'Ekspansi Wilayah',
      description: 'Perluasan layanan ke seluruh Jakarta dan sekitarnya'
    },
    {
      year: '2022',
      title: 'Platform Digital',
      description: 'Peluncuran aplikasi mobile dan dashboard analytics untuk masyarakat Jakarta'
    },
    {
      year: '2023',
      title: 'Kemitraan Pemerintah',
      description: 'Kerjasama strategis dengan Pemprov DKI Jakarta'
    },
    {
      year: '2024',
      title: 'AI & Smart City',
      description: 'Integrasi artificial intelligence dan target Jakarta Smart City'
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mb-8">
          <div className="p-8 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex p-4 bg-gradient-to-r from-green-500 to-blue-500 rounded-full text-white mb-6">
                <RecycleIcon className="h-12 w-12" />
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-6">
                Tentang Jakarta Bersih
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Jakarta Bersih adalah platform teknologi terdepan yang mengintegrasikan pengelolaan sampah pintar 
                dengan partisipasi aktif masyarakat untuk menciptakan Jakarta yang bersih dan berkelanjutan.
                Kami berkomitmen menciptakan sistem manajemen sampah terintegrasi untuk ibu kota yang lebih baik.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="flex items-center bg-white rounded-full px-6 py-3 shadow-md">
                  <EyeIcon className="h-5 w-5 text-green-600 mr-2" />
                  <span className="font-medium text-gray-900">Visi: Jakarta Bebas Sampah 2030</span>
                </div>
                <div className="flex items-center bg-white rounded-full px-6 py-3 shadow-md">
                  <TargetIcon className="h-5 w-5 text-blue-600 mr-2" />
                  <span className="font-medium text-gray-900">Misi: Teknologi untuk Jakarta Bersih</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {achievements.map((achievement, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 text-center">
              <div className="inline-flex p-3 bg-green-100 rounded-full text-green-600 mb-4">
                {achievement.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {achievement.title}
              </h3>
              <p className="text-sm text-gray-600">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Our Values */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Nilai-Nilai Kami
              </h2>
              <p className="text-gray-600">
                Prinsip fundamental yang memandu setiap langkah kami
              </p>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {values.map((value, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${value.color} text-white flex-shrink-0`}>
                      {value.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {value.title}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {value.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Our Story Timeline */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Perjalanan Kami
              </h2>
              <p className="text-gray-600">
                Milestone penting dalam pengembangan ORDERS
              </p>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {timeline.map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-green-100 to-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-green-700">{item.year}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 mb-8">
          <div className="p-6 border-b border-gray-100">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Tim Kami
              </h2>
              <p className="text-gray-600">
                Para ahli dan visioner di balik inovasi ORDERS
              </p>
            </div>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamMembers.map((member, index) => (
                <div key={index} className="text-center group">
                  <div className="relative mb-4">
                    <div className="w-32 h-32 mx-auto bg-gradient-to-br from-green-100 to-blue-100 rounded-full flex items-center justify-center text-4xl">
                      👨‍💼
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-blue-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-green-600 mb-2">
                    {member.role}
                  </p>
                  <p className="text-xs text-gray-600 px-2">
                    {member.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Hubungi Kami
            </h2>
            <p className="text-gray-600">
              Mari bersama-sama membangun Indonesia yang lebih bersih
            </p>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <MapPinIcon className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Alamat Kantor</h3>
                    <p className="text-gray-600 text-sm">
                      Jl. Sudirman No. 123<br />
                      Jakarta Pusat 10210<br />
                      Indonesia
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <PhoneIcon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Telepon</h3>
                    <p className="text-gray-600 text-sm">
                      +62 21 1234 5678<br />
                      +62 800 1 ORDERS
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-purple-100 rounded-lg">
                    <MailIcon className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-600 text-sm">
                      info@orders.id<br />
                      support@orders.id
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Bergabung dengan Misi Kami
                </h3>
                <p className="text-gray-600 text-sm mb-6">
                  Dapatkan update terbaru tentang program dan inovasi Jakarta Bersih
                </p>
                <div className="space-y-4">
                  <input 
                    type="email" 
                    placeholder="Masukkan email Anda"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <button className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg">
                    Berlangganan Newsletter
                  </button>
                </div>
                
                <div className="flex justify-center space-x-4 mt-6">
                  <button className="p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow">
                    <FacebookIcon className="h-5 w-5 text-blue-600" />
                  </button>
                  <button className="p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow">
                    <TwitterIcon className="h-5 w-5 text-sky-500" />
                  </button>
                  <button className="p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow">
                    <LinkedinIcon className="h-5 w-5 text-blue-700" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}