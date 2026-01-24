'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { useState } from 'react';

export default function VideoPage() {
    const [aspectRatio, setAspectRatio] = useState('portrait');
    const [selectedAssetType, setSelectedAssetType] = useState('upload');

    const recentProjects = [
        {
            id: 1,
            title: 'Q4 Marketing Strategy Presentation',
            subtitle: 'Modified 2 hours ago',
            status: 'Completed',
            progress: 100
        },
        {
            id: 2,
            title: 'Product Launch Teaser v2',
            subtitle: 'Processing (75%)',
            status: 'Rendering',
            progress: 75
        },
        {
            id: 3,
            title: 'Tutorial: Advanced API Usage',
            subtitle: 'Last edited yesterday',
            status: 'Draft',
            progress: 0
        }
    ];

    return (
        <DashboardLayout title="Video">
            <div className="flex flex-col min-h-screen bg-slate-50 p-8 space-y-8">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">AI Video Creation Studio</h1>
                        <p className="text-slate-500 mt-1">Turn your scripts or prompts into high-quality videos instantly.</p>
                    </div>
                    <div className="flex bg-slate-100 p-1 rounded-lg flex-shrink-0">
                        <button className="px-4 py-2 bg-white text-[#0be27d] text-sm font-bold rounded-md shadow-sm">
                            Create Video
                        </button>
                        <button className="px-4 py-2 text-slate-600 text-sm font-medium hover:text-slate-900 transition-colors">
                            Repurpose Long → Shorts
                        </button>
                        <button className="px-4 py-2 text-slate-600 text-sm font-medium hover:text-slate-900 transition-colors">
                            Export History
                        </button>
                    </div>
                </div>

                {/* Main Creator Area */}
                <div className="flex flex-col xl:flex-row gap-6">

                    {/* Left Column: Input & Assets */}
                    <div className="flex-1 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="material-icons text-[#0be27d]">playlist_add</span>
                            <h2 className="font-bold text-slate-900">New Video Project</h2>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Input Script or Prompt</label>
                            <textarea
                                className="w-full h-32 p-4 bg-slate-50 rounded-xl border-none resize-none focus:ring-2 focus:ring-[#0be27d]/20 outline-none text-slate-700 placeholder:text-slate-400"
                                placeholder="Describe the video you want to create or paste your script here..."
                            ></textarea>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-3">Asset Selection</label>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <button
                                    onClick={() => setSelectedAssetType('upload')}
                                    className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all ${selectedAssetType === 'upload'
                                            ? 'border-[#0be27d] bg-emerald-50/30 text-[#0be27d]'
                                            : 'border-slate-100 hover:border-slate-200 text-slate-500'
                                        }`}
                                >
                                    <span className="material-icons text-2xl mb-2">file_upload</span>
                                    <span className="text-xs font-bold">Upload Media</span>
                                </button>
                                <button
                                    onClick={() => setSelectedAssetType('stock')}
                                    className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all ${selectedAssetType === 'stock'
                                            ? 'border-[#0be27d] bg-emerald-50/30 text-[#0be27d]'
                                            : 'border-slate-100 hover:border-slate-200 text-slate-500'
                                        }`}
                                >
                                    <span className="material-icons text-2xl mb-2">video_library</span>
                                    <span className="text-xs font-bold">Stock Library</span>
                                </button>
                                <button
                                    onClick={() => setSelectedAssetType('ai')}
                                    className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all ${selectedAssetType === 'ai'
                                            ? 'border-[#0be27d] bg-emerald-50/30 text-[#0be27d]'
                                            : 'border-slate-100 hover:border-slate-200 text-slate-500'
                                        }`}
                                >
                                    <span className="material-icons text-2xl mb-2">auto_awesome</span>
                                    <span className="text-xs font-bold">AI Visuals</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Style & Branding */}
                    <div className="w-full xl:w-96 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col h-fit">
                        <div className="flex items-center gap-2 mb-6">
                            <span className="material-icons text-slate-400">tune</span>
                            <h2 className="font-bold text-slate-900">Style & Branding</h2>
                        </div>

                        <div className="space-y-6 flex-1">
                            {/* Aspect Ratio */}
                            <div>
                                <label className="block text-xs font-bold text-slate-500 mb-3">Aspect Ratio</label>
                                <div className="flex gap-4">
                                    <button
                                        onClick={() => setAspectRatio('portrait')}
                                        className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-lg border transition-all ${aspectRatio === 'portrait' ? 'bg-emerald-50 border-[#0be27d] text-[#0be27d]' : 'bg-white border-slate-200 text-slate-400'
                                            }`}
                                    >
                                        <div className={`w-4 h-6 border-2 rounded-sm ${aspectRatio === 'portrait' ? 'border-[#0be27d]' : 'border-slate-300'}`}></div>
                                        <span className="text-[10px] font-bold">Portrait</span>
                                    </button>
                                    <button
                                        onClick={() => setAspectRatio('landscape')}
                                        className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-lg border transition-all ${aspectRatio === 'landscape' ? 'bg-emerald-50 border-[#0be27d] text-[#0be27d]' : 'bg-white border-slate-200 text-slate-400'
                                            }`}
                                    >
                                        <div className={`w-6 h-4 border-2 rounded-sm ${aspectRatio === 'landscape' ? 'border-[#0be27d]' : 'border-slate-300'}`}></div>
                                        <span className="text-[10px] font-bold">Landscape</span>
                                    </button>
                                    <button
                                        onClick={() => setAspectRatio('square')}
                                        className={`flex-1 flex flex-col items-center gap-2 p-3 rounded-lg border transition-all ${aspectRatio === 'square' ? 'bg-emerald-50 border-[#0be27d] text-[#0be27d]' : 'bg-white border-slate-200 text-slate-400'
                                            }`}
                                    >
                                        <div className={`w-5 h-5 border-2 rounded-sm ${aspectRatio === 'square' ? 'border-[#0be27d]' : 'border-slate-300'}`}></div>
                                        <span className="text-[10px] font-bold">Square</span>
                                    </button>
                                </div>
                            </div>

                            {/* Voiceover */}
                            <div>
                                <label className="block text-xs font-bold text-slate-500 mb-2">Voiceover</label>
                                <div className="relative">
                                    <select className="w-full appearance-none bg-slate-100 border-none rounded-lg py-3 px-4 text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-[#0be27d]/20 cursor-pointer">
                                        <option>James (Smooth Narrator)</option>
                                        <option>Sarah (Energetic)</option>
                                        <option>Marcus (Deep & Serious)</option>
                                    </select>
                                    <span className="material-icons absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
                                </div>
                            </div>

                            {/* Background Music */}
                            <div>
                                <label className="block text-xs font-bold text-slate-500 mb-2">Background Music</label>
                                <div className="relative">
                                    <select className="w-full appearance-none bg-slate-100 border-none rounded-lg py-3 px-4 text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-[#0be27d]/20 cursor-pointer">
                                        <option>Lofi Chill Hiphop Music</option>
                                        <option>Upbeat Pop</option>
                                        <option>Corporate Ambient</option>
                                    </select>
                                    <span className="material-icons absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
                                </div>
                            </div>

                            <div className="pt-4 mt-auto">
                                <button className="w-full py-4 bg-[#0be27d] text-white font-bold rounded-xl hover:bg-[#09c46d] transition-colors shadow-lg shadow-emerald-200 flex items-center justify-center gap-2">
                                    <span className="material-icons">movie_creation</span>
                                    Generate Video
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Projects Section */}
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-slate-900 text-lg">Recent Projects</h3>
                        <button className="text-[#0be27d] text-sm font-bold hover:underline">View All</button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {recentProjects.map((project) => (
                            <div key={project.id} className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm flex flex-col h-48 justify-between hover:shadow-md transition-shadow cursor-pointer relative overflow-hidden group">
                                <div className="absolute top-0 left-0 w-full h-1 bg-slate-100">
                                    {project.status === 'Rendering' && (
                                        <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${project.progress}%` }}></div>
                                    )}
                                </div>

                                <span className={`self-end px-2 py-1 rounded text-[10px] font-bold text-white mb-2
                                    ${project.status === 'Completed' ? 'bg-[#0be27d]' : ''}
                                    ${project.status === 'Rendering' ? 'bg-blue-500' : ''}
                                    ${project.status === 'Draft' ? 'bg-slate-500' : ''}
                                `}>
                                    {project.status}
                                </span>

                                <div>
                                    <h4 className="font-bold text-slate-900 text-sm mb-1 leading-snug">{project.title}</h4>
                                    <p className="text-[10px] text-slate-400">{project.subtitle}</p>
                                </div>

                                {project.status === 'Rendering' && (
                                    <p className="text-[10px] font-bold text-blue-500 mt-2">Processing ({project.progress}%)</p>
                                )}
                            </div>
                        ))}

                        {/* Add New Project Placeholder */}
                        <button className="h-48 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-2 text-slate-400 hover:border-[#0be27d] hover:text-[#0be27d] hover:bg-emerald-50/30 transition-all group">
                            <span className="material-icons text-3xl group-hover:scale-110 transition-transform">add_circle_outline</span>
                            <span className="text-sm font-bold">Start New Project</span>
                        </button>
                    </div>
                </div>

            </div>
        </DashboardLayout>
    );
}
