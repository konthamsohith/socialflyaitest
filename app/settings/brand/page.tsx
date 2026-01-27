'use client';

import Image from 'next/image';
import SettingsLayout from '@/components/settings/SettingsLayout';

export default function BrandSettingsPage() {
  return (
    <SettingsLayout>
      <div className="w-full max-w-[900px] font-inter pb-20">
        {/* Page Header */}
        <div className="mb-10 relative">
          <div className="flex items-center gap-2 mb-2 text-xs font-medium tracking-[0.6px]">
            <span className="text-slate-400">SETTINGS</span>
            <svg className="w-4 h-4 text-slate-300" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
            </svg>
            <span className="text-[#0f172a] uppercase">Brand Identity</span>
            <br />
            <br />
          </div>
          
          <div className="flex justify-between items-start">
            <div className="max-w-[520px]">
              <h1 className="text-[30px] font-bold text-[#0f172a] tracking-[-0.75px] mb-2 leading-9">Brand Identity</h1>
              <p className="text-base text-[#64748b] leading-5">
                Configure your visual assets and fine-tune your brand's AI persona.
              </p>
            </div>
            <button className="h-[38px] px-4 bg-white rounded-lg border border-[#e2e8f0] text-sm font-bold text-[#475569] shadow-sm hover:bg-slate-50 transition-colors">
              Preview Profiles
            </button>
          </div>
        </div>

        <div className="space-y-10">
          {/* Visual Assets Section */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <h2 className="text-lg font-bold text-[#0f172a] mb-2">Visual Assets</h2>
              <p className="text-sm text-[#64748b] leading-5">
                Logo and color preferences for generated content and reports.
              </p>
            </div>
            
            <div className="md:col-span-2 grid grid-cols-2 gap-6">
              {/* Brand Logo */}
              <div>
                <h3 className="text-sm font-bold text-[#334155] mb-2.5">Brand Logo</h3>
                <div className="h-[168px] bg-white border-2 border-[#e2e8f0] border-dashed rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors">
                  <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-3">
                    <svg className="w-6 h-6 text-slate-400" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-5-7l-3 3.72L9 13l-3 4h12l-4-5z"/>
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-[#475569] mb-1">Upload logo</span>
                  <span className="text-[11px] text-[#94a3b8]">SVG, PNG (Max 5MB)</span>
                </div>
              </div>

              {/* Primary Colors */}
              <div>
                <h3 className="text-sm font-bold text-[#334155] mb-2.5">Primary Colors</h3>
                <div className="space-y-3">
                  {/* Color 1 */}
                  <div className="h-[60px] bg-white border-2 border-[#f0f0f0] rounded-xl flex items-center px-3 gap-3 shadow-sm">
                    <div className="w-8 h-8 rounded bg-[#13ec5b] shrink-0"></div>
                    <div className="flex-1">
                      <div className="text-[10px] text-[#94a3b8] font-bold tracking-tight uppercase">Brand Green</div>
                      <div className="text-sm text-[#334155] font-bold">#13EC5B</div>
                    </div>
                    <button className="p-2 opacity-50 hover:opacity-100">
                      <Image src="/assets/account_settings/edit.svg" alt="Edit" width={20} height={20} />
                    </button>
                  </div>
                  {/* Color 2 */}
                  <div className="h-[60px] bg-white border-2 border-[#f0f0f0] rounded-xl flex items-center px-3 gap-3 shadow-sm">
                    <div className="w-8 h-8 rounded bg-[#102216] shrink-0"></div>
                    <div className="flex-1">
                      <div className="text-[10px] text-[#94a3b8] font-bold tracking-tight uppercase">Secondary</div>
                      <div className="text-sm text-[#334155] font-bold">#102216</div>
                    </div>
                    <button className="p-2 opacity-50 hover:opacity-100">
                      <Image src="/assets/account_settings/edit.svg" alt="Edit" width={20} height={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* AI Voice & Persona Section */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-slate-100">
            <div className="md:col-span-1">
              <h2 className="text-lg font-bold text-[#0f172a] mb-2">AI Voice & Persona</h2>
              <p className="text-sm text-[#64748b] leading-5 mb-6">
                Define how the AI represents your brand in captions and interactions.
              </p>
              
              <div className="bg-[#13ec5b]/5 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[#334155] text-xs font-bold">Training Tip</span>
                  {/* Bulb Icon Placeholder */}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#fbbf24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z"/>
                  </svg>
                </div>
                <p className="text-[11px] text-[#475569] leading-[18px]">
                  Be specific about your audience and avoid generic marketing terms for better results.
                </p>
              </div>
            </div>

            <div className="md:col-span-2 space-y-6">
              {/* Brand Personality */}
              <div>
                <h3 className="text-sm font-bold text-[#334155] mb-2.5">Brand Personality & Mission</h3>
                <textarea 
                  className="w-full h-[160px] bg-white border-2 border-[#f0f0f0] rounded-xl p-4 text-sm text-[#334155] placeholder:text-[#334155] focus:outline-none focus:border-[#13ec5b] resize-none"
                  defaultValue="We are a modern, tech-forward brand. Our mission is to democratize AI for content creators. Our tone is friendly yet professional..."
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-bold text-[#334155] mb-2.5">Core Target Audience</h3>
                  <input 
                    type="text" 
                    placeholder="e.g., Tech-savvy entrepreneurs" 
                    className="w-full h-[42px] px-4 bg-white border-2 border-[#f0f0f0] rounded-lg text-sm text-[#334155] placeholder:text-slate-400 focus:outline-none focus:border-[#13ec5b]"
                  />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#334155] mb-2.5">Default Tone</h3>
                  <input 
                    type="text" 
                    defaultValue="Playful & Energetic" 
                    className="w-full h-[42px] px-4 bg-white border-2 border-[#f0f0f0] rounded-lg text-sm text-[#334155] focus:outline-none focus:border-[#13ec5b]"
                  />
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#334155] mb-2.5">Negative Constraints (Keywords to avoid)</h3>
                <input 
                  type="text" 
                  defaultValue="Disruptive, synergy, game-changer, revolutionary" 
                  className="w-full h-[42px] px-4 bg-white border border-[#d6d4d4] rounded-lg text-sm text-[#334155] focus:outline-none focus:border-[#13ec5b]"
                />
              </div>
            </div>
          </section>

          {/* Social Profiles Section */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-slate-100">
            <div className="md:col-span-1">
              <h2 className="text-lg font-bold text-[#0f172a] mb-2">Social Profiles</h2>
              <p className="text-sm text-[#64748b] leading-5">
                Connect your handles to automatically reference them in generated posts.
              </p>
            </div>

            <div className="md:col-span-2">
              <div className="bg-[#f8fafc] rounded-xl p-6 space-y-4">
                {/* Twitter/X */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#0f172a] flex items-center justify-center overflow-hidden shrink-0">
                    <Image src="/assets/applogos/x.svg" alt="X" width={24} height={24} className="invert" />
                  </div>
                  <div className="flex-1">
                     <input 
                        type="text" 
                        defaultValue="@socialflyai_hq"
                        className="w-full h-[38px] px-4 rounded-lg border-none bg-white text-sm text-[#0f172a] placeholder:text-slate-400 focus:ring-1 focus:ring-[#13ec5b]"
                      />
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0">
                     <Image src="/assets/applogos/instagram.svg" alt="Instagram" width={40} height={40} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <input 
                        type="text" 
                        placeholder="Connect Instagram handle"
                        className="w-full h-[38px] px-4 rounded-lg border-none bg-white text-sm text-[#0f172a] placeholder:text-slate-400 focus:ring-1 focus:ring-[#13ec5b]"
                      />
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden shrink-0">
                     <Image src="/assets/applogos/linkedin.svg" alt="LinkedIn" width={40} height={40} />
                  </div>
                  <div className="flex-1">
                     <input 
                        type="text" 
                        defaultValue="linkedin.com/socialflyai"
                        className="w-full h-[38px] px-4 rounded-lg border-none bg-white text-sm text-[#0f172a] placeholder:text-slate-400 focus:ring-1 focus:ring-[#13ec5b]"
                      />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Footer Actions */}
        <div className="mt-12 flex justify-end gap-5">
           <button className="px-6 py-2.5 rounded-lg text-[#61896f] text-sm font-bold hover:bg-slate-50 transition-colors">
             Cancel
           </button>
           <button className="px-8 py-2.5 bg-[#0be27d] hover:bg-[#09c26b] text-white rounded-lg text-sm font-bold flex items-center gap-2 shadow-sm transition-colors">
              <Image src="/assets/account_settings/save_changes.svg" alt="Save" width={20} height={20} className="brightness-0 invert" />
              Save Changes
           </button>
        </div>
      </div>
    </SettingsLayout>
  );
}
