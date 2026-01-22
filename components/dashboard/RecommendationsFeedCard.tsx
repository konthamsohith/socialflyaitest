import { Recommendation } from '@/types';
import Image from 'next/image';
import Link from 'next/link';

interface RecommendationsFeedCardProps {
  recommendations: Recommendation[];
}

export default function RecommendationsFeedCard({ recommendations }: RecommendationsFeedCardProps) {
  // Show first 2 items to match 2-column layout
  const displayRecs = recommendations.slice(0, 2);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 h-full">
      <div className="flex items-start justify-between mb-8">
        <div>
           <h2 className="text-xl font-bold text-slate-900 leading-tight">Recommendations Feed</h2>
           <p className="text-xs font-bold text-slate-400 mt-1">Next Best Posts</p>
        </div>
        
        <Link 
          href="/suggestions"
          className="text-xs font-bold text-primary hover:text-primary-dark transition-colors"
        >
            View All Suggestions
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {displayRecs.map((rec) => (
          <div
            key={rec.id}
            className="group cursor-pointer"
          >
            {/* Image */}
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-4 bg-slate-100">
              <Image
                src={rec.imageUrl}
                alt={rec.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            </div>
            
            {/* Content */}
            <div>
                 <h3 className="text-base font-bold text-slate-900 mb-2">{rec.title}</h3>
                 <p className="text-xs text-slate-500 leading-relaxed mb-4 font-medium">
                    {rec.description}
                 </p>

                 <div className="flex items-center justify-between">
                    <span className="px-3 py-1.5 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-lg">
                        {rec.platform} Suggestion
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">
                        {rec.priority === 'high' ? 'High Potential' : 'Medium Potential'}
                    </span>
                 </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
