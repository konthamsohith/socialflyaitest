'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { useState, Suspense, useRef, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import CreatePostModal from '@/components/modals/CreatePostModal';
import CalendarFilterModal from '@/components/modals/CalendarFilterModal';

// Mock Data
const plannedPosts = [
    {
        id: 1,
        platform: 'twitter',
        date: 'Oct 12',
        time: '09:00 AM',
        content: 'Morning workout tips for...',
        image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=100&h=100&fit=crop'
    },
    {
        id: 2,
        platform: 'instagram',
        date: 'Oct 14',
        time: '02:30 PM',
        content: 'Weekend getaway aesthetic...',
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=100&h=100&fit=crop'
    }
];

const draftPosts = [
    { id: 1, title: 'Product announcement draft...' },
    { id: 2, title: 'User testimonial quote...' }
];

const initialCalendarEvents = [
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

const monthDays = [
    { date: 27, prevMonth: true }, { date: 28, prevMonth: true }, { date: 29, prevMonth: true }, { date: 30, prevMonth: true }, { date: 31, prevMonth: true }, { date: 1, currentMonth: true }, { date: 2, currentMonth: true },
    { date: 3, currentMonth: true }, { date: 4, currentMonth: true }, { date: 5, currentMonth: true }, { date: 6, currentMonth: true }, { date: 7, currentMonth: true }, { date: 8, currentMonth: true }, { date: 9, currentMonth: true },
    { date: 10, currentMonth: true }, { date: 11, currentMonth: true }, { date: 12, currentMonth: true, isToday: true }, { date: 13, currentMonth: true }, { date: 14, currentMonth: true }, { date: 15, currentMonth: true }, { date: 16, currentMonth: true },
    { date: 17, currentMonth: true }, { date: 18, currentMonth: true }, { date: 19, currentMonth: true }, { date: 20, currentMonth: true }, { date: 21, currentMonth: true }, { date: 22, currentMonth: true }, { date: 23, currentMonth: true },
    { date: 24, currentMonth: true }, { date: 25, currentMonth: true }, { date: 26, currentMonth: true }, { date: 27, currentMonth: true }, { date: 28, currentMonth: true }, { date: 29, currentMonth: true }, { date: 30, currentMonth: true }
];

const monthEvents = [
    { day: 1, type: 'bar', color: 'bg-blue-500' },
    { day: 3, type: 'bar', color: 'bg-pink-500' },
    { day: 3, type: 'bar', color: 'bg-blue-500', width: 'w-2/3' },
    { day: 5, type: 'dot', color: 'bg-blue-500' },
    { day: 5, type: 'dot', color: 'bg-pink-500' },
    { day: 7, type: 'pill', text: 'Product Launch...', color: 'bg-blue-100 text-blue-600' },
    { day: 12, type: 'stack', items: [{ text: 'IG Story Recap', color: 'bg-pink-100 text-pink-600' }, { text: 'Thread: AI 101', color: 'bg-blue-100 text-blue-600' }] },
    { day: 13, type: 'dot', color: 'bg-blue-500' },
    { day: 21, type: 'dots', colors: ['bg-blue-500', 'bg-blue-300', 'bg-pink-500'] },
    { day: 18, type: 'pill', text: 'LinkedIn Article', color: 'bg-indigo-100 text-indigo-600' },
    { day: 28, type: 'pill', text: 'Weekly Wrap-up', color: 'bg-blue-100 text-blue-600' }
];

const dayViewEvents = [
    {
        id: 201,
        time: '10:15 AM',
        title: 'Mastering AI Efficiency',
        description: 'Discover tools revolutionizing workflows for designers.',
        platform: 'twitter',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=100&h=100&fit=crop',
        color: 'bg-white border-slate-100'
    },
    {
        id: 202,
        time: '10:15 AM',
        title: 'Mastering AI Efficiency',
        description: 'Discover tools revolutionizing workflows for designers.',
        platform: 'twitter',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=100&h=100&fit=crop',
        color: 'bg-white border-slate-100'
    },
    {
        id: 203,
        time: '12:45 PM',
        title: 'Eco-friendly Workspace Tour 🌿',
        description: 'Join us for a quick tour of our sustainable studio space. From recycled materials to energy-efficient lighting.',
        type: 'REEL/VIDEO',
        platform: 'instagram',
        image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=200&h=300&fit=crop',
        color: 'bg-white border-slate-100'
    }
];

function CalendarContent() {
    const [view, setView] = useState('Week');
    const [selectedBrand, setSelectedBrand] = useState('LinkedIn Brand');
    const [events, setEvents] = useState(initialCalendarEvents);
    const [showFilterModal, setShowFilterModal] = useState(false);
    const [showTimezoneDropdown, setShowTimezoneDropdown] = useState(false);
    const [selectedTimezone, setSelectedTimezone] = useState('GMT');
    const searchParams = useSearchParams();
    const showCreatePostModal = searchParams.get('modal') === 'create-post';

    const timezoneRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (timezoneRef.current && !timezoneRef.current.contains(event.target as Node)) {
                setShowTimezoneDropdown(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleDragStart = (e: React.DragEvent, id: number) => {
        e.dataTransfer.setData('eventId', id.toString());
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleDrop = (e: React.DragEvent, dayDate: number) => {
        e.preventDefault();
        const eventId = Number(e.dataTransfer.getData('eventId'));

        setEvents(prev => prev.map(event => {
            if (event.id === eventId) {
                return { ...event, day: dayDate };
            }
            return event;
        }));
    };

    return (
        <DashboardLayout title="Calendar">
            {showCreatePostModal && <CreatePostModal />}
            {showFilterModal && (
                <CalendarFilterModal
                    onClose={() => setShowFilterModal(false)}
                    onApply={(filters) => {
                        console.log('Filters applied:', filters);
                        setShowFilterModal(false);
                    }}
                />
            )}
            <div className="flex flex-col h-[calc(100vh-64px)] bg-white">

                {/* Top Toolbar */}
                <div className="flex items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-6">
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

                        <button
                            onClick={() => setShowFilterModal(true)}
                            className="flex items-center gap-1 text-slate-500 text-xs font-bold hover:text-slate-700"
                        >
                            <img src="/assets/dashboard_icons/filter_list.svg" alt="Filters" className="w-5 h-5" /> Filters
                        </button>

                        <div className="relative" ref={timezoneRef}>
                            <button
                                onClick={() => setShowTimezoneDropdown(!showTimezoneDropdown)}
                                className="flex items-center gap-1 text-slate-500 text-xs font-bold hover:text-slate-700"
                            >
                                <img src="/assets/dashboard_icons/schedule.svg" alt="TimeZone" className="w-5 h-5" />
                                {selectedTimezone === 'GMT' ? 'TimeZone' : selectedTimezone}
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={`opacity-60 transition-transform ${showTimezoneDropdown ? 'rotate-180' : ''}`}>
                                    <path d="M6 9l6 6 6-6" />
                                </svg>
                            </button>

                            {showTimezoneDropdown && (
                                <div className="absolute top-full text-xs left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-slate-100 py-1 z-50 max-h-80 overflow-y-auto">
                                    {[
                                        'UTC -12:00 (Baker Island)',
                                        'UTC -11:00 (American Samoa)',
                                        'UTC -10:00 (Hawaii)',
                                        'UTC -09:00 (Alaska)',
                                        'UTC -08:00 (Pacific Time)',
                                        'UTC -07:00 (Mountain Time)',
                                        'UTC -06:00 (Central Time)',
                                        'UTC -05:00 (Eastern Time)',
                                        'UTC -04:00 (Atlantic Time)',
                                        'UTC -03:00 (Brazil / Argentina)',
                                        'UTC +00:00 (GMT / London)',
                                        'UTC +01:00 (Central Europe)',
                                        'UTC +02:00 (Eastern Europe)',
                                        'UTC +03:00 (Moscow / Dubai)',
                                        'UTC +04:00 (UAE)',
                                        'UTC +05:00 (Pakistan)',
                                        'UTC +05:30 (India)',
                                        'UTC +06:00 (Bangladesh)',
                                        'UTC +07:00 (Thailand / Vietnam)',
                                        'UTC +08:00 (China / Singapore)',
                                        'UTC +09:00 (Japan / Korea)',
                                        'UTC +10:00 (Sydney)',
                                        'UTC +11:00 (Solomon Is.)',
                                        'UTC +12:00 (New Zealand)'
                                    ].map((tz) => (
                                        <button
                                            key={tz}
                                            onClick={() => {
                                                setSelectedTimezone(tz);
                                                setShowTimezoneDropdown(false);
                                            }}
                                            className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 hover:text-slate-900 font-medium whitespace-nowrap"
                                        >
                                            {tz}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="?modal=create-post"
                            scroll={false}
                            className="flex items-center gap-2 px-4 py-2 bg-[#0be27d] hover:bg-[#09c46d] text-white rounded-lg text-sm font-bold transition-colors shadow-sm shadow-emerald-200"
                        >
                            <img src="/assets/dashboard_icons/mdi_post-it-note-edit.svg" alt="Edit" className="w-4 h-4" />
                            Create Post
                        </Link>
                        <button className="px-4 py-2 bg-black hover:bg-slate-800 text-white rounded-lg text-sm font-bold transition-colors">
                            Publish Now
                        </button>
                    </div>
                </div>

                <div className="flex flex-1 overflow-hidden">

                    {/* LEFT QUEUE SIDEBAR */}
                    <div className="w-80 bg-slate-50/50 flex flex-col overflow-hidden">
                        <div className="p-6 pb-2 shrink-0">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-bold text-slate-900">Queue</h2>
                                <span className="bg-slate-200 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full">12 ITEMS</span>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 pt-4 custom-scrollbar">
                            {/* Planned Posts */}
                            <div className="mb-8">
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Planned Posts</h3>
                                <div className="space-y-3">
                                    {[...plannedPosts, ...plannedPosts, ...plannedPosts].map((post, idx) => ( // Duplicated for scroll testing
                                        <div key={`${post.id}-${idx}`} className="bg-white p-3 rounded-xl cursor-grab active:cursor-grabbing transition-colors">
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
                                                        <span className="text-[10px] text-slate-400">{post.date}</span>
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
                                    {[...draftPosts, ...draftPosts, ...draftPosts].map((draft, idx) => ( // Duplicated for scroll testing
                                        <div key={`${draft.id}-${idx}`} className="bg-white p-3 rounded-xl cursor-grab active:cursor-grabbing transition-colors group">
                                            <div className="flex items-center justify-between">
                                                <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded">Draft</span>
                                                <button className="text-slate-300 hover:text-slate-500">
                                                    <img src="/assets/dashboard_icons/more_horiz.svg" alt="More" className="w-5 h-5" />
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
                        {/* Calendar Header Row */}
                        {/* Calendar Header Row - Hide in Day View */}
                        {view !== 'Day' && (
                            <div className="grid grid-cols-7 sticky top-0 bg-white z-10">
                                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((dayName, i) => {
                                    // For Week view, we use the detailed object. For Month view, just the name. 
                                    const dayDate = view === 'Week' ? weekDays[i].date : null;
                                    const isToday = view === 'Week' && dayDate === 14;

                                    return (
                                        <div key={i} className={`py-4 text-center ${isToday ? 'bg-emerald-100/50' : ''}`}>
                                            <span className={`block text-xs font-bold uppercase mb-1 ${isToday ? 'text-[#0be27d]' : 'text-slate-400'}`}>
                                                {dayName}
                                            </span>
                                            {view === 'Week' && (
                                                <span className={`text-xl font-bold ${isToday ? 'text-[#0be27d]' : 'text-slate-900'}`}>
                                                    {dayDate}
                                                </span>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        )}

                        {/* Calendar Body */}
                        {view === 'Week' ? (
                            <div className="flex-1 grid grid-cols-7">
                                {weekDays.map((day) => {
                                    const isToday = day.date === 14;
                                    const dayEvents = events.filter(e => e.day === day.date);

                                    return (
                                        <div
                                            key={day.date}
                                            onDragOver={handleDragOver}
                                            onDrop={(e) => handleDrop(e, day.date)}
                                            className={`min-h-[500px] p-2 space-y-2 group transition-colors ${isToday ? 'bg-emerald-50/60' : 'hover:bg-slate-50'}`}
                                        >

                                            {/* Events */}
                                            {dayEvents.map(event => (
                                                <div
                                                    key={event.id}
                                                    draggable
                                                    onDragStart={(e) => handleDragStart(e, event.id)}
                                                    className={`p-2.5 rounded-lg border text-xs cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow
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
                        ) : view === 'Month' ? (
                            <div className="flex-1 grid grid-cols-7 grid-rows-5 h-full">
                                {monthDays.map((day, i) => {
                                    const dayEvent = monthEvents.find(e => e.day === day.date && day.currentMonth);

                                    return (
                                        <div key={i} className={`border-b border-slate-100 border-r last:border-r-0 p-2 relative ${day.isToday ? 'bg-emerald-50/30' : ''}`}>
                                            <span className={`text-xs font-bold ${day.prevMonth ? 'text-slate-300' : 'text-slate-900'} ${day.isToday ? 'text-[#0be27d]' : ''}`}>
                                                {day.date}
                                            </span>

                                            <div className="mt-2 space-y-1">
                                                {dayEvent && dayEvent.type === 'bar' && (
                                                    <div className={`h-1.5 rounded-full ${dayEvent.color} ${dayEvent.width || 'w-full'}`}></div>
                                                )}

                                                {dayEvent && dayEvent.type === 'dot' && (
                                                    <div className="flex gap-1">
                                                        <div className={`w-2 h-2 rounded-full ${dayEvent.color}`}></div>
                                                        {day.date === 5 && <div className="w-2 h-2 rounded-full bg-pink-500"></div>}
                                                    </div>
                                                )}

                                                {dayEvent && dayEvent.type === 'pill' && (
                                                    <div className={`px-2 py-1 rounded text-[10px] font-bold truncate ${dayEvent.color}`}>
                                                        {dayEvent.text}
                                                    </div>
                                                )}

                                                {dayEvent && dayEvent.type === 'stack' && dayEvent.items?.map((item, idx) => (
                                                    <div key={idx} className={`px-2 py-1 rounded text-[10px] font-bold truncate ${item.color}`}>
                                                        {item.text}
                                                    </div>
                                                ))}

                                                {dayEvent && dayEvent.type === 'dots' && (
                                                    <div className="flex gap-1">
                                                        {dayEvent.colors?.map((c, idx) => (
                                                            <div key={idx} className={`w-2 h-2 rounded-full ${c}`}></div>
                                                        ))}
                                                    </div>
                                                )}

                                                {day.isToday && dayEvent?.type === 'stack' && (
                                                    <div className="text-[10px] text-slate-400 pl-1 font-medium">+2 more</div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            // DAY VIEW
                            <div className="flex-1 overflow-y-auto relative bg-white">
                                {/* Time Grid */}
                                <div className="min-h-[1000px] py-4 relative">
                                    {/* Current Time Indicator (Mock at 10:00 AM) */}
                                    <div className="absolute top-[272px] left-0 z-20 flex items-center">
                                        <div className="w-20 hidden md:block"></div>
                                        <div className="w-12 h-px bg-[#0be27d] relative">
                                            <div className="absolute -left-1 -top-1 w-2 h-2 rounded-full bg-[#0be27d]"></div>
                                        </div>
                                    </div>

                                    {/* 10:30 Connector Line */}
                                    <div className="absolute top-[336px] left-0 z-10 flex items-center">
                                        <div className="w-20 hidden md:block"></div>
                                        <div className="h-px bg-[#0be27d] relative" style={{ width: '520px' }}>
                                            <div className="absolute -left-1 -top-1 w-2 h-2 rounded-full bg-[#0be27d]"></div>
                                        </div>
                                    </div>

                                    {/* 02:00 PM Connector Line */}
                                    <div className="absolute top-[784px] left-0 z-10 flex items-center">
                                        <div className="w-20 hidden md:block"></div>
                                        <div className="h-px bg-[#0be27d] relative" style={{ width: '48px' }}>
                                            <div className="absolute -left-1 -top-1 w-2 h-2 rounded-full bg-[#0be27d]"></div>
                                        </div>
                                    </div>

                                    {/* Time Slots */}
                                    {Array.from({ length: 11 }).map((_, i) => {
                                        const hour = i + 8; // Start at 8 AM
                                        const is12PM = hour === 12;
                                        const period = hour < 12 ? 'AM' : 'PM';
                                        const displayHour = hour <= 12 ? hour : hour - 12;
                                        const formattedHour = displayHour.toString().padStart(2, '0');
                                        const hourLabel = `${formattedHour} ${period}`;

                                        // Mock current time highlighting for 10 AM
                                        const isCurrentHour = hour === 10;

                                        return (
                                            <div key={i} className="flex relative h-32 group"> {/* 32 = 128px height per hour */}
                                                {/* Left Time Label */}
                                                <div className="w-20 flex-shrink-0 flex flex-col items-end pr-4 pt-0 relative border-r border-slate-100/50">
                                                    <span className={`text-xs font-bold -mt-2 bg-white pr-1 z-10 whitespace-nowrap ${isCurrentHour ? 'text-[#0be27d]' : 'text-slate-400/80'}`}>
                                                        {hourLabel}
                                                    </span>

                                                    {/* Quarter Hour Markers */}
                                                    <div className="flex-1 w-full flex flex-col justify-evenly items-end pr-1">
                                                        <span className="text-xs font-medium text-slate-300">{formattedHour}:15</span>
                                                        <span className="text-xs font-medium text-slate-300">{formattedHour}:30</span>
                                                        <span className="text-xs font-medium text-slate-300">{formattedHour}:45</span>
                                                    </div>
                                                </div>

                                                {/* Grid Lines */}
                                                <div className="flex-1 flex flex-col justify-evenly">
                                                    <div className="h-px bg-slate-100 w-full absolute top-0"></div>
                                                    <div className="h-px bg-slate-50 w-full"></div>
                                                    <div className="h-px bg-slate-50 w-full"></div>
                                                    <div className="h-px bg-slate-50 w-full"></div>
                                                </div>
                                            </div>
                                        );
                                    })}

                                    {/* Mock Events Overlay */}
                                    {/* Event 1 */}
                                    <div className="absolute top-[215px] left-32 flex gap-6">
                                        <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-sm flex gap-4 max-w-lg hover:shadow-md transition-shadow cursor-pointer">
                                            <img src={dayViewEvents[0].image} alt="Event" className="w-16 h-16 rounded-lg object-cover" />
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="bg-blue-100 text-blue-600 text-[10px] font-bold px-1.5 py-0.5 rounded">X / TWITTER</span>
                                                    <span className="text-xs text-slate-500 font-medium">{dayViewEvents[0].time}</span>
                                                    <button className="text-slate-300 hover:text-slate-500 ml-auto">
                                                        <img src="/assets/dashboard_icons/more_horiz.svg" alt="more options" className="w-5 h-5 pointer-events-none" />
                                                    </button>
                                                </div>
                                                <h3 className="text-sm font-bold text-slate-900">{dayViewEvents[0].title}</h3>
                                                <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{dayViewEvents[0].description}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="absolute top-[275px] left-[600px] flex gap-6">
                                        <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-sm flex gap-4 max-w-lg hover:shadow-md transition-shadow cursor-pointer">
                                            <img src={dayViewEvents[1].image} alt="Event" className="w-16 h-16 rounded-lg object-cover" />
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="bg-blue-100 text-blue-600 text-[10px] font-bold px-1.5 py-0.5 rounded">X / TWITTER</span>
                                                    <span className="text-xs text-slate-500 font-medium">{dayViewEvents[1].time}</span>
                                                    <button className="text-slate-300 hover:text-slate-500 ml-auto">
                                                        <img src="/assets/dashboard_icons/more_horiz.svg" alt="more options" className="w-5 h-5 pointer-events-none" />
                                                    </button>
                                                </div>
                                                <h3 className="text-sm font-bold text-slate-900">{dayViewEvents[1].title}</h3>
                                                <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{dayViewEvents[1].description}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Event 2 */}
                                    <div className="absolute top-[730px] left-32 flex gap-6">
                                        <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-sm flex gap-4 max-w-lg hover:shadow-md transition-shadow cursor-pointer">
                                            <img src={dayViewEvents[2].image} alt="Event" className="w-16 h-16 rounded-lg object-cover" />
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="bg-pink-100 text-pink-600 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">Instagram</span>
                                                    <span className="flex items-center gap-1 text-[10px] text-slate-500 font-bold bg-slate-100 px-1.5 py-0.5 rounded">
                                                        <span className="material-icons text-[10px]">videocam</span> 12:45 PM
                                                    </span>
                                                    <button className="text-slate-300 hover:text-slate-500 ml-auto">
                                                        <img src="/assets/dashboard_icons/more_horiz.svg" alt="more options" className="w-5 h-5 pointer-events-none" />
                                                    </button>
                                                </div>
                                                <h3 className="text-sm font-bold text-slate-900">{dayViewEvents[2].title}</h3>
                                                <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{dayViewEvents[2].description}</p>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </DashboardLayout>
    );
}

export default function CalendarPage() {
    return (
        <Suspense fallback={<div className="p-10 text-center">Loading Calendar...</div>}>
            <CalendarContent />
        </Suspense>
    );
}
