'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { useState } from 'react';

// Mock Data
const plannedPosts = [
    {
        id: 1,
        platform: 'twitter',
        time: '09:00 AM',
        content: 'Morning workout tips for...',
        image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=100&h=100&fit=crop'
    },
    {
        id: 2,
        platform: 'instagram',
        time: '02:30 PM',
        content: 'Weekend getaway aesthetic...',
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=100&h=100&fit=crop'
    }
];

const draftPosts = [
    { id: 1, title: 'Product announcement draft...' },
    { id: 2, title: 'User testimonial quote...' }
];

const calendarEvents = [
    {
        id: 101,
        day: 12, // Mon
        platform: 'twitter',
        time: '09:00',
        title: 'Morning Tips Thread',
        color: 'bg-blue-50 text-blue-600',
        borderColor: 'border-blue-100'
    },
    {
        id: 102,
        day: 14, // Wed
        platform: 'instagram',
        time: '14:30',
        title: 'Brand Story Reel',
        color: 'bg-pink-50 text-pink-600',
        borderColor: 'border-pink-100'
    },
    {
        id: 103,
        day: 15, // Thu
        platform: 'twitter',
        time: '11:00',
        title: 'Quick Poll on Trends',
        color: 'bg-blue-50 text-blue-600',
        borderColor: 'border-blue-100'
    },
    {
        id: 104,
        day: 14, // Wed
        platform: 'linkedin',
        time: '17:00',
        title: 'Industry Insight Post',
        color: 'bg-indigo-50 text-indigo-600',
        borderColor: 'border-indigo-100'
    }
];

const weekDays = [
    { name: 'Mon', date: 12 },
    { name: 'Tue', date: 13 },
    { name: 'Wed', date: 14 },
    { name: 'Thu', date: 15 },
    { name: 'Fri', date: 16 },
    { name: 'Sat', date: 17 },
    { name: 'Sun', date: 18 },
];

export default function CalendarPage() {
    const [view, setView] = useState('Week');
    const [selectedBrand, setSelectedBrand] = useState('LinkedIn Brand');

    return (
        <DashboardLayout title="Calendar">
            <div className="flex flex-col h-[calc(100vh-64px)] bg-white">

                {/* Top Toolbar */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
                    <div className="flex items-center gap-6">
                        {/* Brand Selector */}
                        <div className="relative">
                            <button className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg text-sm font-bold text-slate-700 hover:bg-slate-200 transition-colors">
                                <span className="material-icons text-blue-600 text-lg">public</span>
                                {selectedBrand}
                                <span className="material-icons text-base">expand_more</span>
                            </button>
                        </div>

                        {/* Search */}
                        <div className="relative w-64">
                            <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
                            <input
                                type="text"
                                placeholder="Search posts..."
                                className="w-full pl-10 pr-4 py-1.5 bg-slate-50 border-none rounded-lg text-sm text-slate-700 placeholder:text-slate-400 focus:ring-2 focus:ring-[#0be27d]/20 outline-none"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex bg-slate-100 p-1 rounded-lg">
                            {['Week', 'Month', 'Day'].map((v) => (
                                <button
                                    key={v}
                                    onClick={() => setView(v)}
                                    className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${view === v
                                            ? 'bg-white text-slate-900 shadow-sm'
                                            : 'text-slate-500 hover:text-slate-700'
                                        }`}
                                >
                                    {v}
                                </button>
                            ))}
                        </div>

                        <button className="flex items-center gap-1 text-slate-500 text-xs font-bold hover:text-slate-700">
                            <span className="material-icons text-base">filter_list</span> Filters
                        </button>

                        <button className="flex items-center gap-1 text-slate-500 text-xs font-bold hover:text-slate-700">
                            <span className="material-icons text-base">schedule</span> UTC -05:00
                            <span className="material-icons text-base">expand_more</span>
                        </button>

                        <div className="h-6 w-px bg-slate-200 mx-2"></div>

                        <button className="px-4 py-2 bg-[#0be27d] hover:bg-[#09c46d] text-white rounded-lg text-sm font-bold transition-colors shadow-sm shadow-emerald-200">
                            Publish Now
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 bg-black hover:bg-slate-800 text-white rounded-lg text-sm font-bold transition-colors">
                            <span className="material-icons text-sm">edit_square</span>
                            Create Post
                        </button>
                    </div>
                </div>

                <div className="flex flex-1 overflow-hidden">

                    {/* LEFT QUEUE SIDEBAR */}
                    <div className="w-80 bg-slate-50/50 border-r border-slate-200 flex flex-col overflow-y-auto">
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-lg font-bold text-slate-900">Queue</h2>
                                <span className="bg-slate-200 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full">12 ITEMS</span>
                            </div>

                            {/* Planned Posts */}
                            <div className="mb-8">
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Planned Posts</h3>
                                <div className="space-y-3">
                                    {plannedPosts.map(post => (
                                        <div key={post.id} className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm cursor-grab active:cursor-grabbing hover:border-slate-300 transition-colors">
                                            <div className="flex gap-3">
                                                <img src={post.image} alt="Thumbnail" className="w-12 h-12 rounded-lg object-cover bg-slate-100" />
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center justify-between mb-1">
                                                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase
                                                            ${post.platform === 'twitter' ? 'bg-blue-100 text-blue-600' : ''}
                                                            ${post.platform === 'instagram' ? 'bg-pink-100 text-pink-600' : ''}
                                                        `}>
                                                            {post.platform}
                                                        </span>
                                                        <span className="text-[10px] text-slate-400">{post.time}</span>
                                                    </div>
                                                    <p className="text-xs font-medium text-slate-700 truncate">{post.content}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Backlog */}
                            <div>
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Backlog (Drafts)</h3>
                                <div className="space-y-3">
                                    {draftPosts.map(draft => (
                                        <div key={draft.id} className="bg-white p-3 rounded-xl border border-dashed border-slate-300 shadow-sm cursor-grab active:cursor-grabbing hover:border-[#0be27d] transition-colors group">
                                            <div className="flex items-center justify-between">
                                                <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded">Draft</span>
                                                <button className="text-slate-300 hover:text-slate-500">
                                                    <span className="material-icons text-base">more_horiz</span>
                                                </button>
                                            </div>
                                            <p className="text-xs font-medium text-slate-600 mt-2 truncate group-hover:text-slate-900">{draft.title}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT CALENDAR GRID */}
                    <div className="flex-1 overflow-y-auto bg-white flex flex-col">
                        {/* Calendar Header Row */}
                        <div className="grid grid-cols-7 border-b border-slate-200 sticky top-0 bg-white z-10">
                            {weekDays.map((day) => {
                                const isToday = day.date === 14; // Mock today
                                return (
                                    <div key={day.date} className={`py-4 text-center border-r border-slate-100 last:border-r-0 ${isToday ? 'bg-emerald-50/30' : ''}`}>
                                        <span className={`block text-xs font-bold uppercase mb-1 ${isToday ? 'text-[#0be27d]' : 'text-slate-400'}`}>
                                            {day.name}
                                        </span>
                                        <span className={`text-xl font-bold ${isToday ? 'text-[#0be27d]' : 'text-slate-900'}`}>
                                            {day.date}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Calendar Body */}
                        <div className="flex-1 grid grid-cols-7">
                            {weekDays.map((day) => {
                                const isToday = day.date === 14;
                                const dayEvents = calendarEvents.filter(e => e.day === day.date);

                                return (
                                    <div key={day.date} className={`min-h-[500px] border-r border-slate-100 last:border-r-0 p-2 space-y-2 group ${isToday ? 'bg-emerald-50/10' : ''}`}>

                                        {/* Events */}
                                        {dayEvents.map(event => (
                                            <div key={event.id} className={`p-2.5 rounded-lg border text-xs cursor-pointer hover:shadow-md transition-shadow
                                                ${event.color} ${event.borderColor}
                                            `}>
                                                <div className="flex items-center gap-2 mb-1">
                                                    {event.platform === 'twitter' && <img src="/assets/applogos/x.svg" className="w-3 h-3" alt="X" />}
                                                    {event.platform === 'instagram' && <img src="/assets/applogos/instagram.svg" className="w-3 h-3" alt="IG" />}
                                                    {event.platform === 'linkedin' && <img src="/assets/applogos/linkedin.svg" className="w-3 h-3" alt="LI" />}
                                                    <span className="font-bold opacity-80">{event.time}</span>
                                                </div>
                                                <p className="font-bold leading-tight line-clamp-2">{event.title}</p>
                                            </div>
                                        ))}

                                        {/* Hover Add Button */}
                                        <button className="w-full py-2 rounded-lg border-2 border-dashed border-transparent text-transparent group-hover:border-slate-200 group-hover:text-slate-300 hover:!border-[#0be27d] hover:!text-[#0be27d] transition-all flex items-center justify-center">
                                            <span className="material-icons">add</span>
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                </div>
            </div>
        </DashboardLayout>
    );
}
