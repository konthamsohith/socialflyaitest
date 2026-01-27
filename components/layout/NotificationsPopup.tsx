'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { Notification } from '@/types';

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: '1',
    type: 'message',
    title: 'New Comment on LinkedIn',
    description: 'A potential lead just commented on your latest strategy post.',
    timeAgo: '5m ago',
    read: false,
    category: 'Engagement',
  },
  {
    id: '2',
    type: 'analytics',
    title: 'Weekly Report Ready',
    description: 'Your performance summary for the last 7 days is now available for review.',
    timeAgo: '1h ago',
    read: false,
    category: 'Analytics',
  },
  {
    id: '3',
    type: 'workflow',
    title: 'Post Approval Requested',
    description: 'Sarah has submitted a new draft for the Summer Campaign for your approval.',
    timeAgo: '3h ago',
    read: false,
    category: 'Workflow',
  },
];

interface NotificationsPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NotificationsPopup({ isOpen, onClose }: NotificationsPopupProps) {
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getIcon = (type: string) => {
    switch (type) {
      case 'message':
        return '/assets/notifications/messages.svg';
      case 'analytics':
        return '/assets/notifications/analytics.svg';
      case 'workflow':
        return '/assets/notifications/check.svg';
      default:
        return '/assets/notifications/messages.svg';
    }
  };

  const getIconBgColor = (type: string) => {
    switch (type) {
      case 'message':
        return 'bg-blue-100';
      case 'analytics':
        return 'bg-purple-100';
      case 'workflow':
        return 'bg-orange-100';
      default:
        return 'bg-slate-100';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Engagement':
        return 'text-blue-500';
      case 'Analytics':
        return 'text-purple-500';
      case 'Workflow':
        return 'text-orange-500';
      default:
        return 'text-slate-500';
    }
  };

  return (
    <div ref={popupRef} className="absolute top-14 right-0 w-80 bg-white rounded-2xl shadow-xl border border-slate-100/50 z-50 overflow-hidden font-inter">
      {/* Header */}
      <div className="flex items-center justify-between p-4 pb-2">
        <h3 className="font-bold text-slate-800 text-sm">Notifications</h3>
        <div className="bg-emerald-50 px-2 py-0.5 rounded-full flex items-center">
          <span className="text-[10px] font-bold text-emerald-600">3 New</span>
        </div>
      </div>

      {/* Notifications List */}
      <div className="max-h-[320px] overflow-y-auto">
        {MOCK_NOTIFICATIONS.map((notification) => (
          <div 
            key={notification.id}
            className="p-4 flex gap-3 hover:bg-slate-50 transition-colors cursor-pointer border-b border-slate-50 last:border-0"
          >
            {/* Icon */}
            <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${getIconBgColor(notification.type)}`}>
              <div className="w-5 h-5 relative">
                <Image 
                  src={getIcon(notification.type)}
                  alt={notification.type}
                  fill
                  className="object-contain p-0.5"
                />
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <h4 className="text-xs font-bold text-slate-900 truncate pr-2">
                  {notification.title}
                </h4>
                <span className="text-[9px] font-medium text-slate-400 whitespace-nowrap">
                  {notification.timeAgo}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 leading-snug mb-1.5 line-clamp-2">
                {notification.description}
              </p>
              <span className={`text-[9px] font-bold ${getCategoryColor(notification.category)}`}>
                {notification.category}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-3 bg-slate-50/50">
        <div className="flex items-center justify-between bg-slate-50 p-3 rounded-2xl">
          <button className="text-[11px] font-bold text-emerald-600 hover:text-emerald-700 transition-colors">
            See all notifications
          </button>
          <button className="px-3 py-1 bg-white rounded-lg shadow-sm text-[10px] font-bold text-slate-500 hover:text-slate-700 hover:shadow transition-all">
            Clear All
          </button>
        </div>
      </div>
    </div>
  );
}
