'use client';

import { useState } from 'react';
import SettingsLayout from '@/components/settings/SettingsLayout';
import Image from 'next/image';

export default function WorkspaceSwitcherPage() {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <SettingsLayout>
      <div className="w-full max-w-[1000px] font-inter pb-20">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6 text-xs font-medium tracking-[0.6px] text-slate-400">
          <span>Settings</span>
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6"/>
          </svg>
          <span className="text-[#0f172a] font-bold">Workspace Switcher</span>
        </div>

        {/* Main Content Card */}
        <div className="bg-white rounded-[20px] p-8 shadow-[0_2px_4px_rgba(0,0,0,0.02)] mb-8">
           {/* Header Section */}
           <div className="flex justify-between items-start mb-8">
              <div>
                 <h1 className="text-[32px] font-bold text-[#0f172a] tracking-[-0.02em] mb-2">Workspaces</h1>
                 <p className="text-base text-[#64748b]">Manage and switch between your brand environments.</p>
              </div>
              <button className="h-[46px] px-6 bg-[#0be27d] hover:bg-[#09c26b] text-white rounded-xl text-sm font-bold shadow-sm transition-all active:scale-95 flex items-center gap-2">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                 </svg>
                 Create Workspace
              </button>
           </div>

           {/* Controls Section */}
           <div className="flex justify-between items-center mb-8">
              {/* Tabs */}
              <div className="bg-slate-100 p-1 rounded-lg flex">
                 {['All', 'Active', 'Archived'].map((tab) => (
                    <button
                       key={tab}
                       onClick={() => setActiveTab(tab)}
                       className={`h-[34px] px-6 rounded-md text-sm font-bold transition-all ${
                          activeTab === tab 
                             ? 'bg-white text-[#0f172a] shadow-sm' 
                             : 'text-[#64748b] hover:text-[#0f172a]'
                       }`}
                    >
                       {tab}
                    </button>
                 ))}
              </div>

              {/* Search */}
              <div className="relative w-[320px]">
                 <input 
                    type="text" 
                    placeholder="Search workspaces..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-[46px] pl-11 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-[#0f172a] placeholder:text-slate-400 focus:outline-none focus:border-[#0be27d] transition-all"
                 />
                 <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                       <circle cx="11" cy="11" r="8"></circle>
                       <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                 </div>
              </div>
           </div>

           {/* Grid Layout */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Card 1: Active Workspace */}
              <div className="relative border-2 border-[#0be27d] rounded-2xl p-6 bg-white">
                 {/* Active Badge */}
                 <div className="absolute -top-3 right-6 bg-[#0be27d] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    Active Now
                 </div>

                 <div className="flex items-start justify-between mb-8">
                    <div className="flex gap-4">
                       <div className="w-12 h-12 bg-[#0be27d] rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-sm">
                          MT
                       </div>
                       <div>
                          <h3 className="text-lg font-bold text-[#0f172a] mb-1">Marketing Team A</h3>
                          <p className="text-xs text-[#94a3b8] font-medium">Created Jan 12, 2024</p>
                       </div>
                    </div>
                    <button className="text-slate-400 hover:text-[#0f172a]">
                       <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <circle cx="12" cy="5" r="2" />
                          <circle cx="12" cy="12" r="2" />
                          <circle cx="12" cy="19" r="2" />
                       </svg>
                    </button>
                 </div>

                 <div className="flex gap-12 mb-8">
                    <div>
                       <p className="text-[10px] font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Social Accounts</p>
                       <div className="flex items-center gap-1.5 text-sm font-bold text-[#0f172a]">
                          <div className="w-4 h-4 rounded-full bg-[#0be27d] flex items-center justify-center text-white p-0.5">
                             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                             </svg>
                          </div>
                          12 Linked
                       </div>
                    </div>
                    <div>
                       <p className="text-[10px] font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Team Size</p>
                       <p className="text-sm font-bold text-[#0f172a]">8 Members</p>
                    </div>
                 </div>

                 <div className="flex gap-3">
                    <button disabled className="flex-1 h-[46px] bg-slate-50 text-slate-400 rounded-xl text-sm font-bold cursor-not-allowed">
                       Current Workspace
                    </button>
                    <button className="w-[46px] h-[46px] flex items-center justify-center border border-slate-200 rounded-xl text-slate-400 hover:text-[#0f172a] hover:bg-slate-50 transition-colors">
                       <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.18-.08a2 2 0 0 0-2.21.45l-.31.31a2 2 0 0 0-.45 2.21l.08.18a2 2 0 0 1 0 2l-.25.43a2 2 0 0 1-1.73 1h-.18a2 2 0 0 0-2 2v.44a2 2 0 0 0 2 2h.18a2 2 0 0 1 1 1.73l.25.43a2 2 0 0 1 0 2l-.08.18a2 2 0 0 0 .45 2.21l.31.31a2 2 0 0 0 2.21-.45l.18-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73v.18a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.18.08a2 2 0 0 0 2.21-.45l.31-.31a2 2 0 0 0-.45-2.21l-.08-.18a2 2 0 0 1 0-2l.25-.43a2 2 0 0 1 1.73-1h.18a2 2 0 0 0 2-2v-.44a2 2 0 0 0-2-2h-.18a2 2 0 0 1-1-1.73l-.25-.43a2 2 0 0 1 0-2l.08-.18a2 2 0 0 0-.45-2.21l-.31-.31a2 2 0 0 0-2.21.45l-.18.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
                          <circle cx="12" cy="12" r="3"></circle>
                       </svg>
                    </button>
                 </div>
              </div>

              {/* Card 2: Socialfly Creative */}
              <div className="border border-slate-200 rounded-2xl p-6 bg-white hover:border-slate-300 transition-colors">
                 <div className="flex items-start justify-between mb-8">
                    <div className="flex gap-4">
                       <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500 font-bold text-lg">
                          SC
                       </div>
                       <div>
                          <h3 className="text-lg font-bold text-[#0f172a] mb-1">Socialfly Creative</h3>
                          <p className="text-xs text-[#94a3b8] font-medium">Created Mar 05, 2024</p>
                       </div>
                    </div>
                    <button className="text-slate-400 hover:text-[#0f172a]">
                       <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <circle cx="12" cy="5" r="2" />
                          <circle cx="12" cy="12" r="2" />
                          <circle cx="12" cy="19" r="2" />
                       </svg>
                    </button>
                 </div>

                 <div className="flex gap-12 mb-8">
                    <div>
                       <p className="text-[10px] font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Social Accounts</p>
                       <p className="text-sm font-bold text-[#0f172a]">4 Linked</p>
                    </div>
                    <div>
                       <p className="text-[10px] font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Team Size</p>
                       <p className="text-sm font-bold text-[#0f172a]">3 Members</p>
                    </div>
                 </div>

                 <div className="flex gap-3">
                    <button className="flex-1 h-[46px] bg-[#0f172a] hover:bg-[#1e293b] text-white rounded-xl text-sm font-bold transition-colors">
                       Switch to Workspace
                    </button>
                    <button className="w-[46px] h-[46px] flex items-center justify-center border border-slate-200 rounded-xl text-slate-400 hover:text-[#0f172a] hover:bg-slate-50 transition-colors">
                       <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.18-.08a2 2 0 0 0-2.21.45l-.31.31a2 2 0 0 0-.45 2.21l.08.18a2 2 0 0 1 0 2l-.25.43a2 2 0 0 1-1.73 1h-.18a2 2 0 0 0-2 2v.44a2 2 0 0 0 2 2h.18a2 2 0 0 1 1 1.73l.25.43a2 2 0 0 1 0 2l-.08.18a2 2 0 0 0 .45 2.21l.31.31a2 2 0 0 0 2.21-.45l.18-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73v.18a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.18.08a2 2 0 0 0 2.21-.45l.31-.31a2 2 0 0 0-.45-2.21l-.08-.18a2 2 0 0 1 0-2l.25-.43a2 2 0 0 1 1.73-1h.18a2 2 0 0 0 2-2v-.44a2 2 0 0 0-2-2h-.18a2 2 0 0 1-1-1.73l-.25-.43a2 2 0 0 1 0-2l.08-.18a2 2 0 0 0-.45-2.21l-.31-.31a2 2 0 0 0-2.21.45l-.18.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
                          <circle cx="12" cy="12" r="3"></circle>
                       </svg>
                    </button>
                 </div>
              </div>

              {/* Card 3: Project Jigsaw */}
              <div className="border border-slate-200 rounded-2xl p-6 bg-white hover:border-slate-300 transition-colors">
                 <div className="flex items-start justify-between mb-8">
                    <div className="flex gap-4">
                       <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500 font-bold text-lg">
                          PJ
                       </div>
                       <div>
                          <h3 className="text-lg font-bold text-[#0f172a] mb-1">Project Jigsaw</h3>
                          <p className="text-xs text-[#94a3b8] font-medium">Created Oct 20, 2023</p>
                       </div>
                    </div>
                    <button className="text-slate-400 hover:text-[#0f172a]">
                       <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <circle cx="12" cy="5" r="2" />
                          <circle cx="12" cy="12" r="2" />
                          <circle cx="12" cy="19" r="2" />
                       </svg>
                    </button>
                 </div>

                 <div className="flex gap-12 mb-8">
                    <div>
                       <p className="text-[10px] font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Social Accounts</p>
                       <p className="text-sm font-bold text-[#0f172a]">21 Linked</p>
                    </div>
                    <div>
                       <p className="text-[10px] font-bold text-[#94a3b8] uppercase tracking-wider mb-2">Team Size</p>
                       <p className="text-sm font-bold text-[#0f172a]">15 Members</p>
                    </div>
                 </div>

                 <div className="flex gap-3">
                    <button className="flex-1 h-[46px] bg-[#0f172a] hover:bg-[#1e293b] text-white rounded-xl text-sm font-bold transition-colors">
                       Switch to Workspace
                    </button>
                    <button className="w-[46px] h-[46px] flex items-center justify-center border border-slate-200 rounded-xl text-slate-400 hover:text-[#0f172a] hover:bg-slate-50 transition-colors">
                       <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.18-.08a2 2 0 0 0-2.21.45l-.31.31a2 2 0 0 0-.45 2.21l.08.18a2 2 0 0 1 0 2l-.25.43a2 2 0 0 1-1.73 1h-.18a2 2 0 0 0-2 2v.44a2 2 0 0 0 2 2h.18a2 2 0 0 1 1 1.73l.25.43a2 2 0 0 1 0 2l-.08.18a2 2 0 0 0 .45 2.21l.31.31a2 2 0 0 0 2.21-.45l.18-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73v.18a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.18.08a2 2 0 0 0 2.21-.45l.31-.31a2 2 0 0 0-.45-2.21l-.08-.18a2 2 0 0 1 0-2l.25-.43a2 2 0 0 1 1.73-1h.18a2 2 0 0 0 2-2v-.44a2 2 0 0 0-2-2h-.18a2 2 0 0 1-1-1.73l-.25-.43a2 2 0 0 1 0-2l.08-.18a2 2 0 0 0-.45-2.21l-.31-.31a2 2 0 0 0-2.21.45l-.18.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
                          <circle cx="12" cy="12" r="3"></circle>
                       </svg>
                    </button>
                 </div>
              </div>

              {/* Card 4: Add Workspace */}
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 bg-slate-50 flex flex-col items-center justify-center text-center h-full min-h-[250px] hover:bg-slate-100 hover:border-slate-300 transition-colors cursor-pointer group">
                 <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                       <line x1="12" y1="5" x2="12" y2="19"></line>
                       <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                 </div>
                 <h3 className="text-lg font-bold text-[#0f172a] mb-2">Add Workspace</h3>
                 <p className="text-xs text-[#64748b] max-w-[200px]">Create a new environment for another client or brand.</p>
              </div>
           </div>
        </div>

        {/* Footer Info Card */}
        <div className="bg-white rounded-[20px] p-6 shadow-[0_2px_4px_rgba(0,0,0,0.02)] flex items-center justify-between">
           <div className="flex items-center gap-4">
              <div className="w-12 h-12 flex items-center justify-center shrink-0">
                 <Image 
                    src="/assets/account_settings/question.svg" 
                    alt="Info" 
                    width={48} 
                    height={48}
                 />
              </div>
              <div>
                 <h3 className="text-base font-bold text-[#0f172a] mb-1">Workspace Limits</h3>
                 <p className="text-sm text-[#64748b]">
                    You&apos;ve used 3 of 10 available workspaces on your Enterprise plan. Need more? <a href="#" className="text-[#0be27d] hover:underline font-bold">Contact Support</a>
                 </p>
              </div>
           </div>
           <button className="text-sm font-bold text-[#0f172a] hover:text-[#0be27d] transition-colors">
              Manage Quotas
           </button>
        </div>
      </div>
    </SettingsLayout>
  );
}
