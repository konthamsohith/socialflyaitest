'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface ProfilePopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProfilePopup({ isOpen, onClose }: ProfilePopupProps) {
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

  const menuItems = [
    { label: 'Account Settings', icon: 'account_settings.svg', href: '/settings/account' },
    { label: 'Brand Settings', icon: 'brand_settings.svg', href: '/settings/brand' },
    { label: 'Subscription & Billing', icon: 'subscription.svg', href: '/settings/billing' },
    { label: 'Sign Out', icon: 'logout.svg', href: '/logout', isDanger: true },
  ];

  return (
    <div 
        ref={popupRef}
        className="absolute top-14 right-0 w-72 bg-white rounded-2xl shadow-xl border border-slate-100/50 z-50 overflow-hidden font-inter"
    >
      {/* Header Section */}
      <div className="bg-primary p-5 rounded-2xl">
        <div className="flex items-center gap-4 mb-3">
          {/* Avatar */}
          <div className="w-12 h-12 rounded-xl bg-white/20 flex-shrink-0 relative overflow-hidden">
             <Image
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop&crop=faces"
                alt="Alex Rivera"
                width={48}
                height={48}
                className="object-cover"
             />
          </div>
          
          {/* User Info */}
          <div className="flex-1 min-w-0">
            <h3 className="text-slate-900 font-bold text-sm">Alex Rivera</h3>
            <p className="text-white text-xs font-medium truncate">alex@healthcore.ai</p>
          </div>
        </div>

        {/* Role Badge */}
        <div className="inline-flex items-center gap-2 bg-emerald-100/90 px-2 py-1 rounded-md">
            <span className="text-[10px] font-bold text-emerald-800 tracking-wide uppercase">Workspace Admin</span>
             <div className="w-4 h-4 relative">
                <Image
                    src="/assets/profile-icon/security.svg"
                    alt="Admin"
                    fill
                    className="object-contain"
                />
            </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="p-2 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={onClose}
            className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group
                ${item.isDanger ? 'hover:bg-red-50' : 'hover:bg-slate-50'}
            `}
          >
            <div className="w-6 h-6 relative flex items-center justify-center">
                <Image
                    src={`/assets/profile-icon/${item.icon}`}
                    alt={item.label}
                    width={24}
                    height={24}
                    className={`
                        ${item.isDanger ? 'grayscale-0' : 'grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0 transition-all'}
                    `}
                />
            </div>
            <span className={`
                text-xs font-bold
                ${item.isDanger ? 'text-red-500' : 'text-slate-600 group-hover:text-slate-900'}
            `}>
                {item.label}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
