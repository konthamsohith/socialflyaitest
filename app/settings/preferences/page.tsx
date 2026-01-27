'use client';

import { useState } from 'react';
import SettingsLayout from '@/components/settings/SettingsLayout';
import Image from 'next/image';

export default function PreferencesPage() {
  const [appearance, setAppearance] = useState<'light' | 'dark' | 'system'>('light');
  const [density, setDensity] = useState<'compact' | 'default' | 'comfortable'>('default');
  const [startupPage, setStartupPage] = useState<'analytics' | 'home' | 'scheduler'>('analytics');
  const [accessibility, setAccessibility] = useState({
    highContrast: true,
    reducedMotion: true
  });

  const handleAccessibilityToggle = (key: keyof typeof accessibility) => {
    setAccessibility(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <SettingsLayout>
      <div className="w-full max-w-[1000px] font-inter pb-20">
        {/* Page Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4 text-xs font-medium tracking-[0.6px] text-slate-400">
            <span>Settings</span>
            <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6"/>
            </svg>
            <span className="text-[#0f172a] font-bold">Preferences</span>
          </div>
          
          <h1 className="text-[32px] font-bold text-[#0f172a] tracking-tight mb-2">Preferences</h1>
          <p className="text-base text-[#64748b]">
            Personalize your interface and local settings for an optimal experience.
          </p>
        </div>

        <div className="space-y-12">
          {/* Appearance Section */}
          <section>
            <h2 className="text-sm font-bold text-[#94a3b8] uppercase tracking-wider mb-6">Appearance</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Light Mode */}
              <div 
                onClick={() => setAppearance('light')}
                className={`
                  relative rounded-2xl cursor-pointer transition-all border-2 overflow-hidden
                  ${appearance === 'light' ? 'border-[#0be27d] bg-white ring-1 ring-[#0be27d]/20' : 'border-slate-200 bg-white hover:border-slate-300'}
                `}
              >
                <div className="bg-slate-50 p-6 h-[140px] flex flex-col gap-3 relative overflow-hidden group">
                   {/* Light Mode Skeleton UI */}
                   <div className="h-4 w-1/3 bg-white rounded shadow-sm"></div>
                   <div className="flex gap-3">
                      <div className="w-1/4 h-24 bg-white rounded shadow-sm"></div>
                      <div className="flex-1 space-y-2">
                         <div className="h-20 bg-white rounded shadow-sm"></div>
                      </div>
                   </div>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <span className="font-bold text-[#0f172a]">Light Mode</span>
                  <div className={`
                    w-5 h-5 rounded-full border flex items-center justify-center
                    ${appearance === 'light' ? 'border-[#0be27d]' : 'border-slate-300'}
                  `}>
                    {appearance === 'light' && <div className="w-2.5 h-2.5 rounded-full bg-[#0be27d]"></div>}
                  </div>
                </div>
              </div>

              {/* Dark Mode */}
              <div 
                onClick={() => setAppearance('dark')}
                className={`
                  relative rounded-2xl cursor-pointer transition-all border-2 overflow-hidden
                  ${appearance === 'dark' ? 'border-[#0be27d] bg-[#0f172a] ring-1 ring-[#0be27d]/20' : 'border-[#0f172a] bg-[#0f172a]'}
                `}
              >
                <div className="bg-[#1e293b] p-6 h-[140px] flex flex-col gap-3 relative overflow-hidden">
                   {/* Dark Mode Skeleton UI */}
                   <div className="h-4 w-1/3 bg-[#334155] rounded"></div>
                   <div className="flex gap-3">
                      <div className="w-1/4 h-24 bg-[#334155] rounded"></div>
                      <div className="flex-1 space-y-2">
                         <div className="h-20 bg-[#334155] rounded"></div>
                      </div>
                   </div>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <span className="font-bold text-white">Dark Mode</span>
                  <div className={`
                    w-5 h-5 rounded-full border flex items-center justify-center
                    ${appearance === 'dark' ? 'border-[#0be27d] bg-transparent' : 'border-slate-500'}
                  `}>
                    {appearance === 'dark' && <div className="w-2.5 h-2.5 rounded-full bg-[#0be27d]"></div>}
                  </div>
                </div>
              </div>

              {/* System Default */}
              <div 
                onClick={() => setAppearance('system')}
                className={`
                  relative rounded-2xl cursor-pointer transition-all border-2 overflow-hidden
                  ${appearance === 'system' ? 'border-[#0be27d] bg-slate-50 ring-1 ring-[#0be27d]/20' : 'border-slate-200 bg-slate-50 hover:border-slate-300'}
                `}
              >
                <div className="bg-slate-100 p-6 h-[140px] flex flex-col gap-3 relative overflow-hidden opacity-50">
                   {/* System Skeleton UI */}
                   <div className="h-4 w-1/3 bg-white rounded shadow-sm"></div>
                   <div className="flex gap-3">
                      <div className="w-1/4 h-24 bg-white rounded shadow-sm"></div>
                      <div className="flex-1 space-y-2">
                         <div className="h-20 bg-white rounded shadow-sm"></div>
                      </div>
                   </div>
                </div>
                <div className="p-4 flex items-center justify-between">
                  <span className="font-bold text-[#0f172a]">System Default</span>
                  <div className={`
                    w-5 h-5 rounded-full border flex items-center justify-center
                    ${appearance === 'system' ? 'border-[#0be27d]' : 'border-slate-300'}
                  `}>
                    {appearance === 'system' && <div className="w-2.5 h-2.5 rounded-full bg-[#0be27d]"></div>}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Interface Density */}
          <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div>
                <h2 className="text-lg font-bold text-[#0f172a] mb-1">Interface Density</h2>
                <p className="text-sm text-[#64748b]">Control the amount of information displayed.</p>
             </div>
             
             <div className="bg-slate-100 p-1 rounded-xl flex">
                <button 
                  onClick={() => setDensity('compact')}
                  className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${density === 'compact' ? 'bg-white text-[#0f172a] shadow-sm' : 'text-[#64748b] hover:text-[#0f172a]'}`}
                >
                  Compact
                </button>
                <button 
                  onClick={() => setDensity('default')}
                  className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${density === 'default' ? 'bg-white text-[#0f172a] shadow-sm' : 'text-[#64748b] hover:text-[#0f172a]'}`}
                >
                  Default
                </button>
                <button 
                  onClick={() => setDensity('comfortable')}
                  className={`px-5 py-2 rounded-lg text-sm font-bold transition-all ${density === 'comfortable' ? 'bg-white text-[#0f172a] shadow-sm' : 'text-[#64748b] hover:text-[#0f172a]'}`}
                >
                  Comfortable
                </button>
             </div>
          </section>

          {/* Startup Landing Page */}
          <section>
             <h2 className="text-lg font-bold text-[#0f172a] mb-6">Startup Landing Page</h2>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Analytics Overview */}
                <div 
                  onClick={() => setStartupPage('analytics')}
                  className={`
                     rounded-2xl border-2 p-6 cursor-pointer transition-all relative
                     ${startupPage === 'analytics' ? 'border-[#0be27d] bg-[#f0fdf4]' : 'border-slate-200 bg-white hover:border-slate-300'}
                  `}
                >
                   {startupPage === 'analytics' && (
                      <div className="absolute top-4 right-4 text-[#0be27d]">
                         <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                           <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                         </svg>
                      </div>
                   )}
                   <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[#0be27d]/10 text-[#0be27d] mb-4">
                      {/* Using existing analytics icon or fallback SVG */}
                      <Image 
                        src="/assets/dashboard_icons/analytics.svg" 
                        alt="Analytics" 
                        width={24} 
                        height={24} 
                        className="w-6 h-6"
                      />
                   </div>
                   <h3 className="text-base font-bold text-[#0f172a] mb-1">Analytics Overview</h3>
                   <p className="text-xs text-[#64748b]">See growth performance first.</p>
                </div>

                {/* Home */}
                <div 
                  onClick={() => setStartupPage('home')}
                  className={`
                     rounded-2xl border-2 p-6 cursor-pointer transition-all relative
                     ${startupPage === 'home' ? 'border-[#0be27d] bg-[#f0fdf4]' : 'border-slate-200 bg-white hover:border-slate-300'}
                  `}
                >
                   {startupPage === 'home' && (
                      <div className="absolute top-4 right-4 text-[#0be27d]">
                         <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                           <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                         </svg>
                      </div>
                   )}
                   <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${startupPage === 'home' ? 'bg-[#0be27d]/10 text-[#0be27d]' : 'bg-slate-100 text-slate-500'}`}>
                      {/* Using Home icon */}
                      <Image 
                        src="/assets/dashboard_icons/home.svg" 
                        alt="Home" 
                        width={24} 
                        height={24} 
                        className={`w-6 h-6 ${startupPage === 'home' ? '' : 'grayscale opacity-60'}`}
                      />
                   </div>
                   <h3 className="text-base font-bold text-[#0f172a] mb-1">Home</h3>
                   <p className="text-xs text-[#64748b]">Jump straight into dashboard.</p>
                </div>

                {/* Content Scheduler */}
                <div 
                  onClick={() => setStartupPage('scheduler')}
                  className={`
                     rounded-2xl border-2 p-6 cursor-pointer transition-all relative
                     ${startupPage === 'scheduler' ? 'border-[#0be27d] bg-[#f0fdf4]' : 'border-slate-200 bg-white hover:border-slate-300'}
                  `}
                >
                   {startupPage === 'scheduler' && (
                      <div className="absolute top-4 right-4 text-[#0be27d]">
                         <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                           <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                         </svg>
                      </div>
                   )}
                   <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${startupPage === 'scheduler' ? 'bg-[#0be27d]/10 text-[#0be27d]' : 'bg-slate-100 text-slate-500'}`}>
                      {/* Using Calendar icon */}
                      <Image 
                        src="/assets/dashboard_icons/calender.svg" 
                        alt="Scheduler" 
                        width={24} 
                        height={24} 
                        className={`w-6 h-6 ${startupPage === 'scheduler' ? '' : 'grayscale opacity-60'}`}
                      />
                   </div>
                   <h3 className="text-base font-bold text-[#0f172a] mb-1">Content Scheduler</h3>
                   <p className="text-xs text-[#64748b]">Review your upcoming queue.</p>
                </div>
             </div>
          </section>

          {/* Accessibility */}
          <section>
             <h2 className="text-lg font-bold text-[#0f172a] mb-6">Accessibility</h2>
             <div className="space-y-6 max-w-2xl">
                {/* High Contrast */}
                <div className="flex items-center justify-between">
                   <div>
                      <h3 className="text-sm font-bold text-[#0f172a] mb-0.5">High Contrast</h3>
                      <p className="text-xs text-[#64748b]">Better visibility for UI elements.</p>
                   </div>
                   <button 
                      onClick={() => handleAccessibilityToggle('highContrast')}
                      className={`w-12 h-7 rounded-full transition-colors relative focus:outline-none ${accessibility.highContrast ? 'bg-[#0be27d]' : 'bg-slate-200'}`}
                   >
                      <span className={`absolute top-1 left-1 bg-white w-5 h-5 rounded-full shadow-sm transition-transform ${accessibility.highContrast ? 'translate-x-5' : 'translate-x-0'}`}></span>
                   </button>
                </div>

                {/* Reduced Motion */}
                <div className="flex items-center justify-between">
                   <div>
                      <h3 className="text-sm font-bold text-[#0f172a] mb-0.5">Reduced Motion</h3>
                      <p className="text-xs text-[#64748b]">Minimize non-essential movement.</p>
                   </div>
                   <button 
                      onClick={() => handleAccessibilityToggle('reducedMotion')}
                      className={`w-12 h-7 rounded-full transition-colors relative focus:outline-none ${accessibility.reducedMotion ? 'bg-[#0be27d]' : 'bg-slate-200'}`}
                   >
                      <span className={`absolute top-1 left-1 bg-white w-5 h-5 rounded-full shadow-sm transition-transform ${accessibility.reducedMotion ? 'translate-x-5' : 'translate-x-0'}`}></span>
                   </button>
                </div>
             </div>
          </section>
          
          {/* Footer Actions */}
          <div className="flex justify-end items-center gap-6 pt-8 mt-12 mb-8">
             <button className="text-sm font-bold text-[#64748b] hover:text-[#0f172a] transition-colors">
                Cancel
             </button>
             <button className="h-[46px] px-8 bg-[#0be27d] hover:bg-[#09c26b] text-white rounded-xl text-sm font-bold shadow-sm transition-all active:scale-95">
                Save Preferences
             </button>
          </div>
        </div>
      </div>
    </SettingsLayout>
  );
}
