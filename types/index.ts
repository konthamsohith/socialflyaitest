export interface ConnectedAccount {
  id: string;
  platform: 'LinkedIn' | 'Instagram' | 'TikTok' | 'Facebook' | 'X (Twitter)' | 'YouTube';
  username: string;
  followers: number;
  isConnected: boolean;
  lastSync?: string;
  reach?: string;
  status?: 'connected' | 'action_required' | 'disconnected';
}

export interface HealthMetric {
  label: string;
  value: string;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
}

export interface TrendingTopic {
  id: string;
  topic: string;
  category: string;
  engagement: string;
  timeframe: string;
}

export interface AIAlert {
  id: string;
  type: 'suggestion' | 'warning' | 'insight';
  title: string;
  description: string;
  timestamp: string;
}

export interface Recommendation {
  id: string;
  imageUrl: string;
  title: string;
  description: string;
  platform: string;
  engagement?: string;
  priority?: 'high' | 'medium' | 'low';
}

export interface Notification {
  id: string;
  type: 'message' | 'analytics' | 'workflow';
  title: string;
  description: string;
  timeAgo: string;
  read: boolean;
  category: 'Engagement' | 'Analytics' | 'Workflow';
}
