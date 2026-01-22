'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import SuggestionCard from '@/components/suggestions/SuggestionCard';

interface Suggestion {
  id: string;
  imageUrl: string;
  title: string;
  description: string;
  platform: string;
  priority: 'high' | 'medium' | 'low';
  projectedEngagement: string;
  category: string;
}

const suggestions: Suggestion[] = [
  {
    id: '1',
    imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600',
    title: 'Celebrate Team Success Stories',
    description: 'Share your team\'s recent achievements and milestones to build brand authenticity and employee engagement.',
    platform: 'LinkedIn',
    priority: 'high',
    projectedEngagement: '8.2K expected',
    category: 'Team Culture',
  },
  {
    id: '2',
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600',
    title: 'Industry Insights & Trends',
    description: 'Position your brand as a thought leader by sharing valuable insights about the latest industry trends.',
    platform: 'Instagram',
    priority: 'medium',
    projectedEngagement: '5.4K expected',
    category: 'Thought Leadership',
  },
  {
    id: '3',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600',
    title: 'Behind the Scenes Content',
    description: 'Give your audience a peek behind the curtain to humanize your brand and build connection.',
    platform: 'TikTok',
    priority: 'high',
    projectedEngagement: '12.1K expected',
    category: 'Brand Story',
  },
  {
    id: '4',
    imageUrl: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600',
    title: 'Product Tutorial Series',
    description: 'Create educational content that demonstrates your product features in action.',
    platform: 'YouTube',
    priority: 'medium',
    projectedEngagement: '6.8K expected',
    category: 'Educational',
  },
  {
    id: '5',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600',
    title: 'Customer Success Spotlight',
    description: 'Highlight how your customers are achieving success with your product or service.',
    platform: 'LinkedIn',
    priority: 'high',
    projectedEngagement: '9.5K expected',
    category: 'Social Proof',
  },
  {
    id: '6',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600',
    title: 'Quick Tips & Hacks',
    description: 'Share bite-sized tips that provide immediate value to your audience.',
    platform: 'Instagram',
    priority: 'low',
    projectedEngagement: '4.2K expected',
    category: 'Tips & Tricks',
  },
];

export default function SuggestionsPage() {
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredSuggestions = suggestions.filter((suggestion) => {
    if (selectedPlatform !== 'all' && suggestion.platform.toLowerCase() !== selectedPlatform.toLowerCase()) {
      return false;
    }
    if (selectedPriority !== 'all' && suggestion.priority !== selectedPriority) {
      return false;
    }
    if (selectedCategory !== 'all' && suggestion.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  return (
    <DashboardLayout title="Content Suggestions">
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">AI Content Suggestions</h1>
          <p className="text-slate-600">
            Discover personalized content ideas powered by AI to boost your engagement
          </p>
        </div>

        <div className="flex gap-6">
          {/* Main Content */}
          <div className="flex-1">
            {/* Filters */}
            <div className="flex items-center gap-4 mb-6">
              <select
                value={selectedPlatform}
                onChange={(e) => setSelectedPlatform(e.target.value)}
                className="px-4 py-2 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              >
                <option value="all">All Platforms</option>
                <option value="linkedin">LinkedIn</option>
                <option value="instagram">Instagram</option>
                <option value="tiktok">TikTok</option>
                <option value="youtube">YouTube</option>
                <option value="facebook">Facebook</option>
              </select>

              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
                className="px-4 py-2 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              >
                <option value="all">All Priorities</option>
                <option value="high">High Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="low">Low Priority</option>
              </select>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              >
                <option value="all">All Categories</option>
                <option value="Team Culture">Team Culture</option>
                <option value="Thought Leadership">Thought Leadership</option>
                <option value="Brand Story">Brand Story</option>
                <option value="Educational">Educational</option>
                <option value="Social Proof">Social Proof</option>
                <option value="Tips & Tricks">Tips & Tricks</option>
              </select>
            </div>

            {/* Results Count */}
            <div className="mb-4">
              <p className="text-sm text-slate-600">
                Showing <strong>{filteredSuggestions.length}</strong> suggestions
              </p>
            </div>

            {/* Suggestions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredSuggestions.map((suggestion) => (
                <SuggestionCard
                  key={suggestion.id}
                  {...suggestion}
                  onCreatePost={() => console.log('Create post:', suggestion.id)}
                  onSaveForLater={() => console.log('Save for later:', suggestion.id)}
                />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-80">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 sticky top-20">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Strategy Metrics</h3>

              <div className="space-y-6">
                {/* Projected Impact */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">Potential Growth</span>
                    <span className="text-sm font-bold text-green-600">+5.2%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">Engagement Boost</span>
                    <span className="text-sm font-bold text-blue-600">+12.8%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">Consistency Score</span>
                    <span className="text-sm font-bold text-primary">+4.0%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-200">
                <h4 className="text-sm font-bold text-slate-900 mb-3">Top Suggestions</h4>
                <div className="space-y-2">
                  {suggestions.slice(0, 3).map((suggestion, index) => (
                    <div key={suggestion.id} className="flex items-start gap-2 text-sm">
                      <span className="w-5 h-5 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <p className="text-slate-700 line-clamp-2">{suggestion.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
