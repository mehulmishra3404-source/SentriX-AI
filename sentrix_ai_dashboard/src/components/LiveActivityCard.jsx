import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';

export default function LiveActivityCard({ activities, onSelectActivity }) {
  const getTagBadge = (tagType, text) => {
    switch (tagType) {
      case 'block':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      case 'review':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'audit':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
      case 'allow':
      default:
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
    }
  };

  const getDecisionPill = (decision) => {
    switch (decision) {
      case 'BLOCK':
        return 'bg-rose-500/15 text-rose-400 border-rose-500/30';
      case 'REVIEW':
        return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
      case 'ALLOW':
      default:
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
    }
  };

  return (
    <div className="bg-[#0c1322] border border-[#172642] rounded-xl p-4 sm:p-5 flex flex-col justify-between hover:border-slate-600 transition duration-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <h3 className="text-sm font-semibold text-white tracking-wide">
            Live Security Activity
          </h3>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
        </div>
        <button className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1 transition">
          <span>View All</span>
          <ExternalLink size={12} />
        </button>
      </div>

      <div className="space-y-2.5 my-auto">
        {activities.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectActivity && onSelectActivity(item)}
            className="flex items-center justify-between p-2.5 rounded-lg bg-[#0e1628]/70 hover:bg-[#131f38] border border-[#15233c] hover:border-slate-600 cursor-pointer transition duration-150"
          >
            {/* Left: Tag + Target */}
            <div className="flex items-center space-x-2.5 min-w-0 pr-2">
              <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border shrink-0 ${getTagBadge(item.tagType, item.tag)}`}>
                {item.tag}
              </span>
              <div className="min-w-0">
                <div className="flex items-center space-x-1 text-xs font-semibold text-white truncate">
                  <span>{item.agent}</span>
                  <ArrowRight size={11} className="text-slate-500 shrink-0" />
                  <span className="text-cyan-300 font-mono text-[11px] truncate">{item.resource}</span>
                </div>
                <div className="text-[10px] text-slate-400 truncate mt-0.5">
                  <span>{item.action}</span>
                  <span className="mx-1">•</span>
                  <span className={item.status === 'BLOCK' ? 'text-rose-400' : item.status === 'REVIEW' ? 'text-amber-400' : 'text-emerald-400'}>
                    {item.status}
                  </span>
                  <span className="mx-1">•</span>
                  <span>{item.risk}</span>
                </div>
              </div>
            </div>

            {/* Right: Timestamp & Status pill */}
            <div className="flex items-center space-x-2.5 shrink-0">
              <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
                {item.time}
              </span>
              <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getDecisionPill(item.decision)}`}>
                {item.decision}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
