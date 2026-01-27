interface AIStudioToolbarProps {
  draftName?: string;
  onDraftNameChange?: (name: string) => void;
  selectedPlatform?: string;
  onPlatformChange?: (platform: string) => void;
  onSaveDraft?: () => void;
  onSendToCalendar?: () => void;
}

const platforms = ['Instagram', 'LinkedIn', 'X (Twitter)'];

export default function AIStudioToolbar({
  draftName,
  onDraftNameChange,
  selectedPlatform = 'Instagram',
  onPlatformChange,
  onSaveDraft,
  onSendToCalendar,
}: AIStudioToolbarProps) {
  return (
    <div className="bg-white flex-shrink-0 pt-4">
      <div className="border-r border-slate-200 rounded-tr-lg px-4 py-3 flex items-center justify-between gap-4" style={{ backgroundColor: '#FBFCFC' }}>
        <div className="flex items-center gap-0 flex-1">
          {/* Draft Name Input */}
          <input
            type="text"
            placeholder="Enter your draft name..."
            value={draftName || ''}
            onChange={(e) => onDraftNameChange?.(e.target.value)}
            className="bg-transparent border-0 px-2 py-1.5 text-sm font-bold text-slate-700 placeholder:text-slate-400 placeholder:font-bold focus:outline-none whitespace-nowrap"
          />

          {/* Divider */}
          <div className="w-px h-6 bg-slate-200"></div>

          {/* Platform Buttons */}
          <div className="flex gap-0 ml-2 bg-[#F1F5F9] rounded-md p-0.5">
            {platforms.map((platform) => (
              <button
                key={platform}
                onClick={() => onPlatformChange?.(platform)}
                className={`px-2 py-1.5 text-xs font-bold transition-colors whitespace-nowrap rounded-md ${platform === selectedPlatform
                  ? 'bg-[#0be27d] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                {platform}
              </button>
            ))}
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={onSaveDraft}
            className="px-3 py-1.5 text-slate-600 hover:text-slate-900 text-xs font-bold transition-colors whitespace-nowrap"
          >
            Save Draft
          </button>
          <button
            onClick={onSendToCalendar}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0be27d] hover:bg-[#09c46d] text-white rounded-md text-xs font-bold transition-colors whitespace-nowrap"
          >
            <img src="/assets/dashboard_icons/material-symbols_send-rounded.svg" alt="Send" className="w-4 h-4" />
            <span>Send To Calendar</span>
          </button>
        </div>
      </div>
    </div>
  );
}
