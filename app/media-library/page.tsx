'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { useState } from 'react';
import Image from 'next/image';

// Mock Data (Shared with Inspiration for now as they share the same data structure)
const assets = [
    {
        id: 1,
        name: 'lifestyle_shot_01.jpg',
        type: 'JPG',
        platform: 'instagram',
        url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=300&fit=crop',
        dimensions: '1920 x 1080',
        size: '2.4 MB',
        date: '2h ago',
        addedBy: 'Alex Rivera',
        folder: 'Summer Campaign 24',
        tags: ['Summer', 'Lifestyle', 'Promotion']
    },
    {
        id: 2,
        name: 'product_demo_reel.mp4',
        type: 'MP4',
        platform: 'twitter',
        url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=400&h=300&fit=crop', // Placeholder for video thumb
        duration: '0:15',
        dimensions: '1080 x 1920',
        size: '15.8 MB',
        date: '3h ago',
        addedBy: 'Sarah Jenkins',
        folder: 'Summer Campaign 24',
        tags: ['Product', 'Demo']
    },
    {
        id: 3,
        name: 'neon_concept_art.png',
        type: 'AI GEN',
        platform: 'instagram', // Just generic
        url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&h=300&fit=crop',
        dimensions: '1024 x 1024',
        size: '1.2 MB',
        date: '5h ago',
        addedBy: 'Alex Rivera',
        folder: 'AI Generated',
        tags: ['Neon', 'Concept', 'AI']
    },
    {
        id: 4,
        name: 'team_headshot_01.png',
        type: 'PNG',
        platform: 'linkedin',
        url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop',
        dimensions: '2000 x 2000',
        size: '3.1 MB',
        date: '1d ago',
        addedBy: 'Sarah Jenkins',
        folder: 'Team',
        tags: ['Team', 'Corporate']
    },
    {
        id: 5,
        name: 'campaign_graphic_A.jpg',
        type: 'JPG',
        platform: 'facebook',
        url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=300&fit=crop',
        dimensions: '1200 x 628',
        size: '1.8 MB',
        date: '1d ago',
        addedBy: 'Alex Rivera',
        folder: 'Summer Campaign 24',
        tags: ['Graphics', 'Ads']
    },
    {
        id: 6,
        name: 'alex_bio_pic.jpg',
        type: 'JPG',
        platform: 'linkedin',
        url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=300&fit=crop',
        dimensions: '800 x 800',
        size: '0.8 MB',
        date: '2d ago',
        addedBy: 'Alex Rivera',
        folder: 'Team',
        tags: ['Profile', 'Headshot']
    }
];

export default function MediaLibraryPage() {
    const [selectedAssetId, setSelectedAssetId] = useState<number | null>(1);
    const selectedAsset = assets.find(a => a.id === selectedAssetId);

    return (
        <DashboardLayout title="Media Library">
            <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden">

                {/* Top Toolbar - Specific to Media Library */}
                <div className="h-20 bg-white px-8 flex items-end pb-4 flex-shrink-0">
                    <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-3">
                                <button className="flex items-center gap-2 bg-[#0be27d] text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-[#09c46d] transition-colors">
                                    <Image
                                        src="/assets/Media library/upload.svg"
                                        alt="Upload"
                                        width={18}
                                        height={18}
                                        className="brightness-0 invert"
                                    />
                                    Upload Media
                                </button>

                                <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-slate-800 transition-colors">
                                    <Image
                                        src="/assets/Media library/auto_awesome.svg"
                                        alt="AI"
                                        width={18}
                                        height={18}
                                        className="brightness-0 invert"
                                    />
                                    Create with AI
                                </button>
                            </div>

                            <div className="h-6 w-px bg-slate-200"></div>

                            {/* View Toggle */}
                            <div className="flex items-center bg-slate-100 rounded-lg p-1">
                                <button className="p-1 rounded-md bg-white text-slate-900 shadow-sm flex items-center justify-center">
                                    <Image
                                        src="/assets/Media library/button.p-1.5.svg"
                                        alt="Grid View"
                                        width={28}
                                        height={28}
                                    />
                                </button>
                                <button className="p-1 rounded-md text-slate-400 hover:text-slate-600 flex items-center justify-center">
                                    <Image
                                        src="/assets/Media library/button.p-1.5 (1).svg"
                                        alt="List View"
                                        width={28}
                                        height={28}
                                        className="opacity-60"
                                    />
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <button className="flex items-center gap-2 text-slate-600 font-semibold text-sm hover:text-slate-900">
                                <Image
                                    src="/assets/Media library/material-symbols_sort.svg"
                                    alt="Sort"
                                    width={18}
                                    height={18}
                                    className="opacity-60"
                                />
                                Sort
                            </button>

                            <button className="flex items-center gap-2 text-slate-600 font-semibold text-sm hover:text-slate-900">
                                <Image
                                    src="/assets/Media library/mynaui_filter.svg"
                                    alt="Filters"
                                    width={18}
                                    height={18}
                                    className="opacity-60"
                                />
                                Filters
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex flex-1 overflow-hidden">
                    {/* Inner Sidebar - Library */}
                    <div className="w-64 bg-white flex-shrink-0 flex flex-col hidden md:flex overflow-y-auto">
                        <div className="p-6">
                            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Library</h2>
                            <ul className="space-y-1">
                                <li>
                                    <button className="w-full flex items-center justify-between px-3 py-2 bg-emerald-50 text-emerald-600 rounded-lg text-sm font-semibold transition-colors">
                                        <div className="flex items-center gap-3">
                                            <Image
                                                src="/assets/Media library/mdi_folder-special.svg"
                                                alt="All Media"
                                                width={18}
                                                height={18}
                                                className="[filter:brightness(0)_invert(52%)_sepia(90%)_saturate(1352%)_hue-rotate(114deg)_brightness(101%)_contrast(101%)]"
                                            />
                                            All Media
                                        </div>
                                        <span className="text-xs font-bold">1,248</span>
                                    </button>
                                </li>
                                <li>
                                    <button className="w-full flex items-center justify-between px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg text-sm font-medium transition-colors">
                                        <div className="flex items-center gap-3">
                                            <Image
                                                src="/assets/Media library/material-symbols_image.svg"
                                                alt="Images"
                                                width={18}
                                                height={18}
                                                className="opacity-60"
                                            />
                                            Images
                                        </div>
                                        <span className="text-xs text-slate-400">842</span>
                                    </button>
                                </li>
                                <li>
                                    <button className="w-full flex items-center justify-between px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg text-sm font-medium transition-colors">
                                        <div className="flex items-center gap-3">
                                            <Image
                                                src="/assets/Media library/material-symbols_video-library.svg"
                                                alt="Videos"
                                                width={18}
                                                height={18}
                                                className="opacity-60"
                                            />
                                            Videos
                                        </div>
                                        <span className="text-xs text-slate-400">156</span>
                                    </button>
                                </li>
                                <li>
                                    <button className="w-full flex items-center justify-between px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg text-sm font-medium transition-colors">
                                        <div className="flex items-center gap-3">
                                            <Image
                                                src="/assets/Media library/mdi_psychology.svg"
                                                alt="AI Generated"
                                                width={18}
                                                height={18}
                                                className="opacity-60"
                                            />
                                            AI Generated
                                        </div>
                                        <span className="text-xs text-slate-400">250</span>
                                    </button>
                                </li>
                            </ul>
                        </div>

                        <div className="px-6 pb-4">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">User Folders</h2>
                                <button className="text-xs font-bold text-[#0be27d] transition-colors hover:text-[#09c46d]">+ New</button>
                            </div>
                            <ul className="space-y-1">
                                <li>
                                    <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-700 hover:bg-slate-50 rounded-lg text-sm font-medium transition-colors">
                                        <Image
                                            src="/assets/Media library/material-symbols_folder.svg"
                                            alt="Summer Campaign"
                                            width={18}
                                            height={18}
                                            className="[filter:brightness(0)_invert(84%)_sepia(57%)_saturate(557%)_hue-rotate(338deg)_brightness(102%)_contrast(98%)]"
                                        />
                                        Summer Campaign 24
                                    </button>
                                </li>
                                <li>
                                    <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg text-sm font-medium transition-colors">
                                        <Image
                                            src="/assets/Media library/material-symbols_folder (1).svg"
                                            alt="Product Launch"
                                            width={18}
                                            height={18}
                                            className="[filter:brightness(0)_invert(74%)_sepia(47%)_saturate(2013%)_hue-rotate(185deg)_brightness(102%)_contrast(102%)]"
                                        />
                                        Product Launch
                                    </button>
                                </li>
                                <li>
                                    <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg text-sm font-medium transition-colors">
                                        <Image
                                            src="/assets/Media library/material-symbols_folder (2).svg"
                                            alt="Brand Assets"
                                            width={18}
                                            height={18}
                                            className="[filter:brightness(0)_invert(47%)_sepia(80%)_saturate(3922%)_hue-rotate(248deg)_brightness(94%)_contrast(104%)]"
                                        />
                                        Brand Assets
                                    </button>
                                </li>
                            </ul>
                        </div>

                        <div className="mt-auto p-6 border-t border-slate-100">
                            <div className="flex justify-between items-end mb-2">
                                <span className="text-xs font-bold text-slate-700">Storage</span>
                                <span className="text-[10px] font-bold text-slate-500">8.4 GB / 20 GB</span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-4">
                                <div className="h-full bg-[#0be27d] rounded-full" style={{ width: '42%' }}></div>
                            </div>
                            <button className="w-full py-2 bg-[#0be27d] text-white text-xs font-bold rounded-lg hover:bg-emerald-600 transition-colors shadow-sm shadow-emerald-200">
                                Upgrade Plan
                            </button>
                        </div>
                    </div>

                    {/* Main Content Area - Grid */}
                    <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
                        <div className="mb-8">
                            <h1 className="text-2xl font-bold text-slate-900 mb-1">Summer Campaign 24</h1>
                            <p className="text-sm text-slate-500">24 assets in this folder • Last updated 2 hours ago</p>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 2xl:grid-cols-5 gap-6">
                            {assets.map((asset) => (
                                <div
                                    key={asset.id}
                                    onClick={() => setSelectedAssetId(asset.id)}
                                    className={`group relative bg-white rounded-xl p-3 shadow-sm border transition-all cursor-pointer hover:shadow-md
                           ${selectedAssetId === asset.id ? 'ring-2 ring-[#0be27d] border-transparent' : 'border-slate-200 hover:border-[#0be27d]/50'}
                        `}
                                >
                                    {/* Thumbnail */}
                                    <div className="aspect-square rounded-lg overflow-hidden bg-slate-100 relative mb-3">
                                        <img src={asset.url} alt={asset.name} className="w-full h-full object-cover" />

                                        {/* Type Badge */}
                                        <div className={`absolute top-2 left-2 px-1.5 py-0.5 rounded text-[10px] font-bold text-white
                              ${asset.type === 'AI GEN' ? 'bg-purple-600' : 'bg-slate-900/80 backdrop-blur-sm'}
                           `}>
                                            {asset.type}
                                        </div>

                                        {/* Duration for Video */}
                                        {asset.duration && (
                                            <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-sm text-[10px] font-bold text-white">
                                                {asset.duration}
                                            </div>
                                        )}

                                        {/* Platform Icon */}
                                        <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white shadow-sm flex items-center justify-center">
                                            {asset.platform === 'instagram' && <img src="/assets/applogos/instagram.svg" className="w-3.5 h-3.5" alt="Instagram" />}
                                            {asset.platform === 'twitter' && <img src="/assets/applogos/x.svg" className="w-3.5 h-3.5" alt="Twitter" />}
                                            {asset.platform === 'linkedin' && <img src="/assets/applogos/linkedin.svg" className="w-3.5 h-3.5" alt="LinkedIn" />}
                                            {asset.platform === 'facebook' && <img src="/assets/applogos/facebook.svg" className="w-3.5 h-3.5" alt="Facebook" />}
                                        </div>
                                    </div>

                                    {/* Info */}
                                    <div className="flex items-start justify-between gap-2">
                                        <p className="text-xs font-semibold text-slate-700 truncate flex-1" title={asset.name}>{asset.name}</p>
                                        <button className="text-slate-400 hover:text-slate-600">
                                            <span className="material-icons text-base">more_vert</span>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Details Panel */}
                    {selectedAsset && (
                        <div className="w-80 bg-white flex-shrink-0 flex flex-col h-full overflow-y-auto">
                            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                                <h3 className="font-bold text-slate-800">Asset Details</h3>
                                <button
                                    onClick={() => setSelectedAssetId(null)}
                                    className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors flex items-center justify-center"
                                >
                                    <Image
                                        src="/assets/Media library/button.p-1.svg"
                                        alt="Close"
                                        width={20}
                                        height={20}
                                        className="opacity-40"
                                    />
                                </button>
                            </div>

                            <div className="p-5 space-y-6">
                                {/* Preview */}
                                <div className="w-full aspect-video rounded-lg overflow-hidden bg-slate-100 shadow-sm border border-slate-100">
                                    <img src={selectedAsset.url} alt={selectedAsset.name} className="w-full h-full object-cover" />
                                </div>

                                {/* Basic Info */}
                                <div>
                                    <h4 className="font-bold text-slate-900 break-all mb-1">{selectedAsset.name}</h4>
                                    <p className="text-xs text-slate-500">Added by {selectedAsset.addedBy} • {selectedAsset.date}</p>
                                </div>

                                {/* Dimensions Grid */}
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="bg-slate-50 p-3 rounded-lg">
                                        <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Dimensions</p>
                                        <p className="text-sm font-semibold text-slate-800">{selectedAsset.dimensions}</p>
                                    </div>
                                    <div className="bg-slate-50 p-3 rounded-lg">
                                        <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Size</p>
                                        <p className="text-sm font-semibold text-slate-800">{selectedAsset.size}</p>
                                    </div>
                                </div>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2">
                                    {selectedAsset.tags.map(tag => (
                                        <span key={tag} className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-md hover:bg-slate-200 cursor-pointer transition-colors">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* AI Action */}
                                <button className="w-full py-2.5 bg-blue-50 text-blue-600 text-sm font-bold rounded-xl hover:bg-blue-100 transition-colors flex items-center justify-center gap-2">
                                    <Image
                                        src="/assets/Media library/si_ai-fill.svg"
                                        alt="AI Studio"
                                        width={18}
                                        height={18}
                                        className="[filter:brightness(0)_invert(31%)_sepia(94%)_saturate(3054%)_hue-rotate(218deg)_brightness(94%)_contrast(102%)]"
                                    />
                                    Edit in AI Studio
                                </button>

                                <div className="h-px bg-slate-100 w-full"></div>

                                {/* Usage History */}
                                <div>
                                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Usage History</h5>
                                    <div className="space-y-4">
                                        <div className="flex gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-pink-100 flex items-center justify-center flex-shrink-0 text-pink-600">
                                                <img src="/assets/applogos/instagram.svg" className="w-5 h-5" alt="Instagram" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-slate-800">Instagram Story Post</p>
                                                <p className="text-[10px] text-slate-500">Published 1 day ago • 2.4k views</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0 text-blue-600">
                                                <img src="/assets/applogos/linkedin.svg" className="w-5 h-5" alt="LinkedIn" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-slate-800">LinkedIn Campaign Ad</p>
                                                <p className="text-[10px] text-slate-500">Active • Scheduled 3 days ago</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Footer Actions */}
                                <div className="pt-4 space-y-3">
                                    <button className="w-full py-3 bg-[#0be27d] text-white text-sm font-bold rounded-xl hover:bg-[#09c46d] transition-colors shadow-lg shadow-emerald-200">
                                        Download Asset
                                    </button>
                                    <button className="w-full flex items-center justify-center gap-2 text-red-500 text-xs font-bold hover:text-red-700 transition-colors">
                                        <Image
                                            src="/assets/Media library/ic_baseline-delete.svg"
                                            alt="Delete"
                                            width={16}
                                            height={16}
                                            className="[filter:brightness(0)_invert(38%)_sepia(87%)_saturate(2536%)_hue-rotate(336deg)_brightness(101%)_contrast(101%)]"
                                        />
                                        Move to Trash
                                    </button>
                                </div>

                            </div>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}
