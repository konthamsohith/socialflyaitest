interface AIStudioContentAreaProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  onCopy?: () => void;
  onRefresh?: () => void;
}

const tabs = ['Caption', 'Thread', 'Video Script'];

export default function AIStudioContentArea({
  activeTab = 'Caption',
  onTabChange,
  onCopy,
  onRefresh,
}: AIStudioContentAreaProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col flex-shrink-0 overflow-hidden">
      {/* Tabs & Toolbar Section */}
      <div className="bg-[#F8FAFC] border-b border-slate-200 pl-8 pr-5 flex items-center justify-between flex-shrink-0">
        <div className="flex gap-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange?.(tab)}
              className={`py-4 text-sm font-medium transition-colors relative whitespace-nowrap ${activeTab === tab ? 'text-[#0be27d]' : 'text-slate-500 hover:text-slate-700'
                }`}
            >
              {tab}
              {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0be27d]"></div>}
            </button>
          ))}
        </div>

        <div className="flex gap-1 flex-shrink-0">
          <button
            onClick={onCopy}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded transition-colors"
            title="Copy"
          >
            <img src="/assets/dashboard_icons/mdi_content-copy.svg" alt="Copy" className="w-5 h-5" />
          </button>
          <button
            onClick={onRefresh}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded transition-colors"
            title="Refresh"
          >
            <img src="/assets/dashboard_icons/ix--reload.svg" alt="Refresh" className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content Area Section */}
      <div className="flex flex-col">
        {/* Text Content */}
        <div className="px-8 py-6">
          <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide mb-5">
            Suggested {activeTab}:
          </p>

          <div className="space-y-5 text-slate-800 leading-relaxed text-[15px]">
            <p>Summer is just around the corner, and we're ready to make it legendary! ☀️</p>

            <p>
              Whether you're planning a beach getaway or a city escape, our new collection has everything you need to stay
              cool and look sharp.
            </p>

            <p>
              Don't wait for the heatwave to hit – get ahead of the curve and refresh your wardrobe today. Tap the link in
              our bio to shop the Summer '24 drop! 🛍️
            </p>

            <p className="text-[#0be27d] font-normal">#SummerVibes #NewDrop #StyleInspiration #TravelEssential</p>
          </div>
        </div>

        {/* Formatting Toolbar */}
        <div className="px-8 py-4 border-t border-slate-100 flex items-center gap-2">
          <button
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded transition-colors"
            title="Bold"
          >
            <img src="/assets/dashboard_icons/Bold Icon.svg" alt="Bold" className="w-5 h-5" />
          </button>
          <button
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded transition-colors"
            title="Italic"
          >
            <img src="/assets/dashboard_icons/Italic Icon.svg" alt="Italic" className="w-5 h-5" />
          </button>
          <button
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded transition-colors"
            title="Link"
          >
            <img src="/assets/dashboard_icons/Link Icon.svg" alt="Link" className="w-5 h-5" />
          </button>
          <button
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded transition-colors"
            title="Emoji"
          >
            <img src="/assets/dashboard_icons/Emoji Icon.svg" alt="Emoji" className="w-5 h-5" />
          </button>
          <button
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded transition-colors"
            title="Image"
          >
            <img src="/assets/dashboard_icons/Gallery Icon.svg" alt="Image" className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
