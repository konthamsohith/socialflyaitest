interface AIStudioDraftBarProps {
  draftName?: string;
  onDraftNameChange?: (name: string) => void;
  onPlatformChange?: (platform: string) => void;
}

const platforms = ['Instagram', 'LinkedIn', 'X (Twitter)'];

export default function AIStudioDraftBar({ draftName, onDraftNameChange, onPlatformChange }: AIStudioDraftBarProps) {
  return (
    <div className="bg-slate-50 border-b border-slate-200 px-8 py-3 flex items-center gap-4 flex-shrink-0">
      <input
        type="text"
        placeholder="Enter your draft name..."
        value={draftName || ''}
        onChange={(e) => onDraftNameChange?.(e.target.value)}
        className="flex-1 max-w-xs bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:ring-1 focus:ring-slate-300 focus:border-slate-300 outline-none"
      />
      <div className="flex gap-2 ml-auto">
        {platforms.map((platform) => (
          <button
            key={platform}
            onClick={() => onPlatformChange?.(platform)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
              platform === 'Instagram'
                ? 'bg-[#0be27d] text-white hover:bg-[#09c46d]'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {platform}
          </button>
        ))}
      </div>
    </div>
  );
}
