import React from 'react';
import { BarChart3, TrendingUp, Zap, Clock, ShieldCheck } from 'lucide-react';

export default function AnalyticsView() {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-white">Semantic Latency & Threat Analytics</h2>
        <p className="text-xs text-slate-400">Deep telemetry profiling of LLM token entropy, guardrail interception overhead, and decision latency.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#0c1322] border border-[#172642] rounded-xl p-4">
          <div className="text-slate-400 text-xs mb-1">Avg Guardrail Intercept Latency</div>
          <div className="text-2xl font-bold font-mono text-cyan-400">14.2 ms</div>
          <div className="text-[11px] text-emerald-400 mt-1">↓ 3.1ms faster than benchmark</div>
        </div>

        <div className="bg-[#0c1322] border border-[#172642] rounded-xl p-4">
          <div className="text-slate-400 text-xs mb-1">Semantic Entropy Index</div>
          <div className="text-2xl font-bold font-mono text-amber-400">0.248</div>
          <div className="text-[11px] text-slate-400 mt-1">Normal conversational baseline</div>
        </div>

        <div className="bg-[#0c1322] border border-[#172642] rounded-xl p-4">
          <div className="text-slate-400 text-xs mb-1">Interception Accuracy</div>
          <div className="text-2xl font-bold font-mono text-emerald-400">99.82%</div>
          <div className="text-[11px] text-emerald-400 mt-1">Zero false negative escapes</div>
        </div>
      </div>

      <div className="bg-[#0c1322] border border-[#172642] rounded-xl p-5">
        <h3 className="text-sm font-semibold text-white mb-3">24-Hour Interaction Volume Timeline</h3>
        <div className="h-44 flex items-end justify-between gap-2 pt-6 px-2 border-b border-slate-800">
          {[42, 68, 55, 80, 95, 120, 110, 85, 92, 128, 140, 115].map((val, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
              <span className="text-[10px] text-slate-500 font-mono opacity-0 group-hover:opacity-100 transition">{val}</span>
              <div
                className="w-full bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t group-hover:brightness-125 transition"
                style={{ height: `${(val / 140) * 100}%` }}
              />
              <span className="text-[9px] text-slate-500 font-mono mt-1">{i * 2}:00</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
