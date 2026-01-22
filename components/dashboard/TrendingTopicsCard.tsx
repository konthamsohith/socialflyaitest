import { TrendingTopic } from '@/types';
import Image from 'next/image';

interface TrendingTopicsCardProps {
  topics: TrendingTopic[];
}

export default function TrendingTopicsCard({ topics }: TrendingTopicsCardProps) {
  // Only show top 3 as per design
  const displayTopics = topics.slice(0, 3);
  const trendIcons = ['trending1.svg', 'trending2.svg', 'trending3.svg'];

  // Map categories to specific color styles
  const getCategoryStyles = (category: string, index: number) => {
    switch (index) {
      case 0: // AI in Marketing (Technology) - Blue
        return 'bg-blue-50';
      case 1: // Sustainability (Lifestyle) - Green
        return 'bg-emerald-50';
      case 2: // Remote Work (Business) - Orange/Amber
        return 'bg-amber-50';
      default:
        return 'bg-slate-50';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold text-slate-800">What&apos;s Trending</h2>
        <button className="text-[10px] font-bold text-slate-400 hover:text-primary transition-colors">
          View All
        </button>
      </div>

      <div className="space-y-3">
        {displayTopics.map((topic, index) => (
          <div
            key={topic.id}
            className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
          >
            {/* Rank Icon - With dynamic background */}
            <div className={`w-10 h-10 flex-shrink-0 relative ${getCategoryStyles(topic.category, index)} rounded-xl flex items-center justify-center`}>
               <Image
                  src={`/assets/dashboard_icons/${trendIcons[index] || 'trending1.svg'}`}
                  alt={`Rank ${index + 1}`}
                  width={20}
                  height={20}
                  className="object-contain"
               />
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-bold text-slate-900 truncate mb-0.5">{topic.topic}</h3>
              <p className="text-[10px] text-slate-500">{topic.category} • {topic.timeframe}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
