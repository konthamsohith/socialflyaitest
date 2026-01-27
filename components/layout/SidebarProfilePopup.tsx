'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

interface SidebarProfilePopupProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLElement>;
}

export default function SidebarProfilePopup({ isOpen, onClose, triggerRef }: SidebarProfilePopupProps) {
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Check if click is outside both the popup and the trigger
      if (
        popupRef.current && 
        !popupRef.current.contains(event.target as Node) &&
        (!triggerRef.current || !triggerRef.current.contains(event.target as Node))
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  const menuItems = [
    { label: 'Preferences', icon: 'preferences.svg' },
    { label: 'Switch Workspace', icon: 'switch_workspace.svg' },
    { label: 'Sign Out', icon: 'logout.svg', isDanger: true },
  ];

  return (
    <div 
      ref={popupRef}
      className="absolute bottom-full left-0 w-full mb-2 bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.08)] py-2 border border-slate-100 z-50 origin-bottom"
    >
      <div className="flex flex-col">
        {menuItems.map((item, index) => (
          <button 
            key={index}
            className={`flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors w-full text-left group`}
          >
            <div className="w-6 h-6 flex items-center justify-center shrink-0">
               <Image 
                 src={`/assets/profile-icon/${item.icon}`} 
                 alt={item.label} 
                 width={24} 
                 height={24}
                 className="w-5 h-5"
               />
            </div>
            <span className={`text-sm font-medium ${item.isDanger ? 'text-red-500' : 'text-slate-700 group-hover:text-slate-900'}`}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
