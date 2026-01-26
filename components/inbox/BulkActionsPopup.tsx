'use client';

import React from 'react';

interface BulkActionsPopupProps {
    onClose: () => void;
}

const menuItems = [
    { label: 'Mark as Read', icon: '/assets/dashboard_icons/mark_email_read.svg' },
    { label: 'Auto-Reply to Selected', icon: '/assets/dashboard_icons/smart_toy.svg' },
    { label: 'Assign to Team Member', icon: '/assets/dashboard_icons/person_add.svg' },
    { label: 'Hide Comments', icon: '/assets/dashboard_icons/Hidecomments.svg' },
    { label: 'Delete Selected', icon: '/assets/dashboard_icons/Delete.svg', isDanger: true },
    { label: 'Export Data', icon: '/assets/dashboard_icons/Export.svg' },
];

export default function BulkActionsPopup({ onClose }: BulkActionsPopupProps) {
    return (
        <>
            {/* Backdrop for closing */}
            <div className="fixed inset-0 z-[60]" onClick={onClose}></div>

            <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100 py-3 z-[70] animate-in fade-in zoom-in duration-100 origin-top-right">
                <div className="flex flex-col">
                    {menuItems.map((item, index) => (
                        <button
                            key={index}
                            onClick={onClose}
                            className={`flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50 transition-colors w-full text-left group
                                ${item.isDanger ? 'text-[#F87171]' : 'text-slate-700'}`}
                        >
                            <img
                                src={item.icon}
                                alt=""
                                className={`w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity ${item.isDanger ? '' : 'brightness-0'}`}
                            />
                            <span className="text-sm font-bold tracking-tight">{item.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </>
    );
}
