'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { useState } from 'react';

// Mock Data for Feed
const feedItems = [
    {
        id: 1,
        platform: 'tiktok',
        author: {
            name: 'growth_hacker',
            handle: '@growth_hacker',
            avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop'
        },
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop', // Team working
        tags: ['TIKTOK', 'VIRAL'],
        title: '5 AI Tools that will save you 20+ hours a week in 2024',
        description: 'A breakdown of the newest productivity tools that are actually worth your time...',
        stats: {
            likes: '42.5k',
            comments: '812',
            shares: '12k'
        }
    },
    {
        id: 2,
        platform: 'instagram',
        author: {
            name: 'data_viz_master',
            handle: '@data_viz_master',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
        },
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop', // Analytics graph
        tags: ['INSTAGRAM'],
        title: 'Why your marketing dashboard is lying to you',
        description: 'The vanity metrics you should stop tracking and what matters instead for ROI.',
        stats: {
            likes: '12.1k',
            comments: '45',
            shares: null
        }
    },
    {
        id: 3,
        platform: 'twitter',
        author: {
            name: 'startup_logic',
            handle: '@startup_logic',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
        },
        image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800&h=600&fit=crop', // Woman laptop
        tags: ['X / TWITTER', 'THREAD'],
        title: 'How we scaled to $10k MRR in 3 months with 0 ads',
        description: 'A thread on organic growth strategies and building a community from scratch.',
        stats: {
            likes: '8,402',
            comments: '1,210', // Reposts in UI but using comment icon for now or specific
            shares: null
        }
    }
];

export default function InspirationPage() {
    const [activeTab, setActiveTab] = useState('Preferences');

    return (
        <DashboardLayout title="Inspiration">
            <div className="flex flex-col min-h-screen bg-slate-50">

                {/* Top Sub-Navigation */}
                <div className="sticky top-16 z-10 bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        {['Preferences', 'Competitors', 'Hashtags'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex items-center gap-2 text-sm font-bold transition-colors ${activeTab === tab
                                        ? 'text-[#0be27d]'
                                        : 'text-slate-400 hover:text-slate-600'
                                    }`}
                            >
                                {tab === 'Preferences' && <span className="material-icons text-lg">tune</span>}
                                {tab === 'Competitors' && <span className="material-icons text-lg">people</span>}
                                {tab === 'Hashtags' && <span className="material-icons text-lg">tag</span>}
                                {tab}
                            </button>
                        ))}
                    </div>

                    <button className="flex items-center gap-2 px-4 py-2 bg-[#0be27d] hover:bg-[#09c46d] text-white rounded-lg text-sm font-bold transition-colors shadow-sm shadow-emerald-200">
                        <span className="material-icons text-lg">bookmark</span>
                        Save Idea
                    </button>
                </div>

                <div className="flex-1 max-w-7xl mx-auto w-full p-8 flex gap-8 items-start">

                    {/* LEFT SIDEBAR - FILTERS */}
                    <div className="w-72 flex-shrink-0 space-y-8">

                        {/* Content Tone */}
                        <section>
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Content Tone</h3>
                            <div className="relative">
                                <select className="w-full appearance-none bg-slate-100 border-none rounded-lg py-2.5 px-4 text-sm font-medium text-slate-700 cursor-pointer hover:bg-slate-200 transition-colors focus:ring-2 focus:ring-[#0be27d]/20 outline-none">
                                    <option>Corporate & Professional</option>
                                    <option>Casual & Friendly</option>
                                    <option>Humorous & Witty</option>
                                </select>
                                <span className="material-icons absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-lg">
                                    expand_more
                                </span>
                            </div>
                            <p className="mt-2 text-[10px] text-slate-400">This affects the AI-generated remix style.</p>
                        </section>

                        {/* Focus Topics */}
                        <section>
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Focus Topics</h3>
                            <div className="flex flex-wrap gap-2">
                                {['AI Technology', 'SaaS Growth', 'Productivity', 'Marketing Tips', 'Remote Work'].map((topic) => (
                                    <span key={topic} className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${topic === 'AI Technology' || topic === 'Productivity'
                                            ? 'bg-emerald-50 text-[#0be27d]'
                                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                        }`}>
                                        {topic}
                                    </span>
                                ))}
                                <button className="px-3 py-1.5 rounded-full border border-dashed border-slate-300 text-slate-400 text-xs font-bold hover:border-[#0be27d] hover:text-[#0be27d] transition-colors flex items-center gap-1">
                                    <span className="material-icons text-xs">add</span> Add Topic
                                </button>
                            </div>
                        </section>

                        {/* Visual Themes */}
                        <section>
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Visual Themes</h3>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="aspect-square rounded-xl bg-gradient-to-br from-emerald-100 to-emerald-200 relative overflow-hidden group cursor-pointer border border-transparent hover:border-[#0be27d] transition-all">
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-12 h-12 rounded-full bg-white/30 backdrop-blur-md"></div>
                                    </div>
                                    <span className="absolute bottom-2 left-2 text-[10px] font-bold text-emerald-900 uppercase">Minimalist</span>
                                </div>
                                <div className="aspect-square rounded-xl bg-slate-900 relative overflow-hidden group cursor-pointer border border-transparent hover:border-[#0be27d] transition-all">
                                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1535295972055-1c762f4483e5?w=200')] bg-cover opacity-50"></div>
                                    <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white uppercase">Cyberpunk</span>
                                </div>
                                <div className="aspect-square rounded-xl bg-gradient-to-tr from-cyan-400 to-pink-500 relative overflow-hidden group cursor-pointer border border-transparent hover:border-[#0be27d] transition-all">
                                    <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white uppercase">Vibrant</span>
                                </div>
                                <div className="aspect-square rounded-xl bg-gradient-to-b from-indigo-500 to-purple-600 relative overflow-hidden group cursor-pointer border border-transparent hover:border-[#0be27d] transition-all">
                                    <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white uppercase">Gradients</span>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* MAIN CONTENT */}
                    <div className="flex-1 space-y-8">

                        {/* Header & Tabs */}
                        <div className="flex items-end justify-between">
                            <div>
                                <h1 className="text-2xl font-bold text-slate-900">Daily Inspiration</h1>
                                <p className="text-sm text-slate-500 mt-1">Trending content tailored to your brand preferences</p>
                            </div>

                            <div className="flex bg-slate-100 p-1 rounded-lg">
                                {['Trending', 'Newest', 'Most Shared'].map((filter, idx) => (
                                    <button
                                        key={filter}
                                        className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${idx === 0
                                                ? 'bg-white text-slate-900 shadow-sm'
                                                : 'text-slate-500 hover:text-slate-700'
                                            }`}
                                    >
                                        {filter}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Feed Grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                            {feedItems.map((item) => (
                                <div key={item.id} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm hover:shadow-md transition-all group">

                                    {/* Image Container */}
                                    <div className="aspect-[4/3] rounded-xl overflow-hidden relative bg-slate-100 mb-4">
                                        <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />

                                        {/* Tags */}
                                        <div className="absolute top-3 left-3 flex gap-2">
                                            {item.tags.map(tag => (
                                                <span key={tag} className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide
                                                    ${tag === 'TIKTOK' ? 'bg-black text-white' : ''}
                                                    ${tag === 'INSTAGRAM' ? 'bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white' : ''}
                                                    ${tag.includes('TWITTER') ? 'bg-slate-900 text-white' : ''}
                                                    ${tag === 'VIRAL' ? 'bg-[#0be27d] text-white' : ''}
                                                    ${tag === 'THREAD' ? 'bg-blue-500 text-white' : ''}
                                                `}>
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Content Info */}
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-2">
                                            <img src={item.author.avatar} alt={item.author.name} className="w-6 h-6 rounded-full object-cover" />
                                            <span className="text-xs font-bold text-slate-600">{item.author.handle}</span>
                                        </div>

                                        <div>
                                            <h3 className="font-bold text-slate-900 leading-tight mb-1 line-clamp-2">{item.title}</h3>
                                            <p className="text-xs text-slate-500 line-clamp-2">{item.description}</p>
                                        </div>

                                        {/* Stats */}
                                        <div className="flex items-center gap-4 py-2 border-t border-b border-slate-50">
                                            <div className="flex items-center gap-1.5 text-slate-400">
                                                <span className="material-icons text-sm">favorite</span>
                                                <span className="text-xs font-bold text-slate-600">{item.stats.likes}</span>
                                            </div>
                                            {item.stats.comments && (
                                                <div className="flex items-center gap-1.5 text-slate-400">
                                                    <span className="material-icons text-sm">mode_comment</span>
                                                    <span className="text-xs font-bold text-slate-600">{item.stats.comments}</span>
                                                </div>
                                            )}
                                            {item.stats.shares && (
                                                <div className="flex items-center gap-1.5 text-slate-400">
                                                    <span className="material-icons text-sm">share</span>
                                                    <span className="text-xs font-bold text-slate-600">{item.stats.shares}</span>
                                                </div>
                                            )}
                                            {item.tags.includes('TWITTER') && (
                                                <div className="flex items-center gap-1.5 text-slate-400">
                                                    <span className="material-icons text-sm">repeat</span>
                                                    <span className="text-xs font-bold text-slate-600">1,210</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="grid grid-cols-3 gap-2">
                                            <button className="flex items-center justify-center gap-1.5 py-2 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors text-slate-600 text-xs font-bold">
                                                <span className="material-icons text-sm">auto_fix_high</span>
                                                Remix
                                            </button>
                                            <button className="flex items-center justify-center gap-1.5 py-2 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors text-slate-600 text-xs font-bold">
                                                <span className="material-icons text-sm">flash_on</span>
                                                Gen
                                            </button>
                                            <button className="flex items-center justify-center gap-1.5 py-2 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors text-slate-600 text-xs font-bold">
                                                <span className="material-icons text-sm">event_note</span>
                                                Plan
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination / Load More */}
                        <div className="mt-8 flex justify-center">
                            <button className="px-6 py-3 bg-black text-white text-sm font-bold rounded-xl hover:bg-slate-800 transition-colors flex items-center gap-2">
                                <span className="material-icons text-lg animate-spin-slow">autorenew</span>
                                Update Feed
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
