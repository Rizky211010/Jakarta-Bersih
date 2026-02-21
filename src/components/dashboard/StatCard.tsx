import React from 'react';
import { TrendingUpIcon, TrendingDownIcon, MinusIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  color?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  change,
  trend,
  color = 'blue'
}) => {
  const getColorClasses = () => {
    switch (color) {
      case 'green':
        return {
          bg: 'bg-gradient-to-br from-emerald-50 to-green-50',
          icon: 'bg-emerald-500 text-white',
          border: 'border-emerald-200/50',
          shadow: 'shadow-emerald-500/10 hover:shadow-emerald-500/20'
        };
      case 'blue':
        return {
          bg: 'bg-gradient-to-br from-blue-50 to-indigo-50',
          icon: 'bg-blue-500 text-white',
          border: 'border-blue-200/50',
          shadow: 'shadow-blue-500/10 hover:shadow-blue-500/20'
        };
      case 'red':
        return {
          bg: 'bg-gradient-to-br from-red-50 to-pink-50',
          icon: 'bg-red-500 text-white',
          border: 'border-red-200/50',
          shadow: 'shadow-red-500/10 hover:shadow-red-500/20'
        };
      case 'yellow':
        return {
          bg: 'bg-gradient-to-br from-yellow-50 to-orange-50',
          icon: 'bg-yellow-500 text-white',
          border: 'border-yellow-200/50',
          shadow: 'shadow-yellow-500/10 hover:shadow-yellow-500/20'
        };
      default:
        return {
          bg: 'bg-gradient-to-br from-blue-50 to-indigo-50',
          icon: 'bg-blue-500 text-white',
          border: 'border-blue-200/50',
          shadow: 'shadow-blue-500/10 hover:shadow-blue-500/20'
        };
    }
  };

  const getTrendIcon = () => {
    if (trend === 'up') {
      return <TrendingUpIcon className="w-4 h-4 text-emerald-500" />;
    } else if (trend === 'down') {
      return <TrendingDownIcon className="w-4 h-4 text-red-500" />;
    } else if (trend === 'neutral') {
      return <MinusIcon className="w-4 h-4 text-gray-500" />;
    }
    return null;
  };

  const getTrendTextColor = () => {
    if (trend === 'up') return 'text-emerald-600';
    if (trend === 'down') return 'text-red-600';
    return 'text-gray-600';
  };

  const colorClasses = getColorClasses();

  return (
    <div className={`${colorClasses.bg} rounded-2xl border ${colorClasses.border} ${colorClasses.shadow} overflow-hidden transition-all duration-300 hover:shadow-xl transform hover:scale-105 relative group`}>
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-24 h-24 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="currentColor">
          <circle cx="50" cy="50" r="50" />
        </svg>
      </div>
      
      <div className="p-6 relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div className={`rounded-xl p-3 ${colorClasses.icon} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
            {icon}
          </div>
          {change && (
            <div className="flex items-center space-x-1 text-sm font-medium">
              {getTrendIcon()}
              <span className={getTrendTextColor()}>
                {change}
              </span>
            </div>
          )}
        </div>
        
        <div className="space-y-1">
          <h3 className="text-sm font-medium text-gray-600 uppercase tracking-wide">
            {title}
          </h3>
          <p className="text-3xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors">
            {value}
          </p>
        </div>
      </div>
      
      {/* Subtle bottom accent */}
      <div className={`h-1 ${colorClasses.icon.replace('text-white', '')} opacity-20`}></div>
    </div>
  );
};

export default StatCard;