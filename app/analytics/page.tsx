'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { useState } from 'react';

// Mock Data for Post Performance
const posts = [
    {
        id: 1,
        title: 'New features for our AI integration',
        tags: ['#ai', '#innovation', '#tech'],
        date: 'Oct 24, 2023',
        platform: 'facebook',
        impressions: '12,482',
        engagement: '5.8%',
        icon: 'emoji_events',
        iconColor: 'text-amber-400'
    },
    {
        id: 2,
        title: 'The ultimate guide to social fly...',
        tags: ['#marketing', '#tips'],
        date: 'Oct 22, 2023',
        platform: 'threads', // Using threads logo logic or alternate
        impressions: '8,103',
        engagement: '4.2%',
        icon: 'emoji_events',
        iconColor: 'text-amber-400'
    },
    {
        id: 3,
        title: 'Weekly team spotlight: Meet Sar...',
        tags: ['#culture', '#team'],
        date: 'Oct 20, 2023',
        platform: 'facebook',
        impressions: '4,520',
        engagement: '2.1%'
    },
    {
        id: 4,
        title: 'Office vibes today 🌿',
        tags: ['#startup', '#growth'],
        date: 'Oct 19, 2023',
        platform: 'facebook',
        impressions: '3,891',
        engagement: '1.8%'
    },
    {
        id: 5,
        title: 'Customer success story: How Br...',
        tags: ['#case-study', '#b2b'],
        date: 'Oct 18, 2023',
        platform: 'threads',
        impressions: '9,122',
        engagement: '3.9%'
    }
];

export default function AnalyticsPage() {
    return (
        <DashboardLayout title="Analytics">
            <div className="flex flex-col min-h-screen bg-slate-50">

                {/* Header Filters */}
                <div className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-16 z-10 shadow-sm">
                    <div className="flex items-center gap-4">
                        <FilterButton label="All Platforms" />
                        <div className="w-32 h-10 bg-slate-100 rounded-lg"></div> {/* Date Range Placeholder */}
                        <div className="w-32 h-10 bg-slate-100 rounded-lg"></div> {/* Post Type Placeholder */}
                        <FilterButton label="All Labels" />
                    </div>

                    <button className="flex items-center gap-2 px-4 py-2 bg-[#0be27d] hover:bg-[#09c46d] text-white rounded-lg text-sm font-bold transition-colors shadow-sm shadow-emerald-200">
                        <span className="material-icons text-lg">picture_as_pdf</span>
                        Export PDF Report
                    </button>
                </div>

                <div className="flex-1 max-w-7xl mx-auto w-full p-8 flex flex-col xl:flex-row gap-8 items-start">

                    {/* LEFT COLUMN - MAIN CONTENT */}
                    <div className="flex-1 w-full space-y-6">

                        {/* Quick Goal Card */}
                        <div className="bg-[#0be27d] rounded-2xl p-6 text-white relative overflow-hidden shadow-lg shadow-emerald-100">
                            <span className="material-icons absolute top-6 right-6 text-white/50 text-2xl">trending_up</span>

                            <h3 className="text-xs font-bold uppercase tracking-wider text-white/80 mb-2">Quick Goal</h3>
                            <div className="text-5xl font-bold mb-1">42,000</div>
                            <p className="text-sm text-white/90 mb-6">Impressions needed to reach Monthly Goal</p>

                            <div className="flex items-end justify-between text-[10px] font-bold uppercase tracking-wider mb-2">
                                <span>65% Achieved</span>
                                <span>8 Days Left</span>
                            </div>
                            <div className="w-full h-2 bg-black/20 rounded-full overflow-hidden">
                                <div className="h-full bg-white rounded-full" style={{ width: '65%' }}></div>
                            </div>
                        </div>

                        {/* Post Performance Table */}
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                                <h2 className="font-bold text-slate-900">Post Performance</h2>
                                <button className="flex items-center gap-1 text-xs font-bold text-[#0be27d]">
                                    Sorting by: <span className="text-slate-600">Engagement Rate</span>
                                    <span className="material-icons text-sm">arrow_downward</span>
                                </button>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="bg-slate-50 text-left">
                                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider w-1/3">Post Preview</th>
                                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Date</th>
                                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Platform</th>
                                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Impressions</th>
                                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Engagement</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {posts.map((post) => (
                                            <tr key={post.id} className="hover:bg-slate-50/50 transition-colors group">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-start gap-3">
                                                        {post.icon && (
                                                            <span className={`material-icons text-sm ${post.iconColor} mt-0.5`}>{post.icon}</span>
                                                        )}
                                                        <div>
                                                            <p className="font-bold text-slate-800 text-sm line-clamp-1">{post.title}</p>
                                                            <div className="flex flex-wrap gap-1 mt-1">
                                                                {post.tags.map(tag => (
                                                                    <span key={tag} className="text-[10px] text-slate-400">{tag}</span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-xs font-medium text-slate-500">{post.date}</td>
                                                <td className="px-6 py-4">
                                                    <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center">
                                                        {post.platform === 'facebook' && <img src="/assets/applogos/facebook.svg" className="w-3.5 h-3.5" alt="Facebook" />}
                                                        {post.platform === 'threads' && <span className="material-icons text-slate-600 text-sm">alternate_email</span>}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm font-bold text-slate-700 text-right">{post.impressions}</td>
                                                <td className="px-6 py-4 text-sm font-bold text-[#0be27d] text-right">{post.engagement}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="p-4 border-t border-slate-100 flex items-center justify-between">
                                <span className="text-xs text-slate-400 font-medium">Showing 1-10 of 124 posts</span>
                                <div className="flex gap-2">
                                    <button className="px-3 py-1 text-xs font-bold text-slate-400 hover:text-slate-600 disabled:opacity-50">Previous</button>
                                    <button className="px-3 py-1 text-xs font-bold text-slate-800 hover:text-slate-900">Next</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN - SIDEBAR */}
                    <div className="w-full xl:w-96 space-y-6">

                        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden">
                            {/* Decorative Background Blob */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full translate-x-1/3 -translate-y-1/3 blur-2xl"></div>

                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center text-[#0be27d]">
                                    <span className="material-icons text-sm">auto_awesome</span>
                                </div>
                                <h3 className="font-bold text-slate-900">AI Insights & Actions</h3>
                            </div>

                            {/* Repeat Themes */}
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Repeat Themes</span>
                                    <span className="px-1.5 py-0.5 bg-emerald-100 text-[#0be27d] text-[10px] font-bold rounded">Trending High</span>
                                </div>
                                <div className="space-y-3">
                                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                        <p className="text-xs font-bold text-slate-800 mb-1">Interactive Polls</p>
                                        <p className="text-[10px] text-slate-500 leading-relaxed">Engagement is +24% higher on posts featuring interactive elements.</p>
                                    </div>
                                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                        <p className="text-xs font-bold text-slate-800 mb-1">Behind the Scenes</p>
                                        <p className="text-[10px] text-slate-500 leading-relaxed">Video content showing team culture reaches 2x more new followers.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Avoid Formats */}
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Avoid Formats</span>
                                    <span className="px-1.5 py-0.5 bg-red-100 text-red-500 text-[10px] font-bold rounded">Declining</span>
                                </div>
                                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                    <p className="text-xs font-bold text-slate-800 mb-1">Long-form Static Text</p>
                                    <p className="text-[10px] text-slate-500 leading-relaxed">"Your audience's attention span has dropped. Consider converting text-heavy posts into 3-slide carousels for better retention."</p>
                                </div>
                            </div>

                            {/* Schedule Suggestions */}
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Schedule Suggestions</span>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between bg-emerald-50/50 p-2 rounded-lg border border-emerald-100">
                                        <div className="flex items-center gap-3">
                                            <div className="bg-[#0be27d] text-white px-2 py-1 rounded text-[10px] font-bold text-center leading-tight">
                                                TUE<br /><span className="text-sm">26</span>
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-slate-800">Tuesday at 9:15 AM</p>
                                                <p className="text-[10px] text-slate-500">Optimal for LinkedIn Reach</p>
                                            </div>
                                        </div>
                                        <button className="text-[#0be27d] hover:bg-emerald-100 p-1 rounded-full transition-colors">
                                            <span className="material-icons text-lg">add_circle_outline</span>
                                        </button>
                                    </div>

                                    <div className="flex items-center justify-between bg-slate-50 p-2 rounded-lg border border-slate-100">
                                        <div className="flex items-center gap-3">
                                            <div className="bg-slate-200 text-slate-500 px-2 py-1 rounded text-[10px] font-bold text-center leading-tight">
                                                FRI<br /><span className="text-sm">29</span>
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-slate-800">Friday at 6:00 PM</p>
                                                <p className="text-[10px] text-slate-500">Optimal for Instagram Reels</p>
                                            </div>
                                        </div>
                                        <button className="text-slate-400 hover:text-slate-600 hover:bg-slate-200 p-1 rounded-full transition-colors">
                                            <span className="material-icons text-lg">add_circle_outline</span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <button className="w-full py-3 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200">
                                View Detailed AI Forecast
                            </button>

                        </div>
                    </div>

                </div>
            </div>
        </DashboardLayout>
    );
}

function FilterButton({ label }: { label: string }) {
    return (
        <button className="flex items-center gap-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition-colors">
            {label}
            <span className="material-icons text-base">expand_more</span>
        </button>
    );
}
