'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/layout/DashboardLayout';

const platforms = [
    {
        id: 'linkedin',
        name: 'LinkedIn',
        description: 'Professional posts, articles, and audience analytics.',
        logo: '/assets/applogos/linkedin.svg',
        color: '#0077B5'
    },
    {
        id: 'instagram',
        name: 'Instagram',
        description: 'Posts, Reels, Stories, and follower insights.',
        logo: '/assets/applogos/instagram.svg',
        color: '#E4405F'
    },
    {
        id: 'tiktok',
        name: 'TikTok',
        description: 'Video scheduling, trends, and performance data.',
        logo: '/assets/applogos/tiktok.svg',
        color: '#000000'
    },
    {
        id: 'twitter',
        name: 'X (Twitter)',
        description: 'Real-time updates, threads, and engagement tracking.',
        logo: '/assets/applogos/x.svg',
        color: '#000000'
    },
    {
        id: 'facebook',
        name: 'Facebook',
        description: 'Manage pages, groups, and ad performance.',
        logo: '/assets/applogos/facebook.svg',
        color: '#1877F2'
    },
    {
        id: 'youtube',
        name: 'YouTube',
        description: 'Upload videos, Shorts, and monitor channel growth.',
        logo: '/assets/applogos/youtube.svg',
        color: '#FF0000'
    },
    {
        id: 'pinterest',
        name: 'Pinterest',
        description: 'Schedule Pins, organize boards, and visual search data.',
        logo: '/assets/applogos/pinterest.svg', // Placeholder path, will need asset or fallback
        color: '#BD081C'
    },
];

export default function SelectPlatformPage() {
    const router = useRouter();
    const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);

    const handleContinue = () => {
        if (selectedPlatform) {
            // Navigate to authentication step (to be implemented)
            console.log('Selected:', selectedPlatform);
        }
    };

    return (
        <DashboardLayout title="Connect New Account">
            <div className="p-8 max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-12">
                    <div className="flex items-center gap-4">
                        <Link
                            href="/connections"
                            className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-700">
                                <path d="M19 12H5" />
                                <path d="M12 19l-7-7 7-7" />
                            </svg>
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">Select Platform</h1>
                            <p className="text-sm text-slate-500">Choose a social network to connect to your workspace.</p>
                        </div>
                    </div>

                    {/* Stepper */}
                    <div className="flex items-center gap-4">
                        {/* Step 1: Platform */}
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-[#0BE27D] text-white flex items-center justify-center text-sm font-bold shadow-sm shadow-emerald-200">
                                1
                            </div>
                            <span className="text-sm font-bold text-slate-900">Platform</span>
                        </div>
                        <div className="w-12 h-px bg-slate-200"></div>

                        {/* Step 2: Authenticate */}
                        <div className="flex items-center gap-2 opacity-50">
                            <div className="w-8 h-8 rounded-full border-2 border-slate-200 text-slate-400 flex items-center justify-center text-sm font-bold">
                                2
                            </div>
                            <span className="text-sm font-medium text-slate-500">Authenticate</span>
                        </div>
                        <div className="w-12 h-px bg-slate-200"></div>

                        {/* Step 3: Configure */}
                        <div className="flex items-center gap-2 opacity-50">
                            <div className="w-8 h-8 rounded-full border-2 border-slate-200 text-slate-400 flex items-center justify-center text-sm font-bold">
                                3
                            </div>
                            <span className="text-sm font-medium text-slate-500">Configure</span>
                        </div>
                    </div>
                </div>

                {/* Platform Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {platforms.map((platform) => (
                        <button
                            key={platform.id}
                            onClick={() => setSelectedPlatform(platform.id)}
                            className={`
                group relative bg-white rounded-3xl p-8 text-center transition-all duration-300 border
                ${selectedPlatform === platform.id
                                    ? 'border-[#0BE27D] shadow-[0_0_0_2px_#0BE27D] bg-emerald-50/10'
                                    : 'border-white hover:border-slate-200 shadow-sm hover:shadow-md'
                                }
              `}
                        >
                            <div className="w-20 h-20 mx-auto bg-slate-50 rounded-[24px] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                {platform.id === 'pinterest' ? (
                                    // Fallback for Pinterest since asset might be missing
                                    <svg className="w-10 h-10 text-[#BD081C]" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.399.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.951-7.252 4.173 0 7.41 2.967 7.41 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.367 18.62 0 12.017 0z" />
                                    </svg>
                                ) : (
                                    <div className="w-12 h-12 relative">
                                        <Image
                                            src={platform.logo}
                                            alt={platform.name}
                                            fill
                                            className="object-contain"
                                        />
                                    </div>
                                )}
                            </div>

                            <h3 className="text-lg font-bold text-slate-900 mb-2">{platform.name}</h3>
                            <p className="text-xs text-slate-500 leading-relaxed px-4">
                                {platform.description}
                            </p>
                        </button>
                    ))}

                    {/* Coming Soon Card */}
                    <div className="bg-slate-50 rounded-3xl p-8 text-center border border-dashed border-slate-200 flex flex-col items-center justify-center opacity-70">
                        <div className="w-20 h-20 rounded-[24px] bg-slate-100 flex items-center justify-center mb-6">
                            <span className="material-icons text-slate-400 text-3xl">+</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-400 mb-2">Coming Soon</h3>
                        <p className="text-xs text-slate-400 leading-relaxed px-4">
                            We&apos;re adding more platforms every month.
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex justify-between items-center bg-white border-t border-slate-100 -mx-8 -mb-8 p-8 mt-auto sticky bottom-0">
                    <div className="flex items-center gap-2 text-slate-400 text-xs">
                        <img src="/assets/dashboard_icons/material-symbols_info.svg" alt="Info" className="w-4 h-4" />
                        Select a platform to proceed to authentication.
                    </div>
                    <button
                        onClick={handleContinue}
                        disabled={!selectedPlatform}
                        className={`
                flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all
                ${selectedPlatform
                                ? 'bg-[#0BE27D] hover:bg-[#09c46d] text-white shadow-lg shadow-emerald-200'
                                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            }
              `}
                    >
                        Continue
                        <img src="/assets/dashboard_icons/line-md_arrow-right.svg" alt="Arrow Right" className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </DashboardLayout>
    );
}
