import React from 'react';
import { 
  FileText, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Flame, 
  ArrowUpRight 
} from 'lucide-react';

export default function MetricCards({ metrics }) {
  const cards = [
    {
      id: 'total',
      title: 'Total Requests',
      titleColor: 'text-slate-300',
      value: metrics.totalRequests,
      trend: metrics.totalRequestsTrend,
      trendColor: 'text-emerald-400',
      subtitle: metrics.totalRequestsCompare,
      icon: FileText,
      iconBg: 'bg-blue-600/20 text-blue-400 border border-blue-500/30',
      cardBorder: 'border-[#172642]',
    },
    {
      id: 'allowed',
      title: 'ALLOWED',
      titleColor: 'text-emerald-400 font-semibold',
      value: metrics.allowed,
      trend: metrics.allowedTrend,
      trendColor: 'text-emerald-400',
      subtitle: metrics.allowedPercent,
      icon: CheckCircle2,
      iconBg: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
      cardBorder: 'border-[#172642]',
    },
    {
      id: 'blocked',
      title: 'BLOCKED',
      titleColor: 'text-rose-400 font-semibold',
      value: metrics.blocked,
      trend: metrics.blockedTrend,
      trendColor: 'text-emerald-400',
      subtitle: metrics.blockedPercent,
      icon: XCircle,
      iconBg: 'bg-rose-500/20 text-rose-400 border border-rose-500/30',
      cardBorder: 'border-[#172642]',
    },
    {
      id: 'review',
      title: 'REVIEW',
      titleColor: 'text-amber-400 font-semibold',
      value: metrics.review,
      trend: metrics.reviewTrend,
      trendColor: 'text-emerald-400',
      subtitle: metrics.reviewPercent,
      icon: AlertTriangle,
      iconBg: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
      cardBorder: 'border-[#172642]',
    },
    {
      id: 'critical',
      title: 'CRITICAL THREATS',
      titleColor: 'text-purple-400 font-semibold',
      value: metrics.criticalThreats,
      trend: metrics.criticalThreatsTrend,
      trendColor: 'text-emerald-400',
      subtitle: metrics.criticalThreatsPercent,
      icon: Flame,
      iconBg: 'bg-purple-500/20 text-purple-400 border border-purple-500/30',
      cardBorder: 'border-[#172642]',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 mb-6">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            className={`
              bg-[#0c1322] border ${card.cardBorder} rounded-xl p-3.5 sm:p-4 flex flex-col justify-between
              hover:border-slate-600 transition-all duration-200 shadow-sm
              ${card.id === 'total' ? 'col-span-2 sm:col-span-1' : ''}
            `}
          >
            {/* Top row: Icon + Title */}
            <div className="flex items-center space-x-2.5">
              <div className={`p-1.5 rounded-lg flex items-center justify-center ${card.iconBg}`}>
                <Icon size={16} />
              </div>
              <span className={`text-xs uppercase tracking-wider ${card.titleColor}`}>
                {card.title}
              </span>
            </div>

            {/* Middle: Big Stat */}
            <div className="mt-3 mb-2">
              <span className="text-2xl sm:text-3xl font-bold text-white font-mono tracking-tight">
                {card.value}
              </span>
            </div>

            {/* Bottom: Trend and Context */}
            <div className="flex items-center justify-between text-[11px] pt-1 border-t border-[#131f37]">
              <span className={`font-semibold flex items-center ${card.trendColor}`}>
                {card.trend}
              </span>
              <span className="text-slate-400 truncate pl-1 font-mono text-[10px]">
                {card.subtitle}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
