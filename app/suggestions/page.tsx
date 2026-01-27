'use client';

import { useState } from 'react';
import Image from 'next/image';
import DashboardLayout from '@/components/layout/DashboardLayout';

function ChevronDown({ className = '' }: { className?: string }) {
  return (
    <svg className={`w-6 h-6 text-slate-400 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
    </svg>
  );
}

interface Suggestion {
  id: string;
  imageUrl: string;
  title: string;
  description: string;
  platform: string;
  platformLogo: string;
  priority: 'High Potential' | 'Viral Views' | 'High Impact';
  priorityColor: string;
}

const suggestions: Suggestion[] = [
  {
    id: '1',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop',
    title: 'Behind the Scenes: AI Tools',
    description: 'Users in your network are engaging heavily with workflow reveals. Share a carousel showing your desktop setup and the top 3 AI tools that powered your latest project.',
    platform: 'LinkedIn',
    platformLogo: '/assets/applogos/linkedin.svg',
    priority: 'High Potential',
    priorityColor: 'bg-emerald-500',
  },
  {
    id: '2',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop',
    title: 'Behind the Scenes: AI Tools',
    description: 'Users in your network are engaging heavily with workflow reveals. Share a carousel showing your desktop setup and the top 3 AI tools that powered your latest project.',
    platform: 'LinkedIn',
    platformLogo: '/assets/applogos/linkedin.svg',
    priority: 'Viral Views',
    priorityColor: 'bg-yellow-400',
  },
  {
    id: '3',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop',
    title: 'Behind the Scenes: AI Tools',
    description: 'Users in your network are engaging heavily with workflow reveals. Share a carousel showing your desktop setup and the top 3 AI tools that powered your latest project.',
    platform: 'LinkedIn',
    platformLogo: '/assets/applogos/linkedin.svg',
    priority: 'High Potential',
    priorityColor: 'bg-emerald-500',
  },
  {
    id: '4',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop',
    title: 'Behind the Scenes: AI Tools',
    description: 'Users in your network are engaging heavily with workflow reveals. Share a carousel showing your desktop setup and the top 3 AI tools that powered your latest project.',
    platform: 'LinkedIn',
    platformLogo: '/assets/applogos/linkedin.svg',
    priority: 'High Impact',
    priorityColor: 'bg-blue-500',
  },
  {
    id: '5',
    imageUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=250&fit=crop',
    title: 'Product Tutorial Series',
    description: 'Create educational content that demonstrates your product features in action.',
    platform: 'YouTube',
    platformLogo: '/assets/applogos/youtube.svg',
    priority: 'High Potential',
    priorityColor: 'bg-emerald-500',
  },
];

export default function SuggestionsPage() {
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  return (
    <DashboardLayout title="Dashboard Home">
      <div className="bg-slate-50 min-h-screen">
        <div className="flex">
          {/* Main Content */}
          <div className="flex-1 p-8">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-[30px] font-bold text-slate-900 tracking-tight mb-2">All Recommendations</h1>
              <p className="text-sm text-slate-500">AI-powered strategies to boost your account health.</p>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-4 mb-8">
              {/* Platform Filter */}
              <div className="relative">
                <button className="flex items-center justify-between gap-3 px-3 py-2 bg-white border-[1.5px] border-slate-200 rounded-full hover:border-slate-300 transition-colors min-w-[204px]">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Platform</span>
                  <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>

              {/* Priority Filter */}
              <div className="relative">
                <button className="flex items-center justify-between gap-3 px-3 py-2 bg-white border-[1.5px] border-slate-200 rounded-full hover:border-slate-300 transition-colors min-w-[204px]">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Priority</span>
                  <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>

              {/* Category Filter */}
              <div className="relative">
                <button className="flex items-center justify-between gap-3 px-3 py-2 bg-white border-[1.5px] border-slate-200 rounded-full hover:border-slate-300 transition-colors min-w-[204px]">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">Category</span>
                  <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Suggestions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
              {suggestions.slice(0,5).map((suggestion) => (
                <div key={suggestion.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow w-[380px]">
                  {/* Image Section */}
                  <div className="relative h-[213px] overflow-hidden">
                    <Image
                      src={suggestion.imageUrl}
                      alt={suggestion.title}
                      fill
                      className="object-cover"
                    />
                    {/* Badges Overlay */}
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      {/* Platform Badge */}
                      <div className="flex items-center gap-1.5 bg-black rounded px-2 py-1">
                        <div className="w-3.5 h-3.5 relative">
                          <Image
                            src={suggestion.platformLogo}
                            alt={suggestion.platform}
                            fill
                            className="object-contain"
                          />
                        </div>
                        <span className="text-[10px] font-bold text-white">{suggestion.platform}</span>
                      </div>
                      {/* Priority Badge */}
                      <div className={`${suggestion.priorityColor} rounded px-2 py-1`}>
                        <span className="text-[10px] font-bold text-white">{suggestion.priority}</span>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-3">{suggestion.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed mb-6 line-clamp-3">{suggestion.description}</p>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-3">
                      <button className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white py-2.5 rounded-xl font-bold text-xs transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                        </svg>
                        <span>Create Post</span>
                      </button>
                      <button className="px-4 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl font-bold text-xs transition-colors">
                        Save for Later
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="w-80 bg-white pt-8 px-6">
            {/* Strategy Metrics Title */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 relative">
                <Image
                  src="/assets/inappicons/grow.svg"
                  alt="Growth"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-base font-bold text-slate-900">Strategy Metrics</h3>
            </div>

            {/* Projected Impact Card */}
            <div className="bg-emerald-50 rounded-2xl p-5 mb-8">
              <p className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider mb-4">Projected Impact</p>
              
              <div className="space-y-5">
                {/* Potential Growth */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-700">Potential Growth</span>
                    <span className="text-xs font-bold text-emerald-600">+5.2%</span>
                  </div>
                  <div className="w-full bg-emerald-200 rounded-full h-1.5">
                    <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                </div>

                {/* Engagement Boost */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-700">Engagement Boost</span>
                    <span className="text-xs font-bold text-emerald-600">+12.8%</span>
                  </div>
                  <div className="w-full bg-emerald-200 rounded-full h-1.5">
                    <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>

                {/* Consistency Score */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-700">Consistency Score</span>
                    <span className="text-xs font-bold text-emerald-600">+4.0%</span>
                  </div>
                  <div className="w-full bg-emerald-200 rounded-full h-1.5">
                    <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '40%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Top Suggestions by Priority */}
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-4">Top Suggestions by Priority</p>
              
              <div className="space-y-3">
                {/* Run Weekly Polls */}
                <div className="bg-slate-50 rounded-xl p-3 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <div className="w-6 h-6 relative">
                      <Image
                        src="/assets/inappicons/analytics.svg"
                        alt="Analytics"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Run Weekly Polls</p>
                    <p className="text-[10px] text-slate-500">LinkedIn Priority</p>
                  </div>
                </div>

                {/* Optimize Reels Tags */}
                <div className="bg-slate-50 rounded-xl p-3 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <div className="w-5 h-5 relative">
                      <Image
                        src="/assets/inappicons/insta_reels.svg"
                        alt="Reels"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Optimize Reels Tags</p>
                    <p className="text-[10px] text-slate-500">Instagram Growth</p>
                  </div>
                </div>

                {/* Morning Post Window */}
                <div className="bg-slate-50 rounded-xl p-3 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-yellow-100 flex items-center justify-center flex-shrink-0">
                    <div className="w-5 h-5 relative">
                      <Image
                        src="/assets/inappicons/schedule_post.svg"
                        alt="Schedule"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Morning Post Window</p>
                    <p className="text-[10px] text-slate-500">General Consistency</p>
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
