'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { useState } from 'react';

// Mock Data
const messages = [
    {
        id: 1,
        user: 'Sarah Jenkins',
        handle: '@sarah_jenks',
        platform: 'linkedin',
        time: '2h ago',
        content: "Wow, this new collection looks amazing! Can't wait to see the full lineup next week. Are these available for pre-order yet?",
        badges: ['Positive', 'Inquiry'],
        actions: ['like', 'reply', 'hide', 'delete'],
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        flagged: false
    },
    {
        id: 2,
        user: 'User9928',
        handle: '@promo_dealz',
        platform: 'instagram',
        time: '4h ago',
        content: 'Check out this free gift for early shoppers! Link in bio: bit.ly/free-summer-gift-24',
        badges: [],
        actions: ['keep', 'delete'],
        avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop', // Placeholder
        flagged: true,
        flagReason: 'Link Detected'
    },
    {
        id: 3,
        user: 'Marcus Chen',
        handle: '@m_chen',
        platform: 'twitter',
        time: '6h ago',
        content: 'Is there a physical store in NYC where I can try these on? Love the aesthetic.',
        badges: ['Inquiry', 'NYC Area'],
        actions: ['like', 'reply', 'hide', 'delete'],
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
        flagged: false
    }
];

const reviewItems = [
    { platform: 'instagram', message: '"This product is absolute garbage, don\'t buy..."', reason: 'High Risk: Negative', time: '14m ago', status: 'critical' },
    { platform: 'linkedin', message: '"I have a question about the business license..."', reason: 'Action: Support Req.', time: '32m ago', status: 'info' },
    { platform: 'twitter', message: '"Check out my profile for crypto signals..."', reason: 'Auto-Flagged: Spam', time: '1h ago', status: 'spam' },
];

export default function InboxPage() {
    const [activeTab, setActiveTab] = useState('All Platforms');

    return (
        <DashboardLayout title="Inbox">
            <div className="p-6">
                {/* Top Toolbar */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
                    <div className="flex items-center gap-2">
                        <button className="px-4 py-2 bg-[#0be27d] text-white font-semibold rounded-lg text-sm shadow-sm transition-colors hover:bg-[#09c46d]">All Platforms</button>
                        <button className="px-4 py-2 bg-white text-slate-600 font-medium rounded-lg text-sm border border-slate-200 hover:bg-slate-50 transition-colors">Instagram</button>
                        <button className="px-4 py-2 bg-white text-slate-600 font-medium rounded-lg text-sm border border-slate-200 hover:bg-slate-50 transition-colors">LinkedIn</button>

                        <div className="w-px h-6 bg-slate-300 mx-2"></div>

                        <button className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium text-sm px-2">
                            <span className="material-icons text-lg">filter_list</span>
                            Filters
                        </button>
                        <button className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium text-sm px-2">
                            <span className="material-icons text-lg">vpn_key</span>
                            Keyword Rules
                        </button>
                    </div>

                    <button className="flex items-center gap-2 text-slate-700 font-semibold text-sm bg-white px-3 py-2 rounded-lg border border-transparent hover:border-slate-200 transition-all">
                        Bulk Actions
                        <span className="material-icons text-lg">expand_more</span>
                    </button>
                </div>

                {/* Main Grid Layout */}
                <div className="grid grid-cols-12 gap-6 items-start">

                    {/* Left Column: Moderation Rules (3 cols) */}
                    <div className="col-span-12 lg:col-span-3 space-y-6">

                        {/* Rules Section */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Moderation Rules</h3>

                            {/* Rule Card 1 */}
                            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                        <span className="material-icons text-sm">link_off</span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-800">Auto-Hide Spam</p>
                                        <p className="text-[10px] text-slate-500">Link detection active</p>
                                    </div>
                                </div>
                                {/* Toggle Switch */}
                                <div className="w-10 h-5 bg-[#0be27d] rounded-full relative cursor-pointer">
                                    <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                                </div>
                            </div>

                            {/* Rule Card 2 */}
                            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                                        <span className="material-icons text-sm">error_outline</span>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-800">Flag Profanity</p>
                                        <p className="text-[10px] text-slate-500">Notify admin instantly</p>
                                    </div>
                                </div>
                                {/* Toggle Switch */}
                                <div className="w-10 h-5 bg-[#0be27d] rounded-full relative cursor-pointer">
                                    <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                                </div>
                            </div>
                        </div>

                        {/* Flagged Keywords */}
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Flagged Keywords</h3>
                                <button className="text-xs font-bold text-[#0be27d] hover:underline">+ Add</button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {['SCAM', 'CRYPTO', 'FREE GIFT', 'OFFER'].map(kw => (
                                    <span key={kw} className="px-2 py-1 bg-red-50 text-red-500 text-[10px] font-bold rounded flex items-center gap-1 group cursor-pointer hover:bg-red-100">
                                        {kw}
                                        <span className="material-icons text-[10px] opacity-0 group-hover:opacity-100">close</span>
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Efficiency Tip */}
                        <div className="bg-emerald-50 rounded-2xl p-4 mt-8">
                            <p className="text-xs font-semibold text-[#0be27d] mb-1">Efficiency Tip</p>
                            <p className="text-xs text-slate-600 leading-relaxed">
                                Using auto-hide for spam links saves an average of 4.5 hours per week.
                            </p>
                        </div>

                    </div>

                    {/* Middle Column: Feed (6 cols) */}
                    <div className="col-span-12 lg:col-span-5 space-y-4">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`bg-white rounded-2xl p-5 shadow-sm border ${msg.flagged ? 'border-red-100' : 'border-slate-100'}`}>

                                {/* Header */}
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                        <img src={msg.avatar} alt={msg.user} className="w-10 h-10 rounded-full object-cover" />
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <p className="text-sm font-bold text-slate-900">{msg.user}</p>
                                                {msg.platform === 'linkedin' && <img src="/assets/applogos/linkedin.svg" className="w-4 h-4" alt="LinkedIn" />}
                                                {msg.platform === 'instagram' && <img src="/assets/applogos/instagram.svg" className="w-4 h-4" alt="Instagram" />}
                                                {msg.platform === 'twitter' && <img src="/assets/applogos/x.svg" className="w-4 h-4" alt="Twitter" />}
                                            </div>
                                            <p className="text-xs text-slate-500">{msg.handle} • {msg.time}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-400">
                                        {msg.flagged ? (
                                            <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-1 rounded-full">Flagged: {msg.flagReason}</span>
                                        ) : (
                                            <>
                                                <button className="hover:text-red-500"><span className="material-icons text-lg">favorite_border</span></button>
                                                <button className="hover:text-blue-500"><span className="material-icons text-lg">reply</span></button>
                                                <button className="hover:text-slate-600"><span className="material-icons text-lg">visibility_off</span></button>
                                                <button className="hover:text-red-600"><span className="material-icons text-lg">delete_outline</span></button>
                                            </>
                                        )}
                                    </div>
                                </div>

                                {/* Content */}
                                <p className="text-sm text-slate-700 leading-relaxed mb-4">
                                    {msg.content}
                                </p>

                                {/* Badges or Flags */}
                                {msg.flagged ? (
                                    <div className="flex items-center justify-end gap-2 mt-2">
                                        <button className="px-4 py-1.5 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800">Keep</button>
                                        <button className="px-4 py-1.5 bg-red-50 text-red-500 text-xs font-bold rounded-lg hover:bg-red-100">Delete</button>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2">
                                        {msg.badges.map(badge => (
                                            <span key={badge} className={`px-2 py-1 text-[10px] font-bold rounded ${badge === 'Positive' ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-600'}`}>
                                                {badge}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Right Column: Review & Stats (3 cols) */}
                    <div className="col-span-12 lg:col-span-4 space-y-6 pl-2">

                        {/* Review Needed */}
                        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2 text-orange-500">
                                    <span className="material-icons text-lg">assignment_late</span>
                                    <h3 className="text-sm font-bold">Review Needed</h3>
                                </div>
                                <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 text-xs font-bold flex items-center justify-center">12</span>
                            </div>

                            <div className="space-y-4">
                                {reviewItems.map((item, idx) => (
                                    <div key={idx} className="p-3 bg-slate-50 rounded-xl relative group cursor-pointer hover:bg-slate-100 transition-colors">
                                        <div className="flex justify-between items-start mb-1">
                                            <p className="text-[10px] text-slate-400 capitalize">{item.platform}</p>
                                            <p className="text-[10px] text-slate-400">{item.time}</p>
                                        </div>
                                        <p className="text-xs font-medium text-slate-800 mb-2 line-clamp-2">{item.message}</p>
                                        <div className="flex items-center justify-between">
                                            <span className={`text-[10px] font-bold flex items-center gap-1 ${item.status === 'critical' ? 'text-red-500' :
                                                item.status === 'spam' ? 'text-slate-500' : 'text-blue-500'
                                                }`}>
                                                <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                                                {item.reason}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Daily Progress */}
                        <div>
                            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Daily Progress</h3>

                            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 mb-4">
                                <div className="flex justify-between items-end mb-2">
                                    <span className="text-xs font-bold text-slate-700">Comments Moderated</span>
                                    <span className="text-sm font-bold text-[#0be27d]">142/200</span>
                                </div>
                                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-[#0be27d] rounded-full" style={{ width: '71%' }}></div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-slate-50 p-4 rounded-2xl">
                                    <p className="text-[10px] text-slate-500 mb-1">Avg Response</p>
                                    <p className="text-lg font-bold text-slate-800">12m</p>
                                </div>
                                <div className="bg-slate-50 p-4 rounded-2xl">
                                    <p className="text-[10px] text-slate-500 mb-1">Auto-Hidden</p>
                                    <p className="text-lg font-bold text-slate-800">84</p>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </DashboardLayout>
    );
}
