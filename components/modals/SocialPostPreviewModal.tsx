import { useState } from 'react';

interface SocialPostPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const connectedPlatforms = [
  { id: 'linkedin', name: 'LinkedIn', icon: 'linkedin.svg', grayIcon: 'gray_linkedin.svg' },
  { id: 'instagram', name: 'Instagram', icon: 'instagram.svg', grayIcon: 'gray_instagram.svg' },
  { id: 'x', name: 'X (Twitter)', icon: 'x.svg', grayIcon: 'gray_x.svg' },
  // { id: 'facebook', name: 'Facebook', icon: 'facebook.svg', grayIcon: 'gray_facebook.svg' },
];

export default function SocialPostPreviewModal({ isOpen, onClose }: SocialPostPreviewModalProps) {
  const [selectedPlatform, setSelectedPlatform] = useState('linkedin');
  const [deviceView, setDeviceView] = useState<'desktop' | 'mobile'>('desktop');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl w-full max-w-6xl h-[90vh] flex flex-col overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-8 py-5 border-b border-slate-100 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-[#0be27d]">
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Social Post Preview</h2>
              <p className="text-sm text-slate-500">Review how your post looks across platforms</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex overflow-hidden">
            
            {/* Left Column - Preview */}
            <div className="flex-1 bg-[#F8FAFC] p-10 flex items-center justify-center overflow-y-auto">
                <div className={`bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-300 ${deviceView === 'mobile' ? 'w-[375px]' : 'w-full max-w-[550px]'}`}>
                    
                    {/* Post Header */}
                    <div className="p-4 flex items-start justify-between">
                        <div className="flex gap-3">
                            <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center text-slate-400">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 text-sm">John Doe <span className="text-slate-400 font-normal text-xs">• 1st</span></h3>
                                <p className="text-xs text-slate-500">Founder & CEO at Socialflyai</p>
                                <p className="text-xs text-slate-400 flex items-center gap-1">
                                    Just now
                                    <span className="w-3 h-3 rounded-full bg-slate-300 block"></span> 
                                     {/* Globe Icon placeholder */}
                                     <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" className="text-slate-400"><path d="M8 1a7 7 0 1 0 7 7 7 7 0 0 0-7-7zM2.5 8a5.5 5.5 0 0 1 2.3-4.5h6.4A5.5 5.5 0 0 1 13.5 8M8 14a5.5 5.5 0 0 1-5.2-3.5h10.4A5.5 5.5 0 0 1 8 14z" /></svg>
                                </p>
                            </div>
                        </div>
                        <button className="text-slate-400 hover:text-slate-600">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
                        </button>
                    </div>

                    {/* Post Content */}
                    <div className="px-4 pb-3 space-y-3">
                        <p className="text-sm text-slate-800 font-semibold">5 Ways to Master Your Social Media Strategy in 2024 🚀</p>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            Most brands are still using 2022 tactics for a 2024 world. The secret isn't just "posting more"—it's about creating content that starts a conversation.
                        </p>
                        <p className="text-sm text-[#0be27d] font-medium pt-1">
                            #SocialMedia2024 #DigitalMarketing #ContentStrategy #AIContent
                        </p>
                    </div>

                    {/* Media Placeholder */}
                    <div className="w-full aspect-[4/3] bg-slate-100 flex items-center justify-center text-slate-300">
                         {/* Image Icon */}
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>
                    </div>

                    {/* Post Actions (LinkedIn style) */}
                    <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between text-slate-500">
                        <button className="flex items-center gap-2 hover:bg-slate-50 px-2 py-1 rounded transition-colors">
                             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
                             <span className="text-sm font-semibold">Like</span>
                        </button>
                        <button className="flex items-center gap-2 hover:bg-slate-50 px-2 py-1 rounded transition-colors">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                            <span className="text-sm font-semibold">Comment</span>
                        </button>
                        <button className="flex items-center gap-2 hover:bg-slate-50 px-2 py-1 rounded transition-colors">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
                            <span className="text-sm font-semibold">Share</span>
                        </button>
                    </div>

                </div>
            </div>

            {/* Right Column - Controls */}
            <div className="w-96 bg-white border-l border-slate-200 p-8 flex flex-col overflow-y-auto">
                
                {/* Platform Selection */}
                <div className="mb-8 pl-1">
                    <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-4">Select Platform</h3>
                    <div className={`grid gap-3 ${connectedPlatforms.length > 3 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                        {connectedPlatforms.map((platform) => (
                            <button
                                key={platform.id}
                                onClick={() => setSelectedPlatform(platform.id)}
                                className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${
                                    selectedPlatform === platform.id 
                                        ? 'bg-emerald-50 border-[#0be27d]' 
                                        : 'bg-slate-50 border-transparent hover:bg-slate-100'
                                }`}
                            >
                                <img 
                                    src={`/assets/applogos/${selectedPlatform === platform.id ? platform.icon : platform.grayIcon}`} 
                                    alt={platform.name} 
                                    className="w-6 h-6"
                                />
                                <span className={`text-sm font-bold ${
                                    selectedPlatform === platform.id ? 'text-slate-900' : 'text-slate-500'
                                }`}>
                                    {platform.name}
                                </span>
                                {selectedPlatform === platform.id && (
                                    <div className="ml-auto w-4 h-4 rounded-full bg-[#0be27d] flex items-center justify-center">
                                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Device View */}
                <div className="mb-8 pl-1">
                    <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-4">Device View</h3>
                    <div className="bg-slate-50 p-1 rounded-lg flex">
                         <button
                            onClick={() => setDeviceView('desktop')}
                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-md text-xs font-bold transition-all ${
                                deviceView === 'desktop' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                            }`}
                         >
                             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                             Desktop
                         </button>
                         <button
                            onClick={() => setDeviceView('mobile')}
                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-md text-xs font-bold transition-all ${
                                deviceView === 'mobile' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                            }`}
                         >
                             <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
                             Mobile
                         </button>
                    </div>
                </div>

                 {/* Scheduling */}
                <div className="mb-8 pl-1">
                    <div className="flex gap-8">
                        <div>
                             <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-900"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                                Nov 24, 2023
                             </div>
                        </div>
                        <div>
                             <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-900"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                                10:30 AM
                             </div>
                        </div>
                    </div>
                </div>

                {/* Main Actions */}
                <div className="space-y-3">
                    <button className="w-full bg-black hover:bg-slate-800 text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                        Send To Calendar
                    </button>
                    <button className="w-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-500 py-3 rounded-xl font-bold text-sm transition-colors">
                        Save Draft
                    </button>
                    <button className="w-full bg-[#0be27d] hover:bg-[#09c46d] text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors shadow-lg shadow-[#0be27d]/20">
                         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                        Publish Now
                    </button>
                    
                    <button 
                        onClick={onClose}
                        className="w-full py-4 text-slate-500 font-bold text-sm hover:text-slate-700 transition-colors"
                    >
                        Back to Editor
                    </button>
                </div>

            </div>
        </div>
      </div>
    </div>
  );
}
