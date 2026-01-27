'use client';

import { useState } from 'react';
import SettingsLayout from '@/components/settings/SettingsLayout';
import Image from 'next/image';

export default function SecurityPage() {
  const [is2FAEnabled, setIs2FAEnabled] = useState(true);

  return (
    <SettingsLayout>
      <div className="w-full max-w-[800px] font-inter pb-20">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6 text-xs font-medium tracking-[0.6px] text-slate-400">
          <span>Settings</span>
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6"/>
          </svg>
          <span className="text-[#0f172a] font-bold">Security</span>
        </div>

        <div className="mb-10">
          <h1 className="text-[32px] font-bold text-[#0f172a] tracking-[-0.02em] mb-2">Security Settings</h1>
          <p className="text-base text-[#64748b]">Secure your account with multi-factor authentication and session monitoring.</p>
        </div>

        {/* Change Password Section */}
        <div className="mb-10">
          <h2 className="text-xl font-bold text-[#0f172a] mb-1">Change Password</h2>
          <p className="text-sm text-[#64748b] mb-6">Keep your account safe by updating your password regularly.</p>

          <div className="space-y-6">
            <div className="w-full md:w-[500px]">
              <label className="block text-sm font-bold text-[#0f172a] mb-2">Current Password</label>
              <input 
                type="password" 
                defaultValue="password123"
                className="w-full h-[46px] px-4 bg-white border border-slate-200 rounded-xl text-sm text-[#0f172a] focus:outline-none focus:border-[#0be27d] transition-all"
              />
            </div>

            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <label className="block text-sm font-bold text-[#0f172a] mb-2">New Password</label>
                <input 
                  type="text" 
                  placeholder="Min. 8 characters"
                  className="w-full h-[46px] px-4 bg-white border border-slate-200 rounded-xl text-sm text-[#0f172a] placeholder:text-slate-400 focus:outline-none focus:border-[#0be27d] transition-all"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-bold text-[#0f172a] mb-2">Confirm New Password</label>
                <input 
                  type="text" 
                  placeholder="Re-type password"
                  className="w-full h-[46px] px-4 bg-white border border-slate-200 rounded-xl text-sm text-[#0f172a] placeholder:text-slate-400 focus:outline-none focus:border-[#0be27d] transition-all"
                />
              </div>
            </div>

            <button className="h-[46px] px-8 bg-[#0be27d] hover:bg-[#09c26b] text-white rounded-xl text-sm font-bold shadow-sm transition-all active:scale-95">
              Update Password
            </button>
          </div>
        </div>

        {/* 2FA Section */}
        <div className="bg-white rounded-[20px] p-8 shadow-[0_2px_4px_rgba(0,0,0,0.02)] mb-8 relative overflow-hidden">
          <div className="flex justify-between items-start">
             <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#0be27d] rounded-xl flex items-center justify-center shrink-0 text-white">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                    <line x1="12" y1="18" x2="12.01" y2="18"></line>
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#0f172a] mb-2">Two-Factor Authentication (2FA)</h3>
                  <p className="text-sm text-[#64748b] max-w-lg mb-4">
                    Add an extra layer of security. We&apos;ll ask for a code when you log in on a new device.
                  </p>
                  
                  {/* Warning Badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#fff7ed] rounded-full border border-[#ffedd5] mb-4">
                     <Image 
                        src="/assets/account_settings/caution.svg"
                        alt="Caution"
                        width={14}
                        height={14}
                     />
                     <span className="text-xs font-bold text-[#ea580c]">Currently Disabled</span>
                  </div>

                  <div>
                     <button className="flex items-center gap-2 text-sm font-bold text-[#0f172a] hover:text-[#0be27d] transition-colors">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                           <circle cx="12" cy="12" r="3"></circle>
                           <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                        </svg>
                        Setup authenticator app
                     </button>
                  </div>
                </div>
             </div>

             {/* Toggle Switch */}
             <div 
                className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${is2FAEnabled ? 'bg-[#0be27d]' : 'bg-slate-200'}`}
                onClick={() => setIs2FAEnabled(!is2FAEnabled)}
              >
                <div 
                  className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${is2FAEnabled ? 'translate-x-6' : 'translate-x-0'}`}
                />
              </div>
          </div>
        </div>

        {/* Active Sessions */}
        <div className="bg-white rounded-[20px] p-8 shadow-[0_2px_4px_rgba(0,0,0,0.02)] mb-8">
           <div className="flex justify-between items-start mb-8">
              <div>
                 <h3 className="text-lg font-bold text-[#0f172a] mb-1">Active Sessions</h3>
                 <p className="text-sm text-[#64748b]">Devices that are currently logged into your account.</p>
              </div>
              <button className="text-xs font-bold text-[#ef4444] hover:text-[#dc2626]">
                 Log out all other sessions
              </button>
           </div>

           <div className="space-y-6">
              {/* Session 1 */}
              <div className="flex items-center justify-between">
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500">
                       <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                          <line x1="8" y1="21" x2="16" y2="21"></line>
                          <line x1="12" y1="17" x2="12" y2="21"></line>
                       </svg>
                    </div>
                    <div>
                       <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-bold text-[#0f172a]">Chrome on MacOS</span>
                          <span className="px-2 py-0.5 bg-[#dcfce7] text-[#16a34a] text-[10px] font-bold rounded uppercase tracking-wide">Current</span>
                       </div>
                       <p className="text-xs text-[#64748b]">San Francisco, USA • 192.168.1.1</p>
                    </div>
                 </div>
                 <span className="text-xs font-medium text-[#94a3b8]">Active now</span>
              </div>

              {/* Session 2 */}
              <div className="flex items-center justify-between">
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500">
                       <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                          <line x1="12" y1="18" x2="12.01" y2="18"></line>
                       </svg>
                    </div>
                    <div>
                       <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-bold text-[#0f172a]">Socialflyai App on iPhone 14</span>
                       </div>
                       <p className="text-xs text-[#64748b]">New York, USA • 172.16.254.1</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4">
                    <span className="text-xs font-medium text-[#94a3b8]">2 hours ago</span>
                    <button className="text-slate-400 hover:text-[#0f172a]">
                       <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                          <polyline points="16 17 21 12 16 7"></polyline>
                          <line x1="21" y1="12" x2="9" y2="12"></line>
                       </svg>
                    </button>
                 </div>
              </div>
           </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-[#fef2f2] rounded-[20px] p-8">
           <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                 <h3 className="text-lg font-bold text-[#ef4444] mb-2">Danger Zone</h3>
                 <p className="text-sm text-[#475569] max-w-lg">
                    Permanently delete your account and all associated data. This action is irreversible.
                 </p>
              </div>
              <button className="px-5 py-2.5 bg-[#dc2626] hover:bg-[#b91c1c] text-white rounded-lg text-sm font-bold transition-colors shadow-sm whitespace-nowrap">
                 Deactivate Account
              </button>
           </div>
        </div>

      </div>
    </SettingsLayout>
  );
}
