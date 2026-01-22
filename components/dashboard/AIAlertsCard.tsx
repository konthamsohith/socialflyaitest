import { AIAlert } from '@/types';

interface AIAlertsCardProps {
  alerts: AIAlert[];
}

export default function AIAlertsCard({ alerts }: AIAlertsCardProps) {
  const getAlertStyle = (type: string) => {
    switch (type) {
      case 'suggestion':
        return { bg: 'bg-yellow-400' };
      case 'warning':
        return { bg: 'bg-red-500' };
      case 'insight':
        return { bg: 'bg-blue-500' };
      default:
        return { bg: 'bg-slate-400' };
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          {/* Replaced material icon with a styled title, icon could be an SVG too if preferred */}
          <h2 className="text-base font-bold text-slate-800">AI Alerts & Insights</h2>
        </div>
        <button className="text-xs font-bold text-slate-400 hover:text-primary transition-colors">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => {
          const style = getAlertStyle(alert.type);
          return (
            <div
              key={alert.id}
              className="flex gap-4 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <div className="flex items-start pt-1.5 flex-shrink-0">
                 <div className={`w-2.5 h-2.5 rounded-full ${style.bg}`}></div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                   <h3 className="text-sm font-bold text-slate-900 line-clamp-1">{alert.title}</h3>
                   <span className="text-[10px] text-slate-400 whitespace-nowrap ml-2">{alert.timestamp}</span>
                </div>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{alert.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
