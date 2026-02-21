import React from 'react';
import { 
  BookOpenIcon, 
  PlayIcon, 
  AwardIcon, 
  UsersIcon,
  ClockIcon,
  StarIcon,
  EyeIcon,
  ArrowRightIcon,
  RecycleIcon,
  LightbulbIcon,
  ShieldCheckIcon
} from 'lucide-react';

export default function EducationPage() {
  const courses = [
    {
      id: 1,
      title: 'Dasar-Dasar Pengelolaan Sampah',
      description: 'Pelajari konsep fundamental dalam pengelolaan sampah yang berkelanjutan',
      level: 'Pemula',
      duration: '45 menit',
      enrolled: 1250,
      rating: 4.8,
      image: '/api/placeholder/300/200',
      badge: 'Populer',
      icon: <RecycleIcon className="h-6 w-6" />
    },
    {
      id: 2,
      title: 'Teknik Daur Ulang Modern',
      description: 'Metode dan teknologi terbaru dalam proses daur ulang sampah',
      level: 'Menengah',
      duration: '1.5 jam',
      enrolled: 890,
      rating: 4.9,
      image: '/api/placeholder/300/200',
      badge: 'Baru',
      icon: <LightbulbIcon className="h-6 w-6" />
    },
    {
      id: 3,
      title: 'Manajemen Limbah Berbahaya',
      description: 'Panduan komprehensif penanganan limbah B3 yang aman',
      level: 'Lanjutan',
      duration: '2 jam',
      enrolled: 567,
      rating: 4.7,
      image: '/api/placeholder/300/200',
      badge: 'Sertifikat',
      icon: <ShieldCheckIcon className="h-6 w-6" />
    },
  ];

  const videos = [
    {
      id: 1,
      title: 'Cara Memilah Sampah yang Benar',
      duration: '8:30',
      views: '12.5K',
      thumbnail: '/api/placeholder/200/120'
    },
    {
      id: 2,
      title: 'Membuat Kompos dari Sampah Organik',
      duration: '15:45',
      views: '8.2K',
      thumbnail: '/api/placeholder/200/120'
    },
    {
      id: 3,
      title: 'Kreasi Kerajinan dari Barang Bekas',
      duration: '12:10',
      views: '15.3K',
      thumbnail: '/api/placeholder/200/120'
    },
    {
      id: 4,
      title: 'Mengurangi Penggunaan Plastik Sekali Pakai',
      duration: '6:25',
      views: '9.7K',
      thumbnail: '/api/placeholder/200/120'
    },
  ];

  const achievements = [
    {
      icon: <AwardIcon className="h-8 w-8" />,
      title: 'Eco Warrior',
      description: 'Selesaikan 5 kursus lingkungan',
      progress: 80,
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: <RecycleIcon className="h-8 w-8" />,
      title: 'Recycling Master',
      description: 'Kuasai teknik daur ulang',
      progress: 60,
      color: 'from-green-400 to-green-600'
    },
    {
      icon: <UsersIcon className="h-8 w-8" />,
      title: 'Community Builder',
      description: 'Ajak 10 teman bergabung',
      progress: 30,
      color: 'from-blue-400 to-purple-500'
    },
  ];

  const stats = [
    { label: 'Total Peserta', value: '25,000+', icon: <UsersIcon className="h-6 w-6" /> },
    { label: 'Kursus Tersedia', value: '150+', icon: <BookOpenIcon className="h-6 w-6" /> },
    { label: 'Jam Belajar', value: '500+', icon: <ClockIcon className="h-6 w-6" /> },
    { label: 'Sertifikat Diterbitkan', value: '18,500+', icon: <AwardIcon className="h-6 w-6" /> },
  ];

  const getBadgeColor = (badge: string) => {
    switch (badge) {
      case 'Populer': return 'bg-blue-100 text-blue-800';
      case 'Baru': return 'bg-green-100 text-green-800';
      case 'Sertifikat': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mb-8">
          <div className="p-8 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
            <div className="max-w-4xl">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Edukasi Lingkungan
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                Tingkatkan pengetahuan Anda tentang pengelolaan sampah dan pelestarian lingkungan melalui program edukasi komprehensif kami.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <button className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-105">
                  <BookOpenIcon className="h-5 w-5 mr-2" />
                  Mulai Belajar
                </button>
                <button className="inline-flex items-center px-6 py-3 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold rounded-xl transition-all duration-300">
                  <PlayIcon className="h-5 w-5 mr-2" />
                  Tonton Video
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="inline-flex p-3 bg-white rounded-full shadow-md mb-2">
                      <div className="text-emerald-600">
                        {stat.icon}
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Featured Courses */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  Kursus Unggulan
                </h2>
                <p className="text-sm text-gray-600">
                  Program pembelajaran terstruktur dengan sertifikat
                </p>
              </div>
              <div className="p-6">
                <div className="space-y-6">
                  {courses.map((course, index) => (
                    <div key={course.id} className="flex flex-col md:flex-row gap-6 p-6 border border-gray-200 rounded-xl hover:shadow-md transition-all duration-200 cursor-pointer group">
                      <div className="flex-shrink-0">
                        <div className="w-full md:w-48 h-32 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-lg flex items-center justify-center">
                          <div className="text-emerald-600">
                            {course.icon}
                          </div>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors">
                            {course.title}
                          </h3>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getBadgeColor(course.badge)}`}>
                            {course.badge}
                          </span>
                        </div>
                        <p className="text-gray-600 text-sm mb-4">
                          {course.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span className="flex items-center">
                              <ClockIcon className="h-4 w-4 mr-1" />
                              {course.duration}
                            </span>
                            <span className="flex items-center">
                              <UsersIcon className="h-4 w-4 mr-1" />
                              {course.enrolled} peserta
                            </span>
                            <span className="flex items-center">
                              <StarIcon className="h-4 w-4 mr-1 text-yellow-400" />
                              {course.rating}
                            </span>
                          </div>
                          <button className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-medium text-sm">
                            Mulai Kursus
                            <ArrowRightIcon className="h-4 w-4 ml-1" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Video Library */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">
                      Video Pembelajaran
                    </h2>
                    <p className="text-sm text-gray-600">
                      Koleksi video edukatif tentang pengelolaan sampah
                    </p>
                  </div>
                  <button className="text-emerald-600 hover:text-emerald-700 font-medium text-sm">
                    Lihat Semua →
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {videos.map((video, index) => (
                    <div key={video.id} className="group cursor-pointer">
                      <div className="relative">
                        <div className="w-full h-32 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg mb-3 flex items-center justify-center">
                          <PlayIcon className="h-12 w-12 text-white bg-emerald-500 rounded-full p-3 group-hover:bg-emerald-600 transition-colors" />
                        </div>
                        <div className="absolute top-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                          {video.duration}
                        </div>
                      </div>
                      <h3 className="font-medium text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors">
                        {video.title}
                      </h3>
                      <div className="flex items-center text-sm text-gray-500">
                        <EyeIcon className="h-4 w-4 mr-1" />
                        {video.views} views
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress & Achievements */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  Pencapaian Anda
                </h3>
                <p className="text-sm text-gray-600">
                  Progress pembelajaran dan badge yang diraih
                </p>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center mb-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${achievement.color} text-white mr-3`}>
                          {achievement.icon}
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{achievement.title}</h4>
                          <p className="text-xs text-gray-600">{achievement.description}</p>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full bg-gradient-to-r ${achievement.color}`}
                          style={{ width: `${achievement.progress}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1 text-right">
                        {achievement.progress}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Access */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h3 className="text-lg font-bold text-gray-900">
                  Akses Cepat
                </h3>
              </div>
              <div className="p-6">
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                    <span className="flex items-center">
                      <BookOpenIcon className="h-5 w-5 text-emerald-600 mr-3" />
                      <span className="text-sm font-medium">Kursus Saya</span>
                    </span>
                    <ArrowRightIcon className="h-4 w-4 text-gray-400" />
                  </button>
                  <button className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                    <span className="flex items-center">
                      <AwardIcon className="h-5 w-5 text-yellow-600 mr-3" />
                      <span className="text-sm font-medium">Sertifikat</span>
                    </span>
                    <ArrowRightIcon className="h-4 w-4 text-gray-400" />
                  </button>
                  <button className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                    <span className="flex items-center">
                      <PlayIcon className="h-5 w-5 text-blue-600 mr-3" />
                      <span className="text-sm font-medium">Video Favorit</span>
                    </span>
                    <ArrowRightIcon className="h-4 w-4 text-gray-400" />
                  </button>
                  <button className="w-full flex items-center justify-between p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                    <span className="flex items-center">
                      <UsersIcon className="h-5 w-5 text-purple-600 mr-3" />
                      <span className="text-sm font-medium">Forum Diskusi</span>
                    </span>
                    <ArrowRightIcon className="h-4 w-4 text-gray-400" />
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