interface AIStudioContentAreaProps {
  onRegenerate?: () => void;
  onCopyHashtags?: () => void;
  onAddHashtags?: () => void;
}

const toneOptions = ['Professional', 'Witty', 'Urgent', 'Friendly'];
const hashtags = ['#SocialMedia2024', '#DigitalMarketing', '#ContentStrategy', '#ViralGrowth', '#Socialflyai', '#Entrepreneurship', '#AIContent'];

export default function AIStudioContentArea({
  onRegenerate,
  onCopyHashtags,
  onAddHashtags,
}: AIStudioContentAreaProps) {
  return (
    <div className="flex-1 flex flex-col bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      
      {/* Header */}
      <div className="p-6 pb-4">
        <h2 className="text-sm font-bold text-[#0be27d] uppercase tracking-wide border-b-2 border-[#0be27d] inline-block pb-1 mb-6">
            Social Post
        </h2>

        {/* Input Area */}
        <div className="mb-6">
            <div className="flex justify-between items-end mb-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                    Caption Generator / Prompt
                </label>
            </div>
            
            <div className="relative mb-3">
                <textarea 
                    placeholder="Describe the topic for your social media post..."
                    className="w-full h-24 bg-[#F8FAFC] border-0 rounded-xl p-4 text-base text-slate-700 placeholder:text-slate-400 focus:ring-1 focus:ring-slate-300 outline-none resize-none"
                />
                <div className="absolute right-4 bottom-4">
                     <img src="/assets/aistudio/generate.svg" alt="" className="w-5 h-5 mix-blend-luminosity mb-2" />
                </div>
            </div>

            <div className="flex justify-end">
                <button 
                    onClick={onRegenerate}
                    className="flex items-center gap-2 px-4 py-2 bg-[#0be27d] hover:bg-[#09c46d] text-white rounded-lg text-xs font-bold transition-colors"
                >
                    <img src="/assets/dashboard_icons/reload.svg" alt="" className="w-4 h-4 brightness-0 invert" />
                    <span>Regenerate Caption</span>
                </button>
            </div>
        </div>

        {/* Tone Selector */}
        <div className="flex items-center gap-3 mb-8">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Tone:</span>
            <div className="flex gap-2">
                {toneOptions.map((tone) => (
                    <button
                        key={tone}
                        className={`px-3 py-1 text-[11px] font-bold rounded-lg transition-colors ${
                            tone === 'Professional' 
                                ? 'bg-[#E6FFEF] text-[#0be27d]' 
                                : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                        }`}
                    >
                        {tone}
                    </button>
                ))}
            </div>
        </div>

        {/* Generated Content */}
        <div className="bg-[#F8FAFC] rounded-xl p-6 mb-8">
            <h1 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                5 Ways to Master Your Social Media Strategy in 2024 🚀
            </h1>
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
                <p>
                    Most brands are still using 2022 tactics for a 2024 world. The secret isn't just "posting more"—it's about creating content that starts a conversation.
                </p>
                <p>Here's what's working right now:</p>
                <ol className="list-decimal list-inside space-y-1 ml-1">
                    <li>Short-form video with high-hook value.</li>
                    <li>Authentic behind-the-scenes storytelling.</li>
                    <li>Community-driven engagement.</li>
                </ol>
            </div>
        </div>

        {/* Hashtag Generator */}
        <div className="bg-white border-t border-slate-100 pt-6">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-slate-900">
                    <img src="/assets/aistudio/generate.svg" alt="" className="w-4 h-4 text-[#0be27d] filter hue-rotate-90" style={{filter: 'invert(52%) sepia(35%) saturate(838%) hue-rotate(99deg) brightness(97%) contrast(92%)'}} />
                    <span className="font-bold text-sm">Hashtag Generator</span>
                </div>
                <div className="flex gap-2">
                    <button 
                        onClick={onCopyHashtags}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-md text-[11px] font-bold transition-colors"
                    >
                        <img src="/assets/dashboard_icons/mdi_content-copy.svg" alt="" className="w-3.5 h-3.5" />
                        <span>Copy All</span>
                    </button>
                    <button 
                        onClick={onAddHashtags}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-[#E6FFEF] hover:bg-[#d0fbe0] text-[#0be27d] rounded-md text-[11px] font-bold transition-colors"
                    >
                         <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                        <span>Add to Post</span>
                    </button>
                </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
                {hashtags.map((tag) => (
                    <span key={tag} className="px-3 py-1.5 bg-[#F8FAFC] text-slate-500 rounded-md text-[11px] font-medium border border-slate-100">
                        {tag}
                    </span>
                ))}
            </div>
        </div>

      </div>
    </div>
  );
}
