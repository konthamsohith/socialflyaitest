'use client';

import { useState } from 'react';

interface KeywordRulesModalProps {
    onClose: () => void;
}

export default function KeywordRulesModal({ onClose }: KeywordRulesModalProps) {
    const [rules, setRules] = useState([
        { id: 1, trigger: 'Contains "Crypto", "Wallet"', action: 'DELETE', status: true },
        { id: 2, trigger: 'Contains "Price", "Cost"', action: 'TAG: SALES', status: true },
    ]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden animate-in fade-in zoom-in duration-200">

                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#E6FFFA] flex items-center justify-center">
                            <img src="/assets/dashboard_icons/vpn_key.svg" alt="" className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-base font-bold text-slate-900 leading-tight">Keyword Rules</h2>
                            <p className="text-xs text-slate-400 font-medium">Configure automated actions based on specific triggers</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-1 hover:bg-slate-50 rounded-full transition-colors opacity-40">
                        <img src="/assets/dashboard_icons/material-symbols_closegrey.svg" alt="Close" className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-7">

                    {/* Create New Rule Section */}
                    <div className="bg-[#F8FAFC] rounded-lg p-5">
                        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-5">Create New Rule</h3>

                        <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-slate-700">If comment contains</label>
                                <input
                                    type="text"
                                    placeholder="e.g. 'sale', 'promo', 'discount'"
                                    className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-100 text-sm focus:outline-none placeholder:text-slate-300 font-medium"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-semibold text-slate-700">Then perform action</label>
                                <div className="relative">
                                    <select className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-100 text-sm appearance-none focus:outline-none cursor-pointer font-medium text-slate-600">
                                        <option>Auto Hide Comment</option>
                                        <option>Delete Comment</option>
                                        <option>Flag for Review</option>
                                    </select>
                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-30">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M6 9l6 6 6-6" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end mt-5">
                            <button className="bg-[#00E699] hover:bg-[#00D18B] text-white text-xs font-bold px-5 py-2 rounded-lg transition-all shadow-sm">
                                Add Rule
                            </button>
                        </div>
                    </div>

                    {/* Active Rules List */}
                    <div>
                        <h3 className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest mb-4 pl-1">Active Rules (3)</h3>

                        <div className="space-y-0.5">
                            {/* Table Header */}
                            <div className="grid grid-cols-12 px-2 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                <div className="col-span-6">Trigger</div>
                                <div className="col-span-4">Action</div>
                                <div className="col-span-2 text-right pr-2">Status</div>
                            </div>

                            {/* Rule Items */}
                            {rules.map((rule) => (
                                <div key={rule.id} className="grid grid-cols-12 items-center px-2 py-3 hover:bg-slate-50 rounded-lg transition-colors">
                                    <div className="col-span-6 text-sm font-semibold text-slate-700">{rule.trigger}</div>
                                    <div className="col-span-4">
                                        <span className={`px-2 py-0.5 rounded-md text-[9px] font-black tracking-wider ${rule.action === 'DELETE' ? 'bg-red-50 text-[#EF4444]' : 'bg-blue-50 text-[#2563EB]'
                                            }`}>
                                            {rule.action}
                                        </span>
                                    </div>
                                    <div className="col-span-2 flex justify-end pr-2">
                                        <div
                                            onClick={() => {
                                                setRules(rules.map(r => r.id === rule.id ? { ...r, status: !r.status } : r));
                                            }}
                                            className={`w-9 h-[18px] rounded-full relative cursor-pointer transition-colors ${rule.status ? 'bg-[#00E699]' : 'bg-slate-200'}`}
                                        >
                                            <div className={`absolute top-0.5 w-[14px] h-[14px] bg-white rounded-full transition-all ${rule.status ? 'right-0.5' : 'left-0.5 shadow-sm'}`} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="px-7 py-5 flex items-center justify-end gap-6 h-18 border-t border-slate-100">
                    <button
                        onClick={onClose}
                        className="text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
                    >
                        Close
                    </button>
                    <button className="px-6 py-2 bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-all shadow-md">
                        Save Changes
                    </button>
                </div>
            </div>

            {/* Backdrop click */}
            <div className="absolute inset-0 -z-10" onClick={onClose} />
        </div>
    );
}
