'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { useState } from 'react';

// Mock Data
const teamMembers = [
    {
        id: 1,
        name: 'Marcus Chen',
        email: 'marcus@socialfly.ai',
        role: 'Editor',
        brands: ['SF', 'BR', '+2'],
        lastActive: '2 mins ago',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
    },
    {
        id: 2,
        name: 'Sarah Jenkins',
        email: 'sarah.j@socialfly.ai',
        role: 'Admin',
        brands: ['LX', '+8'],
        lastActive: '1 hour ago',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    },
    {
        id: 3,
        name: 'David Miller',
        email: 'd.miller@socialfly.ai',
        role: 'Viewer',
        brands: ['SF'],
        lastActive: 'Yesterday',
        avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop'
    }
];

export default function TeamsPage() {
    const [toggles, setToggles] = useState({
        videoCreation: true,
        contentStudio: true,
        analyticsExport: false,
        commentModeration: true
    });

    const handleToggle = (key: keyof typeof toggles) => {
        setToggles(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <DashboardLayout title="Teams">
            <div className="flex flex-col min-h-screen bg-slate-50">

                {/* Header Filter Bar */}
                <div className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-16 z-10 shadow-sm">
                    <div className="flex items-center gap-4">
                        <FilterDropdown label="All Roles" />
                        <FilterDropdown label="Activity : Active" />
                        <FilterDropdown label="All Departments" />
                    </div>

                    <button className="flex items-center gap-2 px-4 py-2 bg-[#0be27d] hover:bg-[#09c46d] text-white rounded-lg text-sm font-bold transition-colors shadow-sm shadow-emerald-200">
                        <span className="material-icons text-lg">add</span>
                        Invite Member
                    </button>
                </div>

                <div className="flex-1 max-w-7xl mx-auto w-full p-8 flex flex-col xl:flex-row gap-8 items-start">

                    {/* LEFT COLUMN - LIST */}
                    <div className="flex-1 w-full bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                            <h2 className="font-bold text-slate-900 text-lg">Team Members <span className="text-slate-400 text-sm font-medium ml-2">12 members</span></h2>
                            <button className="text-slate-400 hover:text-slate-600">
                                <span className="material-icons">filter_list</span>
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-slate-50/50 text-left">
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Member Name</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Role</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Connected Brands</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Last Active</th>
                                        <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {teamMembers.map((member) => (
                                        <tr key={member.id} className="hover:bg-slate-50/50 transition-colors cursor-pointer group">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full object-cover bg-slate-200" />
                                                    <div>
                                                        <p className="font-bold text-slate-900 text-sm">{member.name}</p>
                                                        <p className="text-xs text-slate-400">{member.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2.5 py-1 rounded-md text-xs font-bold
                                                    ${member.role === 'Admin' ? 'bg-purple-50 text-purple-600' : ''}
                                                    ${member.role === 'Editor' ? 'bg-blue-50 text-blue-600' : ''}
                                                    ${member.role === 'Viewer' ? 'bg-slate-100 text-slate-600' : ''}
                                                `}>
                                                    {member.role}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex -space-x-2">
                                                    {member.brands.map((brand, i) => (
                                                        <div key={i} className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white
                                                            ${brand === 'SF' ? 'bg-indigo-500' : ''}
                                                            ${brand === 'BR' ? 'bg-orange-500' : ''}
                                                            ${brand === 'LX' ? 'bg-emerald-500' : ''}
                                                            ${brand.startsWith('+') ? 'bg-slate-200 text-slate-500' : ''}
                                                        `}>
                                                            {brand}
                                                        </div>
                                                    ))}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-slate-500 font-medium">{member.lastActive}</td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2 text-slate-400">
                                                    <button className="p-1 hover:text-slate-600 hover:bg-slate-100 rounded transition-colors">
                                                        <span className="material-icons text-lg">edit</span>
                                                    </button>
                                                    <button className="p-1 hover:text-red-500 hover:bg-red-50 rounded transition-colors">
                                                        <span className="material-icons text-lg">delete</span>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="p-4 border-t border-slate-100 flex items-center justify-between">
                            <span className="text-xs text-slate-400 font-medium">Showing 1 to 3 of 12 results</span>
                            <div className="flex gap-2">
                                <button className="px-3 py-1 text-xs font-bold text-slate-400 hover:text-slate-600 disabled:opacity-50">Previous</button>
                                <button className="px-3 py-1 text-xs font-bold text-slate-800 hover:text-slate-900">Next</button>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN - SIDEBAR */}
                    <div className="w-full xl:w-96 space-y-6">

                        {/* Permissions Panel */}
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                                <h3 className="font-bold text-slate-900">AI Permissions</h3>
                                <span className="material-icons text-[#0be27d] text-lg">verified_user</span>
                            </div>

                            <div className="p-6 space-y-6">
                                {/* User Banner */}
                                <div className="bg-emerald-50 rounded-xl p-3 flex items-center gap-3">
                                    <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop" alt="Marcus" className="w-10 h-10 rounded-full object-cover" />
                                    <div>
                                        <p className="text-[10px] uppercase font-bold text-emerald-600 mb-0.5">Managing permissions for</p>
                                        <p className="text-sm font-bold text-slate-900">Marcus Chen</p>
                                    </div>
                                </div>

                                {/* Toggles */}
                                <div className="space-y-4">
                                    <ToggleItem
                                        label="AI Video Creation"
                                        desc="Generate TikTok & Reels with AI"
                                        isOn={toggles.videoCreation}
                                        onToggle={() => handleToggle('videoCreation')}
                                    />
                                    <ToggleItem
                                        label="AI Content Studio"
                                        desc="Access copy generation tools"
                                        isOn={toggles.contentStudio}
                                        onToggle={() => handleToggle('contentStudio')}
                                    />
                                    <ToggleItem
                                        label="Analytics Export"
                                        desc="Export PDF/CSV reports"
                                        isOn={toggles.analyticsExport}
                                        onToggle={() => handleToggle('analyticsExport')}
                                    />
                                    <ToggleItem
                                        label="Comment Moderation"
                                        desc="AI auto-reply and sentiment"
                                        isOn={toggles.commentModeration}
                                        onToggle={() => handleToggle('commentModeration')}
                                    />
                                </div>

                                <button className="w-full py-3 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200">
                                    Save Permissions
                                </button>

                                <p className="text-[10px] text-center text-slate-400">Last modified by Sarah J. on Oct 14, 2023</p>
                            </div>
                        </div>

                        {/* Pro Tip Card */}
                        <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-white relative overflow-hidden shadow-lg shadow-indigo-200">
                            {/* Decorative Lightning */}
                            <span className="material-icons absolute -bottom-4 -right-4 text-9xl text-white/10 rotate-12">bolt</span>

                            <p className="text-[10px] font-bold uppercase tracking-wider text-white/80 mb-2">Pro Tip</p>
                            <h3 className="text-lg font-bold mb-2">Automate Access</h3>
                            <p className="text-xs text-white/90 leading-relaxed mb-6">Set up department rules to automatically assign permissions based on roles.</p>

                            <button className="px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg text-xs font-bold transition-colors">
                                Configure Rules
                            </button>
                        </div>

                    </div>

                </div>
            </div>
        </DashboardLayout>
    );
}

function FilterDropdown({ label }: { label: string }) {
    return (
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition-colors">
            {label}
            <span className="material-icons text-base">expand_more</span>
        </button>
    );
}

function ToggleItem({ label, desc, isOn, onToggle }: { label: string, desc: string, isOn: boolean, onToggle: () => void }) {
    return (
        <div className="flex items-center justify-between">
            <div>
                <p className="text-xs font-bold text-slate-800">{label}</p>
                <p className="text-[10px] text-slate-400">{desc}</p>
            </div>
            <button
                onClick={onToggle}
                className={`w-10 h-6 rounded-full p-1 transition-colors duration-200 ease-in-out ${isOn ? 'bg-[#0be27d]' : 'bg-slate-200'}`}
            >
                <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 ease-in-out ${isOn ? 'translate-x-4' : 'translate-x-0'}`}></div>
            </button>
        </div>
    );
}
