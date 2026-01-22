import { HealthMetric } from '@/types';

interface AccountHealthCardProps {
  metrics: HealthMetric[];
}

export default function AccountHealthCard({ metrics }: AccountHealthCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold text-slate-800">Account Health</h2>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4">
        {/* Consistency */}
        <div className="bg-purple-50 rounded-xl p-2.5 flex flex-col items-center justify-center gap-1">
          <span className="text-[10px] font-bold text-purple-600">Consistency</span>
          <span className="text-xl font-bold text-purple-900">92%</span>
          <div className="w-full h-1 bg-purple-200 rounded-full mt-1">
             <div className="h-full bg-purple-500 rounded-full" style={{ width: '92%' }}></div>
          </div>
        </div>

        {/* Engagement */}
        <div className="bg-blue-50 rounded-xl p-3 flex flex-col items-center justify-center gap-1">
          <span className="text-[10px] font-bold text-blue-600">Engagement</span>
          <span className="text-xl font-bold text-blue-900">4.8%</span>
          <div className="w-full h-1 bg-blue-200 rounded-full mt-1">
             <div className="h-full bg-blue-500 rounded-full" style={{ width: '48%' }}></div>
          </div>
        </div>

        {/* Growth */}
        <div className="bg-emerald-50 rounded-xl p-3 flex flex-col items-center justify-center gap-1">
          <span className="text-[10px] font-bold text-emerald-600">Growth</span>
          <span className="text-xl font-bold text-emerald-900">+12%</span>
          <div className="w-full h-1 bg-emerald-200 rounded-full mt-1">
             <div className="h-full bg-emerald-500 rounded-full" style={{ width: '70%' }}></div>
          </div>
        </div>
      </div>

      <div className="pt-4">
        <div className="flex justify-between items-center mb-2">
           <span className="text-xs font-medium text-slate-500">Overall Health Score</span>
           <span className="text-xs font-bold text-emerald-600">88/100</span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full">
           <div className="h-full bg-primary rounded-full" style={{ width: '88%' }}></div>
        </div>
      </div>
    </div>
  );
}
