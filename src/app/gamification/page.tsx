import React from 'react';
import { 
  TrophyIcon, 
  StarIcon, 
  GiftIcon, 
  UsersIcon,
  ZapIcon,
  TargetIcon,
  AwardIcon,
  CrownIcon,
  FlameIcon,
  ShieldIcon,
  HeartIcon,
  TrendingUpIcon,
  CalendarIcon,
  MapPinIcon
} from 'lucide-react';

export default function GamificationPage() {
  const userProfile = {
    name: 'Ahmad Pratama',
    level: 15,
    xp: 2450,
    nextLevelXp: 3000,
    totalPoints: 18750,
    rank: 'Eco Warrior',
    streak: 12,
    reportsSubmitted: 47,
    wasteReduced: '125.3 kg',
    treesPlanted: 8
  };

  const achievements = [
    {
      id: 1,
      title: 'First Reporter',
      description: 'Buat laporan pertama Anda',
      icon: <ZapIcon className="h-6 w-6" />,
      completed: true,
      rarity: 'common',
      points: 100,
      unlockedDate: '2024-01-15'
    },
    {
      id: 2,
      title: 'Streak Master',
      description: 'Aktif selama 7 hari berturut-turut',
      icon: <FlameIcon className="h-6 w-6" />,
      completed: true,
      rarity: 'rare',
      points: 500,
      unlockedDate: '2024-02-01'
    },
    {
      id: 3,
      title: 'Community Hero',
      description: 'Ajak 10 teman bergabung',
      icon: <HeartIcon className="h-6 w-6" />,
      completed: false,
      rarity: 'epic',
      points: 1000,
      progress: 60
    },
    {
      id: 4,
      title: 'Eco Guardian',
      description: 'Kurangi sampah sebanyak 100kg',
      icon: <ShieldIcon className="h-6 w-6" />,
      completed: true,
      rarity: 'legendary',
      points: 2000,
      unlockedDate: '2024-03-10'
    },
  ];

  const leaderboard = [
    { rank: 1, name: 'Sari Wijayanti', points: 25600, level: 22, badge: 'Eco Champion' },
    { rank: 2, name: 'Ahmad Pratama', points: 18750, level: 15, badge: 'Eco Warrior' },
    { rank: 3, name: 'Budi Santoso', points: 16200, level: 14, badge: 'Green Hero' },
    { rank: 4, name: 'Deni Kurniawan', points: 14800, level: 13, badge: 'Green Hero' },
    { rank: 5, name: 'Ani Kusuma', points: 12500, level: 11, badge: 'Earth Protector' },
  ];

  const challenges = [
    {
      id: 1,
      title: 'Weekly Waste Warrior',
      description: 'Laporkan 5 masalah sampah minggu ini',
      progress: 3,
      target: 5,
      reward: '750 XP + Badge',
      timeLeft: '4 hari',
      difficulty: 'Medium',
      participants: 2340
    },
    {
      id: 2,
      title: 'Recycling Champion',
      description: 'Daur ulang 20kg sampah bulan ini',
      progress: 14,
      target: 20,
      reward: '1500 XP + Voucher',
      timeLeft: '12 hari',
      difficulty: 'Hard',
      participants: 1156
    },
    {
      id: 3,
      title: 'Community Builder',
      description: 'Undang 3 teman bergabung',
      progress: 1,
      target: 3,
      reward: '1000 XP + Title',
      timeLeft: '8 hari',
      difficulty: 'Easy',
      participants: 892
    },
  ];

  const rewards = [
    {
      id: 1,
      title: 'Eco Tote Bag',
      points: 5000,
      category: 'Merchandise',
      stock: 15,
      image: '🛍️',
      description: 'Tas ramah lingkungan dari bahan daur ulang'
    },
    {
      id: 2,
      title: 'Voucher GoFood 50K',
      points: 8000,
      category: 'Voucher',
      stock: 25,
      image: '🍔',
      description: 'Voucher makan untuk 20 merchant pilihan'
    },
    {
      id: 3,
      title: 'Bibit Pohon Premium',
      points: 3000,
      category: 'Environment',
      stock: 40,
      image: '🌱',
      description: 'Paket bibit pohon dengan panduan penanaman'
    },
    {
      id: 4,
      title: 'Smartwatch Eco Edition',
      points: 25000,
      category: 'Electronics',
      stock: 2,
      image: '⌚',
      description: 'Smartwatch dengan fitur tracking aktivitas lingkungan'
    },
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'from-gray-400 to-gray-500';
      case 'rare': return 'from-blue-400 to-blue-600';
      case 'epic': return 'from-purple-400 to-purple-600';
      case 'legendary': return 'from-yellow-400 to-orange-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) return { color: 'text-yellow-500', icon: <CrownIcon className="h-6 w-6" /> };
    if (rank === 2) return { color: 'text-gray-400', icon: <AwardIcon className="h-6 w-6" /> };
    if (rank === 3) return { color: 'text-orange-500', icon: <AwardIcon className="h-6 w-6" /> };
    return { color: 'text-blue-500', icon: <TrophyIcon className="h-6 w-6" /> };
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mb-8">
          <div className="p-8 bg-gradient-to-r from-purple-50 via-pink-50 to-yellow-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  AP
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {userProfile.name}
                  </h1>
                  <div className="flex items-center space-x-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                      <CrownIcon className="h-4 w-4 mr-1" />
                      {userProfile.rank}
                    </span>
                    <span className="text-sm text-gray-600">Level {userProfile.level}</span>
                    <span className="text-sm text-gray-600">{userProfile.totalPoints.toLocaleString()} Poin</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="bg-white rounded-xl p-4 shadow-md">
                  <div className="text-sm text-gray-600 mb-1">Progress ke Level {userProfile.level + 1}</div>
                  <div className="w-48 bg-gray-200 rounded-full h-3 mb-2">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full" 
                      style={{ width: `${(userProfile.xp / userProfile.nextLevelXp) * 100}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-500">
                    {userProfile.xp}/{userProfile.nextLevelXp} XP
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center">
              <div className="p-3 bg-orange-100 rounded-full">
                <FlameIcon className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Streak Hari Ini</p>
                <p className="text-2xl font-bold text-gray-900">{userProfile.streak}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-full">
                <MapPinIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Laporan Dibuat</p>
                <p className="text-2xl font-bold text-gray-900">{userProfile.reportsSubmitted}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-full">
                <TrendingUpIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Sampah Berkurang</p>
                <p className="text-2xl font-bold text-gray-900">{userProfile.wasteReduced}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-full">
                <HeartIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Pohon Ditanam</p>
                <p className="text-2xl font-bold text-gray-900">{userProfile.treesPlanted}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Achievements */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Pencapaian
              </h2>
              <p className="text-sm text-gray-600">
                Koleksi badge dan achievement yang telah diraih
              </p>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <div key={achievement.id} className={`border-2 rounded-xl p-4 transition-all duration-200 ${
                    achievement.completed 
                      ? 'border-green-200 bg-green-50 hover:bg-green-100' 
                      : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
                  }`}>
                    <div className="flex items-start space-x-3">
                      <div className={`p-3 rounded-lg bg-gradient-to-r ${getRarityColor(achievement.rarity)} text-white`}>
                        {achievement.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-gray-900 text-sm">
                            {achievement.title}
                          </h3>
                          {achievement.completed && (
                            <div className="text-green-600">
                              <StarIcon className="h-4 w-4 fill-current" />
                            </div>
                          )}
                        </div>
                        <p className="text-xs text-gray-600 mb-2">
                          {achievement.description}
                        </p>
                        <div className="flex justify-between items-center">
                          <span className={`text-xs font-medium px-2 py-1 rounded ${
                            achievement.rarity === 'common' ? 'bg-gray-100 text-gray-800' :
                            achievement.rarity === 'rare' ? 'bg-blue-100 text-blue-800' :
                            achievement.rarity === 'epic' ? 'bg-purple-100 text-purple-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {achievement.rarity.toUpperCase()}
                          </span>
                          <span className="text-xs font-bold text-gray-900">
                            +{achievement.points} XP
                          </span>
                        </div>
                        {!achievement.completed && achievement.progress && (
                          <div className="mt-2">
                            <div className="w-full bg-gray-200 rounded-full h-1.5">
                              <div 
                                className="bg-gradient-to-r from-blue-400 to-blue-600 h-1.5 rounded-full" 
                                style={{ width: `${achievement.progress}%` }}
                              ></div>
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              {achievement.progress}% selesai
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Leaderboard */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Leaderboard
              </h2>
              <p className="text-sm text-gray-600">
                Top performers bulan ini
              </p>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {leaderboard.map((user, index) => (
                  <div key={user.rank} className={`flex items-center space-x-4 p-3 rounded-lg ${
                    user.name === userProfile.name ? 'bg-purple-50 border-2 border-purple-200' : 'hover:bg-gray-50'
                  }`}>
                    <div className={`flex items-center justify-center w-8 h-8 ${getRankBadge(user.rank).color}`}>
                      {getRankBadge(user.rank).icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 text-sm">
                        {user.name}
                      </div>
                      <div className="text-xs text-gray-600">
                        Level {user.level} • {user.badge}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-gray-900 text-sm">
                        {user.points.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-500">poin</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Challenges */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 mb-8">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Tantangan Aktif
            </h2>
            <p className="text-sm text-gray-600">
              Selesaikan tantangan untuk mendapatkan XP dan reward
            </p>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {challenges.map((challenge, index) => (
                <div key={challenge.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all duration-200">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900">
                      {challenge.title}
                    </h3>
                    <span className={`text-xs font-medium px-2 py-1 rounded ${getDifficultyColor(challenge.difficulty)}`}>
                      {challenge.difficulty}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    {challenge.description}
                  </p>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium">{challenge.progress}/{challenge.target}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full" 
                        style={{ width: `${(challenge.progress / challenge.target) * 100}%` }}
                      ></div>
                    </div>
                    
                    <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center text-gray-600">
                        <UsersIcon className="h-3 w-3 mr-1" />
                        {challenge.participants.toLocaleString()} peserta
                      </div>
                      <div className="flex items-center text-gray-600">
                        <CalendarIcon className="h-3 w-3 mr-1" />
                        {challenge.timeLeft}
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-3 mt-4">
                      <div className="text-xs text-gray-600 mb-1">Reward:</div>
                      <div className="text-sm font-medium text-gray-900">
                        {challenge.reward}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Rewards Store */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  Toko Reward
                </h2>
                <p className="text-sm text-gray-600">
                  Tukarkan poin Anda dengan hadiah menarik
                </p>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-600">Poin Anda</div>
                <div className="text-2xl font-bold text-purple-600">
                  {userProfile.totalPoints.toLocaleString()}
                </div>
              </div>
            </div>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {rewards.map((reward, index) => (
                <div key={reward.id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-all duration-200">
                  <div className="bg-gradient-to-br from-purple-100 to-pink-100 h-32 flex items-center justify-center text-4xl">
                    {reward.image}
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-gray-900 text-sm">
                        {reward.title}
                      </h3>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {reward.category}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mb-3">
                      {reward.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <div className="text-lg font-bold text-purple-600">
                        {reward.points.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-500">
                        Stock: {reward.stock}
                      </div>
                    </div>
                    <button className={`w-full mt-3 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                      userProfile.totalPoints >= reward.points
                        ? 'bg-purple-600 text-white hover:bg-purple-700'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}>
                      {userProfile.totalPoints >= reward.points ? 'Tukar' : 'Poin Tidak Cukup'}
                    </button>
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