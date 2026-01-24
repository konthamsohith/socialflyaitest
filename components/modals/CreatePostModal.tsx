'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function CreatePostModal() {
  const router = useRouter();
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['instagram']);
  const [postContent, setPostContent] = useState('');
  const [scheduledDate, setScheduledDate] = useState('2023-11-24');
  const [scheduledTime, setScheduledTime] = useState('10:30');
  const [publishNow, setPublishNow] = useState(false);

  const platforms = [
    { id: 'instagram', name: 'Instagram', logo: '/assets/applogos/instagram.svg' },
    { id: 'linkedin', name: 'LinkedIn', logo: '/assets/applogos/linkedin.svg' },
    { id: 'twitter', name: 'X (Twitter)', logo: '/assets/applogos/x.svg' },
    { id: 'facebook', name: 'Facebook', logo: '/assets/applogos/facebook.svg' },
  ];

  const togglePlatform = (platformId: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platformId)
        ? prev.filter((id) => id !== platformId)
        : [...prev, platformId]
    );
  };

  const handleClose = () => {
    router.back();
  };

  const handleSubmit = () => {
    // Handle post creation
    console.log({ selectedPlatforms, postContent, scheduledDate, scheduledTime, publishNow });
    handleClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[95vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Create New Post</h2>
            <p className="text-xs text-slate-500 mt-0.5">Draft and schedule your content across platforms</p>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <span className="inline-flex items-center justify-center w-6 h-6 cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(95vh-180px)]">
          {/* Platform Selection */}
          <div className="mb-6">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">
              Target Platforms
            </label>
            <div className="flex gap-3 flex-wrap">
              {platforms.map((platform) => (
                <button
                  key={platform.id}
                  onClick={() => togglePlatform(platform.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border-2 transition-all ${selectedPlatforms.includes(platform.id)
                      ? 'border-primary bg-primary/5'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                >
                  <div className="w-5 h-5 relative flex-shrink-0">
                    <Image
                      src={platform.logo}
                      alt={platform.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="text-sm font-medium text-slate-900">{platform.name}</span>
                  {selectedPlatforms.includes(platform.id) && (
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#0BE27D]">
                      <svg className="w-3 h-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Left Column - Media Upload */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">
                Media Content
              </label>
              <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center hover:border-primary hover:bg-primary/5 transition-all cursor-pointer flex flex-col items-center justify-center h-64">
                <div className="w-10 h-10 mb-3 relative">
                  <Image
                    src="/assets/inappicons/upload.svg"
                    alt="Upload"
                    fill
                    className="object-contain"
                  />
                </div>
                <p className="text-sm font-semibold text-slate-900 mb-1">
                  Drag & drop files here
                </p>
                <p className="text-xs text-slate-500 mb-3">Support: JPG, PNG, MP4 up to 50MB<br />Recommended size 1080x1080px</p>
                <button className="px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-slate-800 transition-colors">
                  Browse Files
                </button>
              </div>
            </div>

            {/* Right Column - Post Content */}
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">
                Post Content
                <span className="float-right text-slate-400 font-normal normal-case">244/2,200</span>
              </label>
              <textarea
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                placeholder="Excited to share our latest breakthroughs in sustainable packaging! 🌱 Our team has been working tirelessly to push the boundaries of what's possible. Check out the link in bio for the full report. #Sustainability #TechInnovation #GreenFuture"
                className="w-full h-[255px] p-6 border border-slate-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm text-slate-700 leading-relaxed"
              />

              {/* Action Icons */}
              {/* Removed duplicate action icons row below textarea to match Figma design */}
            </div>
          </div>

          {/* AI + Action Icons Row */}
          <div className="mb-6 flex items-center gap-4 w-full">
            <div className="flex-shrink-0 p-1" style={{ width: '50%' }}>
              <button className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-primary hover:bg-primary/90 text-white text-sm font-semibold rounded-xl transition-all">
                <div className="w-5 h-5 relative">
                  <Image
                    src="/assets/inappicons/ai_generate.svg"
                    alt="AI Generate"
                    fill
                    className="object-contain"
                  />
                </div>
                Generate with AI
                <span className="text-xs opacity-80">(Prompt-to-post feature)</span>
              </button>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0" style={{ width: '20%' }}>
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors" title="Emoji">
                <span className="inline-flex items-center justify-center w-6 h-6 text-slate-400">
                  <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" /></svg>
                </span>
              </button>
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors" title="Mention">
                <span className="inline-flex items-center justify-center w-6 h-6 text-slate-400">
                  <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M16 8v5a3 3 0 0 0 3 3" /><path d="M12 2a10 10 0 1 0 10 10" /></svg>
                </span>
              </button>
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors" title="Hashtag">
                <span className="inline-flex items-center justify-center w-6 h-6 text-slate-400">
                  <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="9" x2="20" y2="9" /><line x1="4" y1="15" x2="20" y2="15" /><line x1="10" y1="3" x2="8" y2="21" /><line x1="16" y1="3" x2="14" y2="21" /></svg>
                </span>
              </button>
            </div>
            <div className="flex-1 flex justify-end">
              <button className="text-xs font-bold text-primary hover:text-primary/80 transition-colors">
                Apply Hashtag Suggestions
              </button>
            </div>
          </div>

          {/* Scheduling Section */}
          <div className="border-t border-slate-200 pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={publishNow}
                    onChange={(e) => setPublishNow(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
                <span className="text-sm font-medium text-slate-900">Publish Now</span>
              </div>

              <div className="flex items-center gap-6">
                {/* Divider */}
                <div className="w-px h-10 bg-slate-200"></div>

                {/* Date & Time Pills */}
                <div className="flex items-center gap-3">
                  <div className="bg-white rounded-xl px-4 py-2 flex items-center gap-3 border border-slate-100 shadow-sm">
                    <span className="inline-flex items-center justify-center text-slate-600">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /></svg>
                    </span>
                    <input
                      type="date"
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                      disabled={publishNow}
                      className="text-sm text-slate-700 bg-transparent border-none focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed appearance-none"
                      style={{ WebkitAppearance: 'none', MozAppearance: 'textfield' }}
                    />
                  </div>

                  <div className="bg-white rounded-xl px-4 py-2 flex items-center gap-3 border border-slate-100 shadow-sm">
                    <span className="inline-flex items-center justify-center text-slate-600">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                    </span>
                    <input
                      type="time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      disabled={publishNow}
                      className="text-sm text-slate-700 bg-transparent border-none focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed appearance-none"
                      style={{ WebkitAppearance: 'none', MozAppearance: 'textfield' }}
                    />
                  </div>
                </div>

                {/* Optimal time indicator */}
                {!publishNow && (
                  <div className="flex items-center gap-2 text-sm text-amber-600">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-500 text-white text-sm font-bold">i</span>
                    <span className="text-slate-600"><span className="font-semibold text-amber-600">Optimal posting time:</span> 10:45 AM</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 bg-slate-50">
          <button
            onClick={handleClose}
            className="px-6 py-2.5 text-slate-700 font-medium rounded-lg hover:bg-slate-200 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg transition-colors"
          >
            <div className="w-4 h-4 relative">
              <Image
                src="/assets/inappicons/schedule_post.svg"
                alt="Schedule"
                fill
                className="object-contain"
              />
            </div>
            Schedule Post
          </button>
        </div>
      </div>
    </div>
  );
}
