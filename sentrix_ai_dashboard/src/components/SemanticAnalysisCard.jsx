import React from 'react';
import { 
  ShieldCheck, 
  CheckCircle, 
  AlertTriangle, 
  Flame, 
  Layers, 
  Cpu 
} from 'lucide-react';

export default function SemanticAnalysisCard({ data }) {
  // SVG Radial Gauge for 78 / 100
  const score = data.score || 78;
  const radius = 54;
  const strokeWidth = 10;
  // Semicircle / 270 degree arc:
  const arcLength = 2 * Math.PI * radius * 0.75;
  const progressOffset = arcLength - (score / 100) * arcLength;

  return (
    <div className="bg-[#0c1322] border border-[#172642] rounded-xl p-4 sm:p-5 flex flex-col justify-between hover:border-slate-600 transition duration-200">
      {/* Header */}
      <div className="flex items-center space-x-2.5 pb-2 border-b border-[#15233c]">
        <div className="p-1.5 rounded-lg bg-purple-500/20 text-purple-400 border border-purple-500/30">
          <Cpu size={16} />
        </div>
        <h3 className="text-sm font-semibold text-white tracking-wide">
          Semantic Security Analysis
        </h3>
      </div>

      {/* Radial Gauge & Checklist in two columns / stacked */}
      <div className="flex flex-col sm:flex-row items-center justify-around gap-4 py-3">
        {/* Circular Gauge */}
        <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
          <svg className="w-full h-full -rotate-135" viewBox="0 0 140 140">
            {/* Background Track Arc */}
            <circle
              cx="70"
              cy="70"
              r={radius}
              stroke="#131e33"
              strokeWidth={strokeWidth}
              strokeDasharray={`${arcLength} 360`}
              strokeLinecap="round"
              fill="transparent"
            />
            {/* Filled Progress Arc */}
            <circle
              cx="70"
              cy="70"
              r={radius}
              stroke="url(#securityScoreGradient)"
              strokeWidth={strokeWidth}
              strokeDasharray={`${arcLength} 360`}
              strokeDashoffset={progressOffset}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-700 ease-out"
            />
            <defs>
              <linearGradient id="securityScoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="50%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>
          </svg>

          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <div className="flex items-baseline space-x-1">
              <span className="text-2xl font-bold text-white font-mono leading-none">
                {score}
              </span>
              <span className="text-xs text-slate-400 font-mono">/100</span>
            </div>
            <span className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider font-semibold">
              Security Score
            </span>
          </div>
        </div>

        {/* Status Checklist matching screenshot */}
        <div className="flex-1 w-full space-y-2 text-xs">
          <div className="flex items-center justify-between p-1.5 rounded bg-[#0e1628] border border-[#16233a]">
            <span className="text-slate-300">Intent Analysis</span>
            <div className="flex items-center space-x-1 text-emerald-400 font-semibold text-[11px]">
              <CheckCircle size={13} />
              <span>Safe</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-1.5 rounded bg-[#0e1628] border border-[#16233a]">
            <span className="text-slate-300">Identity Verification</span>
            <div className="flex items-center space-x-1 text-emerald-400 font-semibold text-[11px]">
              <CheckCircle size={13} />
              <span>Verified</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-1.5 rounded bg-[#0e1628] border border-[#16233a]">
            <span className="text-slate-300">Policy Compliance</span>
            <div className="flex items-center space-x-1 text-amber-400 font-semibold text-[11px]">
              <AlertTriangle size={13} />
              <span>At Risk</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-1.5 rounded bg-[#0e1628] border border-[#16233a]">
            <span className="text-slate-300">Action Risk</span>
            <div className="flex items-center space-x-1 text-rose-400 font-semibold text-[11px]">
              <AlertTriangle size={13} />
              <span>High</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Risk Progress Bar matching screenshot */}
      <div className="p-3 rounded-lg bg-[#0e1628] border border-[#172540] my-2">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <div className="flex items-center space-x-1.5 text-rose-400 font-semibold">
            <AlertTriangle size={13} />
            <span>Action Risk</span>
          </div>
          <span className="font-mono text-xs font-bold text-white">68 / 100</span>
        </div>
        <div className="w-full h-2 bg-slate-800/80 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.5)]"
            style={{ width: '68%' }}
          />
        </div>
        <div className="flex justify-end mt-1">
          <span className="text-[10px] font-semibold text-rose-400 tracking-wider uppercase">
            High Risk
          </span>
        </div>
      </div>

      {/* Top Threats (Last 24h) matching screenshot */}
      <div className="pt-2 border-t border-[#15233c]">
        <div className="flex items-center space-x-1.5 text-xs font-semibold text-slate-300 mb-2.5">
          <Flame size={14} className="text-rose-400" />
          <span>Top Threats (Last 24h)</span>
        </div>

        <div className="space-y-2 text-xs">
          {data.topThreats.map((threat) => (
            <div key={threat.name} className="flex items-center justify-between gap-2">
              <span className="text-[11px] text-slate-400 truncate w-36">
                {threat.name}
              </span>
              <div className="flex-1 h-1.5 bg-slate-800/80 rounded-full overflow-hidden mx-2">
                <div 
                  className={`h-full bg-gradient-to-r ${threat.color} rounded-full`}
                  style={{ width: `${threat.percentage}%` }}
                />
              </div>
              <span className="text-[11px] font-mono font-semibold text-slate-300 w-8 text-right">
                {threat.percentage}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
