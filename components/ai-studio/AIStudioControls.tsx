interface AIStudioControlsProps {
  topic?: string;
  tone?: string;
  onTopicChange?: (value: string) => void;
  onToneChange?: (value: string) => void;
  onPlatformChange?: (value: string) => void;
  onCtaChange?: (value: string) => void;
  onGenerate?: () => void;
}

export default function AIStudioControls({
  topic,
  tone,
  onTopicChange,
  onToneChange,
  onPlatformChange,
  onCtaChange,
  onGenerate,
}: AIStudioControlsProps) {
  return (
    <div className="bg-white rounded-xl px-6 py-4 mb-6">
      <div className="flex items-end gap-2">
        {/* Topic/Description */}
        <div className="flex-[2.5] min-w-0">
          <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wide mb-0.5">
            Topic / Description
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="What are we talking about?"
              value={topic || ''}
              onChange={(e) => onTopicChange?.(e.target.value)}
              className="w-full bg-[#F8FAFC] border border-slate-200 rounded-md py-1.5 pl-3 pr-10 text-sm text-slate-700 placeholder:text-slate-400 focus:ring-1 focus:ring-slate-300 focus:border-slate-300 outline-none"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </div>
        </div>

        {/* Tone */}
        <div className="flex-1 min-w-0 max-w-[130px]">
          <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wide mb-0.5">
            Tone
          </label>
          <div className="relative">
            <select
              value={tone || 'Professional'}
              onChange={(e) => onToneChange?.(e.target.value)}
              className="w-full bg-[#F8FAFC] border border-slate-200 rounded-md py-1.5 pl-3 pr-10 text-sm text-slate-400 cursor-pointer focus:ring-1 focus:ring-slate-300 focus:border-slate-300 outline-none appearance-none"
            >
              <option>Professional</option>
              <option>Casual</option>
              <option>Friendly</option>
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </div>
        </div>

        {/* Platform */}
        <div className="flex-1 min-w-0 max-w-[150px]">
          <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wide mb-0.5">
            Platform
          </label>
          <div className="relative">
            <button
              onClick={() => onPlatformChange?.('platforms')}
              className="w-full bg-[#F8FAFC] border border-slate-200 rounded-md py-1.5 pl-3 pr-10 text-sm text-slate-400 text-left focus:ring-1 focus:ring-slate-300 focus:border-slate-300 outline-none truncate"
            >
              Choose Platforms
            </button>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="flex-1 min-w-0 max-w-[130px]">
          <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-wide mb-0.5">
            CTA
          </label>
          <input
            type="text"
            placeholder="e.g. Sign up"
            onChange={(e) => onCtaChange?.(e.target.value)}
            className="w-full bg-[#F8FAFC] border border-slate-200 rounded-md py-1.5 px-3 text-sm text-slate-700 placeholder:text-slate-400 focus:ring-1 focus:ring-slate-300 focus:border-slate-300 outline-none"
          />
        </div>

        {/* Generate Button */}
        <div className="flex-shrink-0">
          <button
            onClick={onGenerate}
            className="flex items-center gap-2 px-4 py-1.5 bg-[#0be27d] hover:bg-[#09c46d] text-white rounded-lg text-sm font-medium transition-colors whitespace-nowrap h-[34px]"
          >
            <img src="/assets/dashboard_icons/generate.svg" alt="Generate" className="w-5 h-4" />
            <span>Generate</span>
          </button>
        </div>
      </div>
    </div>
  );
}
