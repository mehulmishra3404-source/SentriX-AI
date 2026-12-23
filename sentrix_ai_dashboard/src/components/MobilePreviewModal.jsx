import React from 'react';
import { 
  X, 
  Wifi, 
  Battery, 
  Menu, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle,
  Bot
} from 'lucide-react';
import { useAuthRole } from '../context/AuthRoleContext';

export function PhoneFrame({ metrics, liveActivity, riskDistribution, compact = false }) {
  return (
    <div className={`bg-[#070b16] rounded-[36px] border-[5px] border-[#1e293b] shadow-[0_0_40px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col relative ${
      compact ? 'w-[300px] h-[520px]' : 'w-[320px] h-[640px]'
    }`}>
      {/* Phone Top Notch / Dynamic Island */}
      <div className="w-full bg-[#070b16] pt-2 px-5 pb-1.5 flex items-center justify-between text-slate-400 text-[10px] font-mono select-none">
        <span className="font-bold text-white">9:41</span>
        {/* Camera Pill */}
        <div className="w-16 h-3.5 bg-black rounded-full mx-auto" />
        <div className="flex items-center space-x-1 text-white">
          <Wifi size={11} />
          <Battery size={12} />
        </div>
      </div>

      {/* Mobile App Header */}
      <div className="px-3.5 py-2 border-b border-[#142036] flex items-center justify-between bg-[#090f1f]">
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 rounded-md bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <span className="text-[11px] font-bold text-white tracking-wide">SentriX AI</span>
        </div>
        <button className="text-slate-400 hover:text-white">
          <Menu size={16} />
        </button>
      </div>

      {/* Scrollable Mobile Content */}
      <div className="flex-1 overflow-y-auto p-2.5 space-y-2.5">
        {/* Mini KPI row */}
        <div className="grid grid-cols-5 gap-1 text-center">
          <div className="bg-[#0c1424] p-1 rounded-lg border border-[#172642]">
            <div className="text-[8px] text-slate-400">Total</div>
            <div className="text-[11px] font-bold text-white font-mono">{metrics.totalRequests}</div>
            <div className="text-[7px] text-emerald-400 font-semibold">{metrics.totalRequestsTrend}</div>
          </div>
          <div className="bg-[#0c1424] p-1 rounded-lg border border-[#172642]">
            <div className="text-[8px] text-emerald-400">Allowed</div>
            <div className="text-[11px] font-bold text-white font-mono">{metrics.allowed}</div>
            <div className="text-[7px] text-emerald-400 font-semibold">{metrics.allowedTrend}</div>
          </div>
          <div className="bg-[#0c1424] p-1 rounded-lg border border-[#172642]">
            <div className="text-[8px] text-rose-400">Blocked</div>
            <div className="text-[11px] font-bold text-white font-mono">{metrics.blocked}</div>
            <div className="text-[7px] text-emerald-400 font-semibold">{metrics.blockedTrend}</div>
          </div>
          <div className="bg-[#0c1424] p-1 rounded-lg border border-[#172642]">
            <div className="text-[8px] text-amber-400">Review</div>
            <div className="text-[11px] font-bold text-white font-mono">{metrics.review}</div>
            <div className="text-[7px] text-emerald-400 font-semibold">{metrics.reviewTrend}</div>
          </div>
          <div className="bg-[#0c1424] p-1 rounded-lg border border-[#172642]">
            <div className="text-[8px] text-purple-400">Critical</div>
            <div className="text-[11px] font-bold text-white font-mono">{metrics.criticalThreats}</div>
            <div className="text-[7px] text-emerald-400 font-semibold">{metrics.criticalThreatsTrend}</div>
          </div>
        </div>

        {/* Mobile Risk Distribution Card */}
        <div className="bg-[#0c1424] p-2.5 rounded-xl border border-[#172642]">
          <div className="text-[10px] font-semibold text-white mb-1.5">Risk Distribution</div>
          <div className="flex items-center justify-center">
            <div className="relative w-24 h-24 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="38" stroke="#131e33" strokeWidth="12" fill="none" />
                <circle cx="50" cy="50" r="38" stroke="#10b981" strokeWidth="12" strokeDasharray="126 240" fill="none" />
                <circle cx="50" cy="50" r="38" stroke="#f59e0b" strokeWidth="12" strokeDasharray="59 240" strokeDashoffset="-126" fill="none" />
                <circle cx="50" cy="50" r="38" stroke="#ef4444" strokeWidth="12" strokeDasharray="31 240" strokeDashoffset="-185" fill="none" />
                <circle cx="50" cy="50" r="38" stroke="#a855f7" strokeWidth="12" strokeDasharray="13 240" strokeDashoffset="-216" fill="none" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xs font-bold text-white font-mono leading-none">128</span>
                <span className="text-[7px] text-slate-400 mt-0.5">Total Requests</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Live Activity Feed */}
        <div className="bg-[#0c1424] p-2.5 rounded-xl border border-[#172642] space-y-1.5">
          <div className="text-[10px] font-semibold text-white">Live Activity</div>
          {liveActivity.slice(0, 3).map((act) => (
            <div key={act.id} className="flex items-center justify-between p-1.5 rounded bg-[#080d19] border border-[#15233c] text-[9px]">
              <div className="truncate pr-1.5">
                <div className="text-white font-semibold truncate flex items-center gap-1">
                  <span>{act.agent}</span>
                  <span>→</span>
                  <span className="text-cyan-300 font-mono">{act.resource}</span>
                </div>
                <div className="text-slate-400 text-[8px]">
                  <span className={act.status === 'BLOCK' ? 'text-rose-400' : 'text-emerald-400'}>{act.status}</span>
                  <span> • {act.risk}</span>
                </div>
              </div>
              <span className="text-slate-400 font-mono text-[8px] shrink-0">{act.time.slice(0, 5)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Home Bar Indicator at bottom */}
      <div className="w-full bg-[#070b16] py-1.5 flex justify-center">
        <div className="w-24 h-1 bg-slate-600 rounded-full" />
      </div>
    </div>
  );
}

export default function MobilePreviewModal({ isOpen, onClose, metrics, liveActivity, riskDistribution }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="relative flex flex-col items-center">
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800 text-slate-300 hover:text-white text-xs border border-slate-700 transition"
        >
          <X size={14} />
          <span>Close Mobile Preview</span>
        </button>

        <PhoneFrame 
          metrics={metrics} 
          liveActivity={liveActivity} 
          riskDistribution={riskDistribution} 
        />
      </div>
    </div>
  );
}
