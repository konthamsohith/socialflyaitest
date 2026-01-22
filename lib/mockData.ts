import { ConnectedAccount, HealthMetric, TrendingTopic, AIAlert, Recommendation } from '@/types';

export const connectedAccounts: ConnectedAccount[] = [
  {
    id: '1',
    platform: 'linkedin',
    username: 'SocialFly AI',
    followers: 12400,
    isConnected: true,
    lastSync: '2 minutes ago',
    reach: '12.4k+',
    status: 'connected',
  },
  {
    id: '2',
    platform: 'instagram',
    username: '@socialflyai',
    followers: 24800,
    isConnected: true,
    lastSync: '5 minutes ago',
    reach: '24.8k+',
    status: 'action_required',
  },
  {
    id: '3',
    platform: 'tiktok',
    username: '@socialflyai',
    followers: 8200,
    isConnected: true,
    lastSync: '10 minutes ago',
    reach: '8.2k+',
    status: 'connected',
  },
];

export const healthMetrics: HealthMetric[] = [
  {
    label: 'Consistency',
    value: '92%',
    change: '+4%',
    trend: 'up',
  },
  {
    label: 'Engagement',
    value: '4.8%',
    change: '+0.3%',
    trend: 'up',
  },
  {
    label: 'Growth',
    value: '+12%',
    change: '+2%',
    trend: 'up',
  },
];

export const trendingTopics: TrendingTopic[] = [
  {
    id: '1',
    topic: 'AI in Marketing',
    category: 'Technology',
    engagement: '45.2K',
    timeframe: 'Last 24h',
  },
  {
    id: '2',
    topic: 'Sustainability Trends',
    category: 'Lifestyle',
    engagement: '32.8K',
    timeframe: 'Last 48h',
  },
  {
    id: '3',
    topic: 'Remote Work',
    category: 'Business',
    engagement: '28.4K',
    timeframe: 'Last 24h',
  },
];

export const aiAlerts: AIAlert[] = [
  {
    id: '1',
    type: 'suggestion',
    title: 'Best Time to Post',
    description: 'Your audience is most active on Tuesday at 2 PM. Schedule your next post for maximum engagement.',
    timestamp: '10 minutes ago',
  },
  {
    id: '2',
    type: 'insight',
    title: 'Engagement Spike Detected',
    description: 'Your Instagram posts with carousel format are getting 3x more engagement than single images.',
    timestamp: '1 hour ago',
  },
  {
    id: '3',
    type: 'warning',
    title: 'Instagram Authentication Expired',
    description: 'Please re-authenticate your Instagram account to continue posting and analytics tracking.',
    timestamp: '2 hours ago',
  },
];

export const recommendations: Recommendation[] = [
  {
    id: '1',
    imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400',
    title: 'Share Your Success Story',
    description: 'Create a post highlighting your team\'s recent achievements and milestones.',
    platform: 'LinkedIn',
    engagement: '8.2K expected',
    priority: 'high',
  },
  {
    id: '2',
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400',
    title: 'Industry Insights Post',
    description: 'Share valuable insights about the latest trends in your industry.',
    platform: 'Instagram',
    engagement: '5.4K expected',
    priority: 'medium',
  },
  {
    id: '3',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400',
    title: 'Behind the Scenes',
    description: 'Show your audience what goes on behind the scenes at your company.',
    platform: 'TikTok',
    engagement: '12.1K expected',
    priority: 'high',
  },
];
