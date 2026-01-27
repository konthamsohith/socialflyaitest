'use client';

import Image from 'next/image';
import SettingsLayout from '@/components/settings/SettingsLayout';

export default function AccountSettingsPage() {
  return (
    <SettingsLayout title="Account Settings">
      <div className="w-full max-w-[900px]">
        {/* Page Header */}
        <div className="mb-8 font-inter">
          <h1 className="text-[30px] font-bold text-[#111813] tracking-[-0.75px] mb-2">Account Settings</h1>
          <p className="text-base text-[#61896f]">Update your language, timezone, and primary contact information.</p>
        </div>

        {/* General Settings Section */}
        <section className="bg-white rounded-xl border-2 border-[#f0f0f0] mb-8 overflow-hidden font-inter">
          <div className="px-6 py-8 border-b border-[#f0f0f0]">
            <h2 className="text-lg font-bold text-[#111813] mb-1">General Settings</h2>
            <p className="text-sm text-[#61896f]">Configure your localization preferences.</p>
          </div>
          
          <div className="p-6">
            {/* Language & Timezone Row */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-bold text-[#111813] mb-2.5">Language</label>
                <div className="relative">
                  <div className="w-full h-12 px-4 rounded-lg bg-[#f9fafb] border-2 border-[#f0f0f0] flex items-center text-[#111813] font-normal">
                    English
                  </div>
                  {/* Dropdown arrow could go here */}
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-[#111813] mb-2.5">Timezone</label>
                <div className="relative">
                   <div className="w-full h-12 px-4 rounded-lg bg-[#f9fafb] border-2 border-[#f0f0f0] flex items-center text-[#111813] font-normal">
                    India
                   </div>
                </div>
              </div>
            </div>

            {/* Date Format Row */}
            <div>
              <label className="block text-sm font-bold text-[#111813] mb-4">Date Format</label>
              <div className="flex gap-4">
                <button className="h-10 px-4 rounded-lg bg-[#13ec5b]/10 border border-[#13ec5b] text-[#111813] text-sm font-medium">
                  MM/DD/YYYY
                </button>
                <button className="h-10 px-4 rounded-lg hover:bg-slate-50 text-[#61896f] text-sm font-medium transition-colors">
                  DD/MM/YYYY
                </button>
                <button className="h-10 px-4 rounded-lg hover:bg-slate-50 text-[#61896f] text-sm font-medium transition-colors">
                  YYYY-MM-DD
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Information Section */}
        <section className="bg-white rounded-xl border-2 border-[#f0f0f0] mb-8 overflow-hidden font-inter">
          <div className="px-6 py-8 border-b border-[#f0f0f0]">
            <h2 className="text-lg font-bold text-[#111813] mb-1">Contact Information</h2>
            <p className="text-sm text-[#61896f]">Keep your contact details up to date for security notifications.</p>
          </div>

          <div className="p-6">
            {/* Avatar & Basic Info */}
            <div className="flex gap-8 mb-8">
              {/* Avatar Uploader */}
              <div className="relative w-24 h-24 shrink-0">
                <div className="w-24 h-24 rounded-full overflow-hidden bg-slate-200">
                    <Image 
                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=96&h=96&fit=crop&crop=faces"
                        alt="Profile"
                        width={96}
                        height={96}
                        className="object-cover"
                    />
                </div>
                <button className="absolute bottom-0 right-0 hover:opacity-90 transition-opacity">
                   <Image
                     src="/assets/account_settings/edit.svg"
                     alt="Edit"
                     width={44}
                     height={44}
                     className="w-11 h-11"
                   />
                </button>
              </div>

              {/* Name & Email Fields */}
              <div className="flex-1 grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-[#111813] mb-2.5">Full Name</label>
                  <input 
                    type="text" 
                    defaultValue="Alex Rivera"
                    className="w-full h-12 px-4 rounded-lg bg-[#f9fafb] text-[#111813] focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2.5">
                    <label className="block text-sm font-bold text-[#111813]">Email Address</label>
                    <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#13ec5b]/10">
                      <Image 
                         src="/assets/account_settings/verified.svg" 
                         alt="Verified" 
                         width={14} 
                         height={14}
                         className="w-3.5 h-3.5"
                      />
                      <span className="text-[12px] font-bold text-[#13ec5b] uppercase">Verified</span>
                    </div>
                  </div>
                  <input 
                    type="email" 
                    defaultValue="alex.rivera@socialflyai.com"
                    className="w-full h-12 px-4 rounded-lg bg-[#f9fafb] text-[#61896f] focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>
            </div>

            {/* Phone & Location */}
            <div className="grid grid-cols-2 gap-6 mb-8">
               <div>
                  <label className="block text-sm font-bold text-[#111813] mb-2.5">Phone Number</label>
                  <div className="relative">
                     <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#61896f] text-sm">+1</span>
                     <input 
                        type="text" 
                        defaultValue="(555) 000-0000"
                        className="w-full h-12 pl-10 pr-4 rounded-lg bg-[#f9fafb] text-[#111813] opacity-60 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-primary/20"
                     />
                  </div>
               </div>
               <div>
                  <label className="block text-sm font-bold text-[#111813] mb-2.5">Location</label>
                  <input 
                    type="text" 
                    placeholder="e.g. San Francisco, CA"
                    className="w-full h-12 px-4 rounded-lg bg-[#f9fafb] text-[#111813] placeholder:text-[#111813]/60 focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
               </div>
            </div>

            {/* Bio */}
            <div>
               <div className="flex justify-between items-center mb-2.5">
                  <label className="block text-sm font-bold text-[#111813]">Bio</label>
                  <span className="text-xs text-[#61896f]">120/160</span>
               </div>
               <textarea 
                  defaultValue="Digital storyteller focused on building communities. Currently managing brand presence at Socialflyai."
                  className="w-full h-32 p-4 rounded-lg bg-white border-2 border-[#f0f0f0] text-base text-[#111813] resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
               />
               <p className="mt-2 text-xs text-[#61896f]">Describe yourself in a few sentences. This will be visible on your public profile.</p>
            </div>
          </div>
        </section>

        {/* Action Buttons */}
        <div className="flex justify-end items-center gap-4 mt-8 pb-12">
           <button className="px-6 py-2.5 rounded-lg text-sm font-bold text-[#61896f] hover:bg-slate-50 transition-colors">
              Cancel
           </button>
           <button className="px-8 py-2.5 rounded-lg bg-primary hover:bg-primary-dark text-white text-sm font-bold shadow-sm flex items-center gap-2 transition-colors">
              <Image 
                 src="/assets/account_settings/save_changes.svg" 
                 alt="Save" 
                 width={20} 
                 height={20}
                 className="w-5 h-5 invert brightness-0 saturate-100 filter-white"
                 style={{ filter: 'brightness(0) invert(1)' }}
              />
              Save Changes
           </button>
        </div>
      </div>
    </SettingsLayout>
  );
}
