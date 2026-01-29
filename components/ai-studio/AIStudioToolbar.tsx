interface AIStudioToolbarProps {
  draftName?: string;
  onDraftNameChange?: (name: string) => void;
  selectedPlatform?: string;
  onPlatformChange?: (platform: string) => void;
  onPreview?: () => void;
}

const platforms = ['Instagram', 'LinkedIn', 'X (Twitter)'];

export default function AIStudioToolbar({
  draftName,
  onDraftNameChange,
  selectedPlatform = 'Instagram',
  onPlatformChange,
  onPreview,
}: AIStudioToolbarProps) {
  return (
    <div className="bg-white flex-shrink-0 pt-4 px-6">
      <div className="flex items-center gap-4 py-3">
        {/* Draft Name Input */}
        <div className="relative">
          <input
            type="text"
            placeholder="Enter your draft name..."
            value={draftName || ''}
            onChange={(e) => onDraftNameChange?.(e.target.value)}
            className="bg-transparent border-0 py-1.5 text-sm font-bold text-slate-700 placeholder:text-slate-400 placeholder:font-bold focus:outline-none whitespace-nowrap min-w-[200px]"
          />
          {/* Vertical Divider */}
          <div className="absolute right-[-16px] top-1/2 -translate-y-1/2 w-px h-5 bg-slate-300"></div>
        </div>

        {/* Platform Buttons & Preview */}
        <div className="flex items-center gap-6 ml-4">
          <div className="flex gap-0 bg-[#F1F5F9] rounded-md p-0.5">
            {platforms.map((platform) => (
              <button
                key={platform}
                onClick={() => onPlatformChange?.(platform)}
                className={`px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap rounded-md ${
                  platform === selectedPlatform
                    ? 'bg-[#0be27d] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {platform}
              </button>
            ))}
          </div>

           <button 
             onClick={onPreview}
             className="text-[#0be27d] text-xs font-bold hover:text-[#09c46d] transition-colors"
           >
              Preview
           </button>
        </div>
      </div>
    </div>
  );
}
