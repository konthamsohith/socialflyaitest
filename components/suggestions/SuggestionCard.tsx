import Image from 'next/image';

interface SuggestionCardProps {
  id: string;
  imageUrl: string;
  title: string;
  description: string;
  platform: string;
  priority: 'high' | 'medium' | 'low';
  projectedEngagement: string;
  category: string;
  onCreatePost: () => void;
  onSaveForLater: () => void;
}

export default function SuggestionCard({
  imageUrl,
  title,
  description,
  platform,
  priority,
  projectedEngagement,
  category,
  onCreatePost,
  onSaveForLater,
}: SuggestionCardProps) {
  const priorityColors = {
    high: 'bg-red-50 text-red-700 border-red-200',
    medium: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    low: 'bg-blue-50 text-blue-700 border-blue-200',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition-all">
      {/* Image */}
      <div className="relative h-48 bg-slate-100">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover"
        />
        <div className="absolute top-3 right-3 flex gap-2">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${priorityColors[priority]}`}>
            {priority.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="font-bold text-slate-900 text-lg line-clamp-2">{title}</h3>
          <span className="px-2 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded whitespace-nowrap">
            {platform}
          </span>
        </div>

        <p className="text-sm text-slate-600 mb-4 line-clamp-2">{description}</p>

        <div className="flex items-center gap-3 mb-4 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <span className="material-icons text-xs">trending_up</span>
            {projectedEngagement}
          </span>
          <span className="flex items-center gap-1">
            <span className="material-icons text-xs">category</span>
            {category}
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={onCreatePost}
            className="flex-1 px-4 py-2.5 bg-primary hover:bg-primary-dark text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <span className="material-icons text-sm">+</span>
            Create Post
          </button>
          <button
            onClick={onSaveForLater}
            className="px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg transition-colors"
          >
            <span className="material-icons text-sm">bookmark_border</span>
          </button>
        </div>
      </div>
    </div>
  );
}
