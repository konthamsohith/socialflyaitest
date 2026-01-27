'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const settingsNavItems = [
  { icon: 'account_settings_active.svg', label: 'Account Settings', href: '/settings/account' },
  { icon: 'brand_settings_active.svg', label: 'Brand Settings', href: '/settings/brand' },
  { icon: 'subscription.svg', label: 'Subscription & Billing', href: '/settings/billing' },
  { icon: 'security.svg', label: 'Security', href: '/settings/security' },
  { icon: 'preferences.svg', label: 'Preferences', href: '/settings/preferences' },
  { icon: 'switch_workspace.svg', label: 'Workspace Switcher', href: '/settings/workspace' },
];

export default function SettingsSidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 h-screen bg-white border-r border-slate-200 fixed left-0 top-0 flex flex-col font-inter">
      {/* Settings Header */}
      <div className="h-20 flex items-center px-6">
        <Link href="/dashboard">
          <div className="w-40 h-[39px] relative">
            <Image 
              src="/assets/socialflyai_logo/logo.svg" 
              alt="SocialFly AI" 
              width={203} 
              height={39}
              className="object-contain"
              priority
            />
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 overflow-y-auto">
        <ul className="space-y-1">
          {settingsNavItems.map((item) => {
            const isActive = pathname === item.href;
            
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`
                    flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all
                    ${isActive 
                      ? 'bg-[#ecfdf5] text-[#0be27d]' 
                      : 'hover:bg-slate-50 text-slate-500 hover:text-slate-700'
                    }
                  `}
                >
                  <div className="w-5 h-5 flex items-center justify-center shrink-0">
                    <Image 
                        src={`/assets/account_settings/${item.icon}`}
                        alt={item.label}
                        width={20}
                        height={20}
                        className={`${isActive ? '' : 'grayscale opacity-70'}`}
                    />
                  </div>
                  <span className={`text-sm font-medium ${isActive ? 'font-bold' : ''}`}>
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
