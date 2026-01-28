'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

// Basic Member Type for Edit Modal
interface Member {
    id: number;
    name: string;
    email: string;
    role: string;
    brands: string[];
    lastActive: string;
    avatar: string;
}

// Mock Data Initial
const initialTeamMembers: Member[] = [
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
    },
    { id: 4, name: 'Emma Wilson', email: 'emma.w@socialfly.ai', role: 'Editor', brands: ['SF', 'LX'], lastActive: '2 days ago', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
    { id: 5, name: 'James Rod', email: 'james.r@socialfly.ai', role: 'Viewer', brands: ['BR'], lastActive: '3 days ago', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' },
    { id: 6, name: 'Lisa Chang', email: 'lisa.c@socialfly.ai', role: 'Editor', brands: ['SF', '+1'], lastActive: '4 days ago', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
    { id: 7, name: 'Michael Brown', email: 'm.brown@socialfly.ai', role: 'Admin', brands: ['ALL'], lastActive: '1 week ago', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    { id: 8, name: 'Jessica Lee', email: 'jess.lee@socialfly.ai', role: 'Viewer', brands: ['LX'], lastActive: '1 week ago', avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656ec?w=100&h=100&fit=crop' },
    { id: 9, name: 'Robert Taylor', email: 'robert.t@socialfly.ai', role: 'Editor', brands: ['BR', '+3'], lastActive: '2 weeks ago', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop' },
    { id: 10, name: 'Emily Davis', email: 'emily.d@socialfly.ai', role: 'Viewer', brands: ['SF'], lastActive: '2 weeks ago', avatar: 'https://images.unsplash.com/photo-1524504388940-bdea6345cc2f?w=100&h=100&fit=crop' },
    { id: 11, name: 'William Turner', email: 'will.t@socialfly.ai', role: 'Editor', brands: ['LX'], lastActive: '3 weeks ago', avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=100&h=100&fit=crop' },
    { id: 12, name: 'Sophie White', email: 'sophie.w@socialfly.ai', role: 'Admin', brands: ['SF', 'BR'], lastActive: '1 month ago', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop' }
];

export default function TeamsPage() {
    const [members, setMembers] = useState(initialTeamMembers);

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    // Calculate pagination
    const totalPages = Math.ceil(members.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedMembers = members.slice(startIndex, endIndex);

    const [editingMember, setEditingMember] = useState<Member | null>(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    const handleDelete = (id: number) => {
        setMembers(members.filter(m => m.id !== id));
    };

    const handleEdit = (member: Member) => {
        setEditingMember(member);
        setIsEditModalOpen(true);
    };

    const handleSaveMember = (updatedMember: Member) => {
        setMembers(members.map(m => m.id === updatedMember.id ? updatedMember : m));
        setIsEditModalOpen(false);
        setEditingMember(null);
    };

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
                <div className="bg-white px-8 py-4 flex items-center justify-between sticky top-16 z-10">
                    <div className="flex items-center gap-4">
                        <FilterDropdown
                            label="All Roles"
                            options={['All Roles', 'Admin', 'Editor', 'Viewer', 'Contributor']}
                        />
                        <FilterDropdown
                            label="Activity : Active"
                            options={['All Statuses', 'Active', 'Inactive', 'Pending Invitation']}
                            variant="checkbox"
                            heading="Filter by Status"
                        />
                    </div>

                    <button className="flex items-center gap-2 px-4 py-2 bg-[#0be27d] hover:bg-[#09c46d] text-white rounded-lg text-sm font-bold transition-colors shadow-sm shadow-emerald-200">
                        <Image
                            src="/assets/Teams/material-symbols_add-rounded.svg"
                            alt="Add"
                            width={20}
                            height={20}
                        />
                        Invite Member
                    </button>
                </div>

                <div className="flex-1 w-full p-8 flex flex-col xl:flex-row gap-8 items-start">

                    {/* LEFT COLUMN - LIST */}
                    <div className="flex-1 w-full bg-white rounded-2xl overflow-hidden">
                        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                            <h2 className="font-bold text-slate-900 text-lg">Team Members <span className="text-slate-400 text-sm font-medium ml-2">12 members</span></h2>
                            <button className="text-slate-400 hover:text-slate-600">
                                <Image
                                    src="/assets/Teams/button.p-21.svg"
                                    alt="Filter"
                                    width={32}
                                    height={32}
                                />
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
                                    {paginatedMembers.map((member) => (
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
                                                    <button
                                                        onClick={() => handleEdit(member)}
                                                        className="p-1 hover:text-slate-600 hover:bg-slate-100 rounded transition-colors"
                                                    >
                                                        <Image
                                                            src="/assets/Teams/ic_baseline-edit.svg"
                                                            alt="Edit"
                                                            width={20}
                                                            height={20}
                                                        />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(member.id)}
                                                        className="p-1 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                                                    >
                                                        <Image
                                                            src="/assets/Teams/delete.svg"
                                                            alt="Delete"
                                                            width={20}
                                                            height={20}
                                                        />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="p-4 border-t border-slate-100 flex items-center justify-between">
                            <span className="text-xs text-slate-400 font-medium">
                                Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, members.length)} of {members.length} results
                            </span>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                    disabled={currentPage === 1}
                                    className="px-3 py-1 text-xs font-bold text-slate-400 hover:text-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Previous
                                </button>
                                <button
                                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                    disabled={currentPage === totalPages}
                                    className="px-3 py-1 text-xs font-bold text-slate-800 hover:text-slate-900 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN - SIDEBAR */}
                    <div className="w-full xl:w-96 space-y-6">

                        {/* Permissions Panel */}
                        <div className="bg-white rounded-2xl overflow-hidden">
                            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                                <h3 className="font-bold text-slate-900">AI Permissions</h3>
                                <Image
                                    src="/assets/Teams/mdi_psychology.svg"
                                    alt="Verified User"
                                    width={24}
                                    height={24}
                                />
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
                            <Image
                                src="/assets/Teams/Vector.svg"
                                alt="Bolt"
                                width={128}
                                height={128}
                                className="absolute -bottom-4 -right-4 text-white/10 rotate-12 opacity-10"
                            />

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
            <EditMemberModal
                member={editingMember}
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                onSave={handleSaveMember}
            />
        </DashboardLayout>
    );
}



interface EditMemberModalProps {
    member: Member | null;
    isOpen: boolean;
    onClose: () => void;
    onSave: (updatedMember: Member) => void;
}

function EditMemberModal({ member, isOpen, onClose, onSave }: EditMemberModalProps) {
    const [name, setName] = useState(member?.name || '');
    const [role, setRole] = useState(member?.role || '');

    useEffect(() => {
        if (member) {
            setName(member.name);
            setRole(member.role);
        }
    }, [member]);

    if (!isOpen || !member) return null;

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
            <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Edit Team Member</h3>

                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium focus:outline-none focus:border-[#0be27d]"
                        />
                    </div>

                    <div className="relative">
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Role</label>
                        <RoleDropdown value={role} onChange={setRole} />
                    </div>
                </div>

                <div className="flex justify-end gap-3 mt-6">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-slate-500 font-bold text-sm hover:text-slate-700 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => onSave({ ...member, name, role })}
                        className="px-4 py-2 bg-[#0be27d] hover:bg-[#09c46d] text-white rounded-lg text-sm font-bold transition-colors"
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}

interface FilterDropdownProps {
    label: string;
    options?: string[];
    variant?: 'list' | 'checkbox';
    heading?: string;
}

function FilterDropdown({ label, options, variant = 'list', heading }: FilterDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState(options ? options[0] : label);
    // For checkbox variant, simple state to track 'Active' as checked for demo
    const [checkedItems, setCheckedItems] = useState<string[]>(['Active']);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const toggleCheckbox = (option: string) => {
        if (checkedItems.includes(option)) {
            setCheckedItems(checkedItems.filter(item => item !== option));
        } else {
            setCheckedItems([...checkedItems, option]);
        }
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-[#F8FAFC] hover:bg-slate-200 text-slate-700 rounded border border-[#D7D7D7] text-xs font-bold transition-colors w-full justify-between min-w-[140px]"
            >
                {label}
                <Image
                    src="/assets/Teams/mynaui_chevron-up.svg"
                    alt="Expand"
                    width={16}
                    height={16}
                    className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>

            {isOpen && options && (
                <div className="absolute top-full left-0 mt-2 w-full min-w-[240px] bg-white rounded-xl shadow-xl shadow-slate-200 border border-slate-100 py-4 z-20 flex flex-col max-h-[300px] overflow-y-auto">
                    {heading && (
                        <div className="px-4 mb-3">
                            <h4 className="text-[10px] font-bold text-black uppercase tracking-wider">{heading}</h4>
                        </div>
                    )}

                    {options.map((option, index) => {
                        if (variant === 'checkbox') {
                            const isChecked = checkedItems.includes(option);
                            return (
                                <button
                                    key={index}
                                    onClick={() => toggleCheckbox(option)}
                                    className="px-4 py-3 flex items-center justify-between group hover:bg-slate-50 transition-colors"
                                >
                                    <span className={`text-xs font-bold ${isChecked ? 'text-slate-900' : 'text-slate-600'}`}>{option}</span>
                                    <div className={`w-5 h-5 rounded flex items-center justify-center border transition-all
                                        ${isChecked ? 'bg-[#0be27d] border-[#0be27d]' : 'border-slate-300 bg-white group-hover:border-[#0be27d]'}
                                    `}>
                                        {isChecked && (
                                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        )}
                                    </div>
                                </button>
                            );
                        } else {
                            return (
                                <button
                                    key={index}
                                    onClick={() => {
                                        setSelected(option);
                                        setIsOpen(false);
                                    }}
                                    className={`px-4 py-2.5 text-left text-xs font-bold transition-colors
                                        ${index === 0 ? 'text-[#0be27d]' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                                    `}
                                >
                                    {option}
                                </button>
                            );
                        }
                    })}

                    {variant === 'list' && (
                        <>
                            <div className="my-1 border-t border-slate-50"></div>

                            <button
                                onClick={() => setIsOpen(false)}
                                className="px-4 py-2.5 text-left text-[10px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider"
                            >
                                Reset Filters
                            </button>
                        </>
                    )}
                </div>
            )}
        </div>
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

function RoleDropdown({ value, onChange }: { value: string; onChange: (value: string) => void }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const roles = ['Admin', 'Editor', 'Viewer', 'Contributor'];

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-between w-full px-4 py-2 bg-[#F8FAFC] hover:bg-slate-200 text-slate-700 rounded border border-[#D7D7D7] text-sm font-bold transition-colors"
            >
                {value}
                <Image
                    src="/assets/Teams/mynaui_chevron-up.svg"
                    alt="Expand"
                    width={16}
                    height={16}
                    className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                />
            </button>

            {isOpen && (
                <div className="absolute top-full left-0 mt-1 w-full bg-white rounded border border-slate-100 py-1 z-20">
                    {roles.map((role) => (
                        <button
                            key={role}
                            type="button"
                            onClick={() => {
                                onChange(role);
                                setIsOpen(false);
                            }}
                            className={`w-full px-3 py-1.5 text-left text-xs font-bold transition-colors
                                ${value === role ? 'text-[#0be27d] bg-emerald-50' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
                            `}
                        >
                            {role}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
