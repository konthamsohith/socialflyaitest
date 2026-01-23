interface CheckItem {
  icon: string;
  label: string;
  value?: string;
  description: string;
  color: string;
}

interface AIStudioQualityCheckProps {
  score?: number;
  maxScore?: number;
  scoreLabel?: string;
  scoreMessage?: string;
  checks?: CheckItem[];
  proTip?: string;
}

const defaultChecks: CheckItem[] = [
  {
    icon: '/assets/dashboard_icons/Doc.svg',
    label: 'Readability',
    value: 'Easy',
    description: 'Accessible to all audiences.',
    color: 'blue',
  },
  {
    icon: '/assets/dashboard_icons/material-symbols_mood-outline.svg',
    label: 'Sentiment',
    value: 'Positive',
    description: 'Highly encouraging language.',
    color: 'amber',
  },
  {
    icon: '/assets/dashboard_icons/material-symbols_warning.svg',
    label: 'Risk Flags',
    description: 'None detected.',
    color: 'slate',
  },
  {
    icon: '/assets/dashboard_icons/material-symbols_error.svg',
    label: 'Trademark Caution',
    value: 'Warning',
    description: '"Heatwave" might be trademarked.',
    color: 'orange',
  },
];

const colorMap = {
  blue: { bg: 'bg-slate-50', text: 'text-blue-500', darkText: 'text-slate-900', iconBg: 'bg-blue-500' },
  amber: { bg: 'bg-slate-50', text: 'text-amber-500', darkText: 'text-slate-900', iconBg: 'bg-amber-500' },
  slate: { bg: 'bg-[#FFFAFA]', text: 'text-slate-500', darkText: 'text-slate-900', iconBg: 'bg-slate-500' },
  orange: { bg: 'bg-[#FFFAFA]', text: 'text-orange-500', darkText: 'text-slate-900', iconBg: 'bg-orange-500' },
};

export default function AIStudioQualityCheck({
  score = 94,
  maxScore = 100,
  scoreLabel = 'Grammar & Tone',
  scoreMessage = 'Matches your "Professional" brand voice perfectly.',
  checks = defaultChecks,
  proTip = 'Adding a question at the end usually increases engagement by 23% on Instagram.',
}: AIStudioQualityCheckProps) {
  return (
    <div className="w-96 flex flex-col gap-6 flex-shrink-0">
      {/* Quality Check Panel */}
      <div className="bg-white p-6 flex-shrink-0">
        <div className="flex items-center gap-2.5 mb-6">
          <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <img src="/assets/dashboard_icons/material-symbols_verified.svg" alt="Verified" className="w-5 h-5" />
          </div>
          <h3 className="font-semibold text-slate-900 text-sm">Quality Check</h3>
        </div>

        {/* Score */}
        <div className="mb-6">
          <div className="flex items-end justify-between mb-2.5">
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">{scoreLabel}</span>
            <span className="text-2xl font-bold text-[#0be27d]">
              {score}
              <span className="text-base font-bold">/{maxScore}</span>
            </span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0be27d] rounded-full transition-all"
              style={{ width: `${(score / maxScore) * 100}%` }}
            ></div>
          </div>
          <p className="text-[11px] text-slate-500 mt-2.5 leading-relaxed">{scoreMessage}</p>
        </div>

        {/* Standard Checks */}
        <div className="space-y-3 mb-3">
          {checks.slice(0, 2).map((check, idx) => {
            const colors = colorMap[check.color as keyof typeof colorMap] || colorMap.slate;
            const isSvg = check.icon.includes('/') || check.icon.includes('.');

            return (
              <div key={idx} className={`flex items-start gap-3 p-3.5 ${colors.bg} rounded-xl`}>
                <div className={`w-6 h-6 flex items-center justify-center flex-shrink-0`}>
                  {isSvg ? (
                    <img
                      src={check.icon}
                      alt={check.label}
                      className="w-5 h-5 object-contain"
                    />
                  ) : (
                    <div className={`w-6 h-6 ${colors.iconBg} rounded-full flex items-center justify-center`}>
                      <span className="material-icons text-white text-[14px]">{check.icon}</span>
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-semibold ${colors.darkText} mb-1`}>
                    {check.label}{check.value ? `: ${check.value}` : ''}
                  </p>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{check.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Caution Container (Risk & Trademark) */}
        <div className="bg-[#FFFAFA] rounded-xl p-3.5 space-y-4 mb-6">
          {checks.slice(2, 4).map((check, idx) => {
            const colors = colorMap[check.color as keyof typeof colorMap] || colorMap.slate;
            const isSvg = check.icon.includes('/') || check.icon.includes('.');

            return (
              <div key={idx} className="flex items-start gap-3">
                <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                  {isSvg ? (
                    <img
                      src={check.icon}
                      alt={check.label}
                      className="w-5 h-5 object-contain"
                    />
                  ) : (
                    <div className={`w-6 h-6 ${colors.iconBg} rounded-full flex items-center justify-center`}>
                      <span className="material-icons text-white text-[14px]">{check.icon}</span>
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-semibold ${colors.darkText} mb-1`}>
                    {check.label}{check.value ? `: ${check.value}` : ''}
                  </p>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{check.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pro Tip - Moved Inside */}
        <div className="p-4 bg-emerald-50/50 rounded-xl">
          <div className="flex items-start gap-2 mb-2">
            <img src="/assets/dashboard_icons/si_shield-tip-fill.svg" alt="Tip" className="w-4 h-4" />
            <p className="text-[10px] font-semibold uppercase tracking-wide text-emerald-700">Pro Tip</p>
          </div>
          <p className="text-[11px] text-slate-700 leading-relaxed">{proTip}</p>
        </div>
      </div>
    </div>
  );
}
