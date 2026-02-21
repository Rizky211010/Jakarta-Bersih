'use client';

import React, { useEffect, useState } from 'react';
import { XIcon, AlertTriangleIcon, AlertCircleIcon, InfoIcon } from 'lucide-react';
import { toast } from 'sonner';

export interface Notification {
  id: number;
  message: string;
  type: 'warning' | 'alert' | 'info';
  location: string;
}

const NotificationSystem = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      message: 'TPS Cakung Barat hampir penuh (85%)',
      type: 'warning',
      location: 'Jakarta Timur'
    },
    {
      id: 2,
      message: 'Keterlambatan armada di rute Kebayoran Lama',
      type: 'alert',
      location: 'Jakarta Selatan'
    },
    {
      id: 3,
      message: '24 laporan baru dari masyarakat',
      type: 'info',
      location: 'DKI Jakarta'
    }
  ]);

  const removeNotification = (id: number) => {
    setNotifications(notifications.filter(notification => notification.id !== id));
    toast.success('Notifikasi ditutup');
  };

  // Auto-dismiss after 10 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      if (notifications.length > 0) {
        setNotifications(prev => prev.slice(1));
      }
    }, 10000);
    return () => clearTimeout(timer);
  }, [notifications]);

  if (notifications.length === 0) return null;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return <AlertTriangleIcon className="h-5 w-5 text-yellow-500" />;
      case 'alert':
        return <AlertCircleIcon className="h-5 w-5 text-red-500" />;
      case 'info':
        return <InfoIcon className="h-5 w-5 text-blue-500" />;
      default:
        return <InfoIcon className="h-5 w-5 text-blue-500" />;
    }
  };

  const getNotificationStyles = (type: string) => {
    switch (type) {
      case 'warning':
        return 'bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-yellow-500 shadow-yellow-500/20';
      case 'alert':
        return 'bg-gradient-to-r from-red-50 to-pink-50 border-l-4 border-red-500 shadow-red-500/20';
      case 'info':
        return 'bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 shadow-blue-500/20';
      default:
        return 'bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 shadow-blue-500/20';
    }
  };

  const getTextStyles = (type: string) => {
    switch (type) {
      case 'warning':
        return 'text-yellow-800';
      case 'alert':
        return 'text-red-800';
      case 'info':
        return 'text-blue-800';
      default:
        return 'text-blue-800';
    }
  };

  return (
    <div className="fixed top-20 right-4 z-50 w-80 space-y-3">
      {notifications.map((notification, index) => (
        <div
          key={notification.id}
          className={`p-4 rounded-xl shadow-lg flex items-start justify-between transition-all duration-500 ease-in-out transform animate-in slide-in-from-right-full backdrop-blur-sm ${getNotificationStyles(notification.type)}`}
          style={{
            animationDelay: `${index * 150}ms`,
          }}
        >
          <div className="flex items-start space-x-3 flex-1">
            <div className="flex-shrink-0 mt-1">
              {getNotificationIcon(notification.type)}
            </div>
            <div className="flex-1 min-w-0">
              <p className={`font-semibold text-sm leading-5 ${getTextStyles(notification.type)}`}>
                {notification.message}
              </p>
              <p className="text-xs text-gray-600 mt-1 flex items-center">
                <span className="w-2 h-2 bg-gray-400 rounded-full mr-2"></span>
                {notification.location}
              </p>
            </div>
          </div>
          <button
            onClick={() => removeNotification(notification.id)}
            className="flex-shrink-0 ml-2 p-1 rounded-full text-gray-500 hover:text-gray-700 hover:bg-white/50 transition-all duration-200"
            aria-label="Tutup notifikasi"
          >
            <XIcon className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
};

export default NotificationSystem;