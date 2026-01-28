interface AIStudioImageGeneratorProps {
  onGenerateImage?: () => void;
  onUpload?: () => void;
}

export default function AIStudioImageGenerator({
  onGenerateImage,
  onUpload,
}: AIStudioImageGeneratorProps) {
  return (
    <div className="flex flex-col gap-6 flex-shrink-0 w-full">
      
      {/* Header */}
      <div className="flex items-center gap-2 text-[#0be27d]">
        <img src="/assets/aistudio/image.svg" alt="Image Generator" className="w-5 h-5" />
        <h3 className="text-xs font-bold uppercase tracking-wider">Image Generator</h3>
      </div>

      {/* Input Section */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
        
        {/* Prompt */}
        <div className="mb-4">
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-2">
            Image Prompt
          </label>
          <textarea
            placeholder="Describe visual (e.g. Minimalist)"
            className="w-full h-24 bg-[#F8FAFC] border border-slate-200 rounded-lg p-3 text-sm text-slate-700 placeholder:text-slate-400 focus:ring-1 focus:ring-slate-300 focus:border-slate-300 outline-none resize-none"
          />
        </div>

        {/* Tone */}
        <div className="mb-4">
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide mb-2">
            Content Tone
          </label>
          <div className="relative">
            <select
              className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg py-2.5 pl-3 pr-10 text-sm text-slate-700 appearance-none focus:ring-1 focus:ring-slate-300 focus:border-slate-300 outline-none"
            >
              <option>Professional</option>
              <option>Casual</option>
              <option>Artistic</option>
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={onGenerateImage}
            className="flex-1 flex items-center justify-center gap-2 bg-[#0be27d] hover:bg-[#09c46d] text-white rounded-lg py-2.5 text-xs font-bold transition-colors"
          >
            <img src="/assets/dashboard_icons/generate.svg" alt="" className="w-4 h-4 brightness-0 invert" />
            <span>Generate AI</span>
          </button>
          <button
            onClick={onUpload}
            className="flex-1 flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg py-2.5 text-xs font-bold transition-colors"
          >
            <img src="/assets/aistudio/upload.svg" alt="" className="w-4 h-4" />
            <span>Upload</span>
          </button>
        </div>
      </div>

      {/* Generated Result */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Generated Result</h4>
          <span className="bg-[#E6FFEF] text-[#0be27d] text-[10px] font-bold px-2 py-0.5 rounded-full">Final</span>
        </div>

        {/* Main Image */}
        <div className="relative rounded-xl overflow-hidden mb-3 group h-64 bg-slate-100">
           {/* Placeholder for abstract colorful image from design */}
           <div className="w-full h-full bg-gradient-to-br from-blue-400 via-orange-400 to-red-400 flex items-center justify-center">
             {/* Download Overlay - hidden by default, shown on hover/group */}
             <button className="w-8 h-8 bg-black/20 hover:bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors">
                 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                     <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                     <polyline points="7 10 12 15 17 10"></polyline>
                     <line x1="12" y1="15" x2="12" y2="3"></line>
                 </svg>
             </button>
           </div>
        </div>

        {/* Thumbnails */}
        <div className="grid grid-cols-3 gap-2">
            <div className="aspect-square rounded-lg bg-slate-200 overflow-hidden cursor-pointer hover:ring-2 hover:ring-[#0be27d] transition-all">
                <div className="w-full h-full bg-cover bg-center" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1549490349-8643362247b5?w=150&q=80)'}}></div>
            </div>
            <div className="aspect-square rounded-lg bg-slate-200 overflow-hidden cursor-pointer hover:ring-2 hover:ring-[#0be27d] transition-all">
                <div className="w-full h-full bg-cover bg-center" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1515405295579-ba7b454989d3?w=150&q=80)'}}></div>
            </div>
            <div className="aspect-square rounded-lg bg-slate-200 overflow-hidden cursor-pointer hover:ring-2 hover:ring-[#0be27d] transition-all">
                <div className="w-full h-full bg-cover bg-center" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=150&q=80)'}}></div>
            </div>
        </div>
      </div>

    </div>
  );
}
