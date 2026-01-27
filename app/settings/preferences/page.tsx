'use client';

import { useState } from 'react';
import Image from 'next/image';
import SettingsLayout from '@/components/settings/SettingsLayout';

export default function PreferencesPage() {
  const [emailNotifications, setEmailNotifications] = useState({
    marketing: true,
    security: true,
    updates: false,
    newsletter: true
  });

  const [generalSettings, setGeneralSettings] = useState({
    language: 'English (US)',
    timezone: '(GMT-08:00) Pacific Time',
    dateFormat: 'MM/DD/YYYY'
  });

  const handleToggle = (key: keyof typeof emailNotifications) => {
    setEmailNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <SettingsLayout>
      <div className="w-full max-w-[900px] font-inter pb-20">
        {/* Page Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-2 text-xs font-bold tracking-[0.6px]">
            <span className="text-slate-400 uppercase">Settings</span>
            <svg className="w-4 h-4 text-slate-300" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
            </svg>
            <span className="text-[#0f172a] uppercase">Preferences</span>
          </div>
          
          <div className="max-w-[896px]">
            <h1 className="text-[30px] font-bold text-[#0f172a] tracking-[-0.75px] mb-2 leading-tight">Preferences</h1>
            <p className="text-base text-[#64748b] leading-6 font-normal">
              Manage your notification settings, language, and regional preferences.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {/* General Settings Section */}
          <section className="bg-white border border-slate-200 rounded-2xl shadow-[0_2px_4px_rgba(0,0,0,0.02)] overflow-hidden">
            <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h2 className="text-lg font-bold text-[#0f172a]">General Settings</h2>
                <p className="text-sm text-slate-500 mt-1">Configure your language and regional settings.</p>
              </div>
            </div>
            
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Language */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#334155]">Language</label>
                  <div className="relative">
                    <select 
                      value={generalSettings.language}
                      onChange={(e) => setGeneralSettings({...generalSettings, language: e.target.value})}
                      className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-[#0f172a] appearance-none focus:outline-none focus:ring-2 focus:ring-[#0be27d]/20 focus:border-[#0be27d] transition-all cursor-pointer"
                    >
                      <option>English (US)</option>
                      <option>English (UK)</option>
                      <option>Spanish</option>
                      <option>French</option>
                      <option>German</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Date Format */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#334155]">Date Format</label>
                  <div className="relative">
                    <select 
                      value={generalSettings.dateFormat}
                      onChange={(e) => setGeneralSettings({...generalSettings, dateFormat: e.target.value})}
                      className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-[#0f172a] appearance-none focus:outline-none focus:ring-2 focus:ring-[#0be27d]/20 focus:border-[#0be27d] transition-all cursor-pointer"
                    >
                      <option>MM/DD/YYYY</option>
                      <option>DD/MM/YYYY</option>
                      <option>YYYY-MM-DD</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Timezone */}
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-bold text-[#334155]">Time Zone</label>
                  <div className="relative">
                    <select 
                      value={generalSettings.timezone}
                      onChange={(e) => setGeneralSettings({...generalSettings, timezone: e.target.value})}
                      className="w-full h-11 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-[#0f172a] appearance-none focus:outline-none focus:ring-2 focus:ring-[#0be27d]/20 focus:border-[#0be27d] transition-all cursor-pointer"
                    >
                      <option>(GMT-08:00) Pacific Time (US & Canada)</option>
                      <option>(GMT-05:00) Eastern Time (US & Canada)</option>
                      <option>(GMT+00:00) London</option>
                      <option>(GMT+01:00) Paris</option>
                      <option>(GMT+09:00) Tokyo</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Notifications Section */}
          <section className="bg-white border border-slate-200 rounded-2xl shadow-[0_2px_4px_rgba(0,0,0,0.02)] overflow-hidden">
            <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h2 className="text-lg font-bold text-[#0f172a]">Email Notifications</h2>
                <p className="text-sm text-slate-500 mt-1">Choose what updates you want to receive via email.</p>
              </div>
            </div>
            
            <div className="divide-y divide-slate-100">
              <div className="p-8 flex items-start justify-between hover:bg-slate-50/50 transition-colors">
                <div>
                  <h3 className="text-base font-bold text-[#0f172a] mb-1">Weekly Performance Reports</h3>
                  <p className="text-sm text-slate-500">Get a summary of your social media performance every Monday.</p>
                </div>
                <button 
                  onClick={() => handleToggle('marketing')}
                  className={`w-12 h-7 rounded-full transition-colors relative focus:outline-none focus:ring-2 focus:ring-[#0be27d]/20 ${emailNotifications.marketing ? 'bg-[#0be27d]' : 'bg-slate-200'}`}
                >
                  <span className={`absolute top-1 left-1 bg-white w-5 h-5 rounded-full shadow-sm transition-transform ${emailNotifications.marketing ? 'translate-x-5' : 'translate-x-0'}`}></span>
                </button>
              </div>

              <div className="p-8 flex items-start justify-between hover:bg-slate-50/50 transition-colors">
                <div>
                  <h3 className="text-base font-bold text-[#0f172a] mb-1">Campaign Alerts</h3>
                  <p className="text-sm text-slate-500">Receive notifications when your scheduled posts are published or fail.</p>
                </div>
                <button 
                  onClick={() => handleToggle('updates')}
                  className={`w-12 h-7 rounded-full transition-colors relative focus:outline-none focus:ring-2 focus:ring-[#0be27d]/20 ${emailNotifications.updates ? 'bg-[#0be27d]' : 'bg-slate-200'}`}
                >
                  <span className={`absolute top-1 left-1 bg-white w-5 h-5 rounded-full shadow-sm transition-transform ${emailNotifications.updates ? 'translate-x-5' : 'translate-x-0'}`}></span>
                </button>
              </div>

              <div className="p-8 flex items-start justify-between hover:bg-slate-50/50 transition-colors">
                <div>
                  <h3 className="text-base font-bold text-[#0f172a] mb-1">Product Updates & News</h3>
                  <p className="text-sm text-slate-500">Stay informed about new features and improvements to SocialFly AI.</p>
                </div>
                <button 
                  onClick={() => handleToggle('newsletter')}
                  className={`w-12 h-7 rounded-full transition-colors relative focus:outline-none focus:ring-2 focus:ring-[#0be27d]/20 ${emailNotifications.newsletter ? 'bg-[#0be27d]' : 'bg-slate-200'}`}
                >
                  <span className={`absolute top-1 left-1 bg-white w-5 h-5 rounded-full shadow-sm transition-transform ${emailNotifications.newsletter ? 'translate-x-5' : 'translate-x-0'}`}></span>
                </button>
              </div>

              <div className="p-8 flex items-start justify-between hover:bg-slate-50/50 transition-colors">
                <div>
                  <h3 className="text-base font-bold text-[#0f172a] mb-1">Security Alerts</h3>
                  <p className="text-sm text-slate-500">Important notifications about your account security and authentication.</p>
                </div>
                <button 
                  onClick={() => handleToggle('security')}
                  className={`w-12 h-7 rounded-full transition-colors relative focus:outline-none focus:ring-2 focus:ring-[#0be27d]/20 ${emailNotifications.security ? 'bg-[#0be27d]' : 'bg-slate-200'}`}
                >
                  <span className={`absolute top-1 left-1 bg-white w-5 h-5 rounded-full shadow-sm transition-transform ${emailNotifications.security ? 'translate-x-5' : 'translate-x-0'}`}></span>
                </button>
              </div>
            </div>
          </section>

          {/* Save Action */}
          <div className="flex justify-end pt-4">
             <button className="h-[46px] px-8 bg-[#0be27d] hover:bg-[#09c26b] text-white rounded-xl text-[15px] font-bold shadow-sm hover:shadow active:scale-95 transition-all">
                Save Changes
             </button>
          </div>
        </div>
      </div>
    </SettingsLayout>
  );
}
