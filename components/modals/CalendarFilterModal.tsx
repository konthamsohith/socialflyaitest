'use client';

import { useState } from 'react';
import Image from 'next/image';

interface CalendarFilterModalProps {
    onClose: () => void;
    onApply: (filters: any) => void;
}

export default function CalendarFilterModal({ onClose, onApply }: CalendarFilterModalProps) {
    // Mock filter sections based on the image
    const sections = [
        {
            title: 'Sentiment',
            options: ['All', 'Positive', 'Neutral', 'Negative', 'Question', 'Sarcasm']
        },
        {
            title: 'Status',
            options: ['All', 'Unread', 'Read', 'Replied', 'Flagged', 'Hidden']
        },
        {
            title: 'Priority',
            options: ['All', 'High Risk', 'Medium', 'Low']
        },
        {
            title: 'Assignee',
            options: ['Unassigned', 'Assigned to Me', 'Specific Team Members']
        },
        {
            title: 'Platform',
            options: ['All', 'Instagram', 'LinkedIn', 'Twitter/X', 'Facebook', 'Youtube']
        },
        {
            title: 'Time Period',
            options: ['Last 24h', 'Last 7 days', 'Last 30 days', 'Custom Range']
        }
    ];

    const [selectedFilters, setSelectedFilters] = useState<Record<string, string>>({
        Sentiment: 'All',
        Status: 'All',
        Priority: 'All',
        Assignee: 'Unassigned',
        Platform: 'All',
        'Time Period': 'Last 24h'
    });

    const handleSelect = (category: string, option: string) => {
        setSelectedFilters(prev => ({
            ...prev,
            [category]: option
        }));
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-200">

                {/* Header */}
                <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                        <img src="/assets/dashboard_icons/filter_list.svg" alt="" className="w-5 h-5 text-slate-700" />
                        <h2 className="text-lg font-bold text-slate-900">Filters</h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setSelectedFilters({
                                Sentiment: 'All',
                                Status: 'All',
                                Priority: 'All',
                                Assignee: 'Unassigned',
                                Platform: 'All',
                                'Time Period': 'Last 24h'
                            })}
                            className="text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors"
                        >
                            Clear All
                        </button>
                        <button
                            onClick={() => onApply(selectedFilters)}
                            className="bg-[#0be27d] hover:bg-[#09c46d] text-white text-xs font-bold px-4 py-2 rounded-lg transition-colors"
                        >
                            Apply Filters
                        </button>
                    </div>
                </div>

                {/* Content Grid */}
                <div className="p-6 grid grid-cols-3 gap-y-6 gap-x-4">
                    {sections.map((section) => (
                        <div key={section.title} className="flex flex-col gap-3">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wide opacity-80 pl-1">{section.title}</h3>
                            <div className="space-y-2">
                                {section.options.map((option) => (
                                    <label key={option} className="flex items-center gap-2 cursor-pointer group">
                                        <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-all
                                    ${selectedFilters[section.title] === option
                                                ? 'border-[#0be27d] bg-[#0be27d]'
                                                : 'border-slate-300 group-hover:border-slate-400 bg-white'
                                            }
                                `}>
                                            {selectedFilters[section.title] === option && (
                                                <div className="w-1 h-1 bg-white rounded-full" />
                                            )}
                                        </div>
                                        <span className={`text-xs font-medium transition-colors ${selectedFilters[section.title] === option ? 'text-slate-900' : 'text-slate-600 group-hover:text-slate-800'
                                            }`}>
                                            {option}
                                        </span>
                                        <input
                                            type="radio"
                                            name={section.title}
                                            value={option}
                                            checked={selectedFilters[section.title] === option}
                                            onChange={() => handleSelect(section.title, option)}
                                            className="hidden"
                                        />
                                    </label>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

            </div>

            {/* Backdrop click to close */}
            <div className="absolute inset-0 -z-10" onClick={onClose}></div>
        </div>
    );
}
