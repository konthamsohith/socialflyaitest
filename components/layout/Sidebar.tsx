'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import SidebarProfilePopup from './SidebarProfilePopup';

const navigationItems = [
  { icon: 'home.svg', label: 'Home', href: '/dashboard' },
  { icon: 'ai_studio.svg', label: 'AI Studio', href: '/ai-studio' },
  { icon: 'calender.svg', label: 'Calendar', href: '/calendar' },
  { icon: 'inbox.svg', label: 'Inbox', href: '/inbox' },
  { icon: 'inspiration.svg', label: 'Inspiration', href: '/inspiration' },
  { icon: 'video.svg', label: 'Video', href: '/video' },
  { icon: 'media_library.svg', label: 'Media Library', href: '/media-library' },
  { icon: 'analytics.svg', label: 'Analytics', href: '/analytics' },
  { icon: 'teams.svg', label: 'Teams', href: '/teams' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 h-screen bg-white fixed left-0 top-0 flex flex-col">
      {/* Logo */}
      <div className="h-20 flex items-center px-6">
        <div className="w-40 h-[39px] relative">
          <Image
            src="/assets/socialflyai_logo/logo.svg"
            alt="SocialFly AI"
            fill
            className="object-contain object-left"
            priority
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 overflow-y-auto">
        <ul className="space-y-1">
          {navigationItems.map((item) => {
            const isActive = pathname === item.href ||
              (item.href !== '/dashboard' && pathname.startsWith(item.href)) ||
              (item.href === '/dashboard' && (pathname === '/dashboard' || pathname === '/connections' || pathname === '/suggestions'));

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`
                    flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all
                    ${isActive
                      ? 'bg-emerald-50'
                      : 'hover:bg-slate-50'
                    }
                  `}
                >
                  <div className="w-5 h-5 relative flex items-center justify-center">
                    <Image
                      src={`/assets/dashboard_icons/${item.icon}`}
                      alt={item.label}
                      width={24}
                      height={24}
                      className={isActive ? '[filter:brightness(0)_invert(52%)_sepia(90%)_saturate(1352%)_hue-rotate(114deg)_brightness(101%)_contrast(101%)]' : 'opacity-70 grayscale'}
                    />
                  </div>
                  <span className={`text-sm font-medium ${isActive ? 'text-primary' : 'text-slate-500'}`}>
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile Card */}
      <UserProfileSection />
    </div>
  );
}

function UserProfileSection() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="p-4 relative" ref={triggerRef}>
      <SidebarProfilePopup 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)} 
        triggerRef={triggerRef}
      />
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 p-3 rounded-xl bg-primary hover:bg-primary-dark cursor-pointer transition-colors text-white relative z-10"
      >
        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
             {/* Avatar Image Placeholder */}
             <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden relative">
                <Image
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=faces"
                    alt="Alex Rivera"
                    width={32}
                    height={32}
                />
             </div>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold truncate">Alex Rivera</p>
          <p className="text-[10px] text-white/90 truncate">Workspace Admin</p>
        </div>
        {/* Three dots menu */}
        <button className="text-white/80 hover:text-white transition-colors">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
             <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
          </svg>
        </button>
      </div>
    </div>
  );
}