'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { useState } from 'react';
import CalendarFilterModal from '@/components/modals/CalendarFilterModal';
import KeywordRulesModal from '@/components/modals/KeywordRulesModal';
import BulkActionsPopup from '@/components/inbox/BulkActionsPopup';

// Mock Data
const messages = [
    {
        id: 1,
        user: 'Elena Rodriguez',
        handle: '@elena_rod',
        platform: 'linkedin',
        time: '2h ago',
        content: "Wow, this new collection looks amazing! Can't wait to see the full lineup next week. Are these available for pre-order yet?",
        badges: ['Positive', 'Inquiry'],
        actions: ['like', 'reply', 'hide', 'delete'],
        avatar: '/assets/avatars/sarah.png',
        flagged: false
    },
    {
        id: 2,
        user: 'Tyler Brooks',
        handle: '@t_brooks92',
        platform: 'instagram',
        time: '4h ago',
        content: 'Check out this free gift for early shoppers! Link in bio: bit.ly/free-summer-gift-24',
        badges: [],
        actions: ['keep', 'delete'],
        avatar: '/assets/avatars/user9928.png',
        flagged: true,
        flagReason: 'Link Detected'
    },
    {
        id: 3,
        user: 'Nathan Pierce',
        handle: '@npierce_official',
        platform: 'twitter',
        time: '6h ago',
        content: 'Is there a physical store in NYC where I can try these on? Love the aesthetic.',
        badges: ['Inquiry', 'NYC Area'],
        actions: ['like', 'reply', 'hide', 'delete'],
        avatar: '/assets/avatars/marcus.png',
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
    const [autoHideSpam, setAutoHideSpam] = useState(true);
    const [flagProfanity, setFlagProfanity] = useState(true);
    const [flaggedKeywords, setFlaggedKeywords] = useState(['SCAM', 'CRYPTO', 'FREE GIFT', 'OFFER']);
    const [showFilterModal, setShowFilterModal] = useState(false);
    const [showKeywordModal, setShowKeywordModal] = useState(false);
    const [showBulkActions, setShowBulkActions] = useState(false);

    const handleRemoveKeyword = (keywordToRemove: string) => {
        setFlaggedKeywords(flaggedKeywords.filter(kw => kw !== keywordToRemove));
    };

    return (
        <DashboardLayout title="Inbox">
            {showFilterModal && (
                <CalendarFilterModal
                    onClose={() => setShowFilterModal(false)}
                    onApply={(filters: any) => {
                        console.log('Filters applied:', filters);
                        setShowFilterModal(false);
                    }}
                />
            )}
            {showKeywordModal && (
                <KeywordRulesModal
                    onClose={() => setShowKeywordModal(false)}
                />
            )}
            <div className="pt-4 pr-6 pb-6 lg:pr-0">
                {/* Top Toolbar Container */}
                <div className="bg-white py-2 shadow-sm mb-8">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pl-4 pr-4">
                        <div className="flex items-center gap-2">
                            {/* Platform Buttons Container */}
                            <div className="flex gap-0 bg-[#F1F5F9] rounded-md p-0.5">
                                {['All Platforms', 'Instagram', 'LinkedIn'].map((platform) => (
                                    <button
                                        key={platform}
                                        onClick={() => setActiveTab(platform)}
                                        className={`px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap rounded-md ${platform === activeTab
                                            ? 'bg-[#0be27d] text-white shadow-sm'
                                            : 'text-slate-600 hover:text-slate-900 border-none bg-transparent'
                                            }`}
                                    >
                                        {platform}
                                    </button>
                                ))}
                            </div>

                            <div className="w-px h-6 bg-slate-300 mx-2"></div>

                            <button
                                onClick={() => setShowFilterModal(true)}
                                className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium text-sm px-2"
                            >
                                <img src="/assets/dashboard_icons/filter_list.svg" alt="Filters" className="w-5 h-5" />
                                Filters
                            </button>
                            <button
                                onClick={() => setShowKeywordModal(true)}
                                className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium text-sm px-2"
                            >
                                <img src="/assets/inbox-icons/key.svg" alt="Keyword Rules" className="w-5 h-5" />
                                Keyword Rules
                            </button>
                        </div>

                        <div className="relative">
                            <button
                                onClick={() => setShowBulkActions(!showBulkActions)}
                                className="flex items-center gap-2 text-slate-700 font-semibold text-sm bg-slate-50 hover:bg-slate-100 px-3 py-2 rounded-lg transition-all"
                            >
                                Bulk Actions
                                <img src="/assets/inbox-icons/Vector.svg" alt="Expand" className="w-4 h-4" />
                            </button>
                            {showBulkActions && (
                                <BulkActionsPopup onClose={() => setShowBulkActions(false)} />
                            )}
                        </div>
                    </div>
                </div>

                {/* Main Grid Layout */}
                <div className="grid grid-cols-12 gap-6 items-start px-6">

                    {/* Left Column: Moderation Rules (3 cols) */}
                    <div className="col-span-12 lg:col-span-3 space-y-6">

                        {/* Combined Settings Container */}
                        <div className="bg-white p-6 space-y-8 min-h-[80vh]">

                            {/* Rules Section */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Moderation Rules</h3>

                                {/* Rule Card 1 */}
                                <div className="bg-slate-50 p-4 rounded-xl flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 p-2">
                                            <img src="/assets/inbox-icons/auto_delete.svg" alt="Auto-Hide" className="w-full h-full" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-800">Auto-Hide Spam</p>
                                            <p className="text-[10px] text-slate-500">Link detection active</p>
                                        </div>
                                    </div>
                                    {/* Toggle Switch */}
                                    <div
                                        onClick={() => setAutoHideSpam(!autoHideSpam)}
                                        className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${autoHideSpam ? 'bg-[#0be27d]' : 'bg-slate-300'}`}
                                    >
                                        <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${autoHideSpam ? 'right-1' : 'left-1'}`}></div>
                                    </div>
                                </div>

                                {/* Rule Card 2 */}
                                <div className="bg-slate-50 p-4 rounded-xl flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 p-2">
                                            <img src="/assets/inbox-icons/hex_hazard.svg" alt="Flag" className="w-full h-full" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-800">Flag Profanity</p>
                                            <p className="text-[10px] text-slate-500">Notify admin instantly</p>
                                        </div>
                                    </div>
                                    {/* Toggle Switch */}
                                    <div
                                        onClick={() => setFlagProfanity(!flagProfanity)}
                                        className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${flagProfanity ? 'bg-[#0be27d]' : 'bg-slate-300'}`}
                                    >
                                        <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${flagProfanity ? 'right-1' : 'left-1'}`}></div>
                                    </div>
                                </div>
                            </div>

                            {/* Flagged Keywords */}
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Flagged Keywords</h3>
                                    <button className="text-xs font-bold text-[#0be27d]">+ Add</button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {flaggedKeywords.map(kw => {
                                        const isOffer = kw === 'OFFER';
                                        return (
                                            <span
                                                key={kw}
                                                className={`px-2 py-1 text-[10px] font-bold rounded flex items-center gap-1 group cursor-pointer ${isOffer ? 'hover:bg-slate-100' : 'hover:bg-red-100'}`}
                                                style={{
                                                    backgroundColor: isOffer ? '#F1F5F9' : '#FEF2F2',
                                                    color: isOffer ? '#475569' : '#DE3333'
                                                }}
                                            >
                                                {kw}
                                                <img
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleRemoveKeyword(kw);
                                                    }}
                                                    src={
                                                        kw === 'OFFER' ? "/assets/inbox-icons/material-symbols_close.svg" :
                                                            ['SCAM', 'CRYPTO', 'FREE GIFT'].includes(kw) ? "/assets/inbox-icons/material-symbols_close1.svg" :
                                                                "/assets/inbox-icons/x_remove.svg"
                                                    }
                                                    alt="Remove"
                                                    className="w-2.5 h-2.5"
                                                />
                                            </span>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Efficiency Tip */}
                            <div className="bg-emerald-50 rounded-xl p-4">
                                <div className="flex items-center gap-1 mb-1">
                                    <img src="/assets/inbox-icons/efficiency.svg" alt="Tip" className="w-4 h-4" />
                                    <p className="text-xs font-semibold text-[#0be27d]">Efficiency Tip</p>
                                </div>
                                <p className="text-xs text-slate-600 leading-relaxed">
                                    Using auto-hide for spam links saves an average of 4.5 hours per week.
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* Middle Column: Feed (6 cols) */}
                    <div className="col-span-12 lg:col-span-5 space-y-4">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`bg-white rounded-xl p-4 shadow-sm relative ${msg.flagged ? 'border border-red-100' : ''}`}>

                                {msg.flagged && (
                                    <div className="absolute -top-3 left-6 bg-[#EF4444] text-white text-[10px] font-bold px-3 py-1 rounded-lg shadow-sm">
                                        Flagged: {msg.flagReason}
                                    </div>
                                )}

                                {/* Header */}
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex items-center gap-3">
                                        <img src={msg.avatar} alt={msg.user} className="w-9 h-9 rounded-full object-cover border-2 border-white shadow-sm" />
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <p className="text-[13px] font-bold text-slate-900">{msg.user}</p>
                                                {msg.platform === 'linkedin' && <img src="/assets/applogos/linkedin.svg" className="w-4 h-4" alt="LinkedIn" />}
                                                {msg.platform === 'instagram' && <img src="/assets/applogos/instagram.svg" className="w-4 h-4" alt="Instagram" />}
                                                {msg.platform === 'twitter' && <img src="/assets/applogos/x.svg" className="w-4 h-4" alt="Twitter" />}
                                            </div>
                                            <p className="text-[11px] text-slate-400 font-medium">{msg.handle} • {msg.time}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        {msg.flagged ? (
                                            <div className="flex items-center gap-2">
                                                <button className="px-4 py-1.5 bg-[#0F172A] text-white text-[10px] font-bold rounded-lg hover:bg-slate-800 transition-colors shadow-sm">Keep</button>
                                                <button className="px-4 py-1.5 bg-[#FEF2F2] text-[#EF4444] text-[10px] font-bold rounded-lg hover:bg-red-100 transition-colors">Delete</button>
                                            </div>
                                        ) : (
                                            <div className="flex items-center gap-4">
                                                <button className="p-0.5 hover:bg-slate-50 rounded-full transition-colors"><img src="/assets/inbox-icons/gray_heart.svg" alt="Like" className="w-4 h-4" /></button>
                                                <button className="p-0.5 hover:bg-slate-50 rounded-full transition-colors"><img src="/assets/inbox-icons/gray_share.svg" alt="Reply" className="w-4 h-4" /></button>
                                                <button className="p-0.5 hover:bg-slate-50 rounded-full transition-colors"><img src="/assets/inbox-icons/gray_hide.svg" alt="Hide" className="w-4 h-4" /></button>
                                                <button className="p-0.5 hover:bg-slate-50 rounded-full transition-colors"><img src="/assets/inbox-icons/gray_delete.svg" alt="Delete" className="w-4 h-4" /></button>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className={msg.flagged ? 'bg-[#F8FAFC] p-3 rounded-lg' : ''}>
                                    <p className="text-[13px] text-slate-600 leading-relaxed font-medium">
                                        {msg.content}
                                    </p>
                                </div>

                                {/* Badges for non-flagged */}
                                {!msg.flagged && msg.badges.length > 0 && (
                                    <div className="flex items-center gap-2 mt-3">
                                        {msg.badges.map(badge => {
                                            const isPositive = badge === 'Positive';
                                            const isNYC = badge === 'NYC Area';
                                            return (
                                                <span
                                                    key={badge}
                                                    className={`px-2.5 py-0.5 text-[10px] font-bold rounded-md`}
                                                    style={{
                                                        backgroundColor: isPositive ? '#F0FDF4' : isNYC ? '#EFF6FF' : '#F1F5F9',
                                                        color: isPositive ? '#16A34A' : isNYC ? '#2563EB' : '#475569'
                                                    }}
                                                >
                                                    {badge}
                                                </span>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Right Column: Review & Stats (3 cols) */}
                    <div className="col-span-12 lg:col-span-4 space-y-6 pl-2">

                        {/* Combined Right Sidebar Container */}
                        <div className="bg-white p-6 space-y-8 min-h-[80vh]">

                            {/* Review Needed */}
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2 text-orange-500">
                                        <img src="/assets/inbox-icons/review.svg" alt="Review Needed" className="w-5 h-5" />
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

                                <div className="bg-slate-50 rounded-2xl p-5 mb-4">
                                    <div className="flex justify-between items-end mb-2">
                                        <span className="text-xs font-bold text-slate-700">Comments Moderated</span>
                                        <span className="text-sm font-bold text-[#0be27d]">142/200</span>
                                    </div>
                                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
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
            </div>
        </DashboardLayout>
    );
}