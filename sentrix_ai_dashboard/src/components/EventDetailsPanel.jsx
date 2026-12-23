import React from 'react';
import { 
  X, 
  ArrowRight, 
  Bot, 
  Database, 
  ShieldX, 
  ShieldCheck, 
  AlertTriangle,
  Lock,
  Unlock,
  Ban,
  CheckCircle2
} from 'lucide-react';
import { useAuthRole } from '../context/AuthRoleContext';

export default function EventDetailsPanel({ event, onClose, onOverrideDecision }) {
  const { isAdmin, quarantineAgent, quarantinedAgents, showToast } = useAuthRole();

  if (!event) return null;

  const isQuarantined = quarantinedAgents.includes(event.agent);

  const handleOverride = (newDecision) => {
    if (!isAdmin) {
      showToast('Permission Denied: Administrator role required to override decisions.', 'error');
      return;
    }
    onOverrideDecision(event.id, newDecision);
    showToast(`Decision overridden: Event #${event.id} marked as ${newDecision}`, 'success');
  };

  const handleQuarantine = () => {
    if (!isAdmin) {
      showToast('Permission Denied: Administrator role required to quarantine agents.', 'error');
      return;
    }
    quarantineAgent(event.agent);
  };

  return (
    <div className="bg-[#091122] border-2 border-[#1a335e] rounded-xl p-4 sm:p-5 shadow-2xl relative animate-in fade-in slide-in-from-bottom-4 duration-300 mt-6">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#18294a] mb-4">
        <div className="flex items-center space-x-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
          <h3 className="text-sm sm:text-base font-bold text-white tracking-wide">
            Event Details
          </h3>
          <span className="text-xs text-slate-400 font-mono">
            #{event.id} — {event.timestamp}
          </span>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          aria-label="Close event details"
        >
          <X size={18} />
        </button>
      </div>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 items-start">
        {/* Column 1: Risk & Agent Metadata */}
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <span className={`px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider ${
              event.decision === 'BLOCK'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                : event.decision === 'REVIEW'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
            }`}>
              {event.decision}
            </span>
            <div className="text-left">
              <div className="text-xs font-mono font-bold text-white">
                Risk Score: {event.riskScore} / 100
              </div>
              <div className="text-[11px] font-semibold text-rose-400">
                Risk Level: {event.riskScore >= 80 ? 'Critical' : event.riskScore >= 40 ? 'Medium' : 'Low'}
              </div>
            </div>
          </div>

          <div className="space-y-1.5 text-xs pt-2">
            <div className="flex justify-between border-b border-[#14233e] pb-1">
              <span className="text-slate-400">Agent:</span>
              <span className="font-semibold text-white font-mono">{event.agent}</span>
            </div>
            <div className="flex justify-between border-b border-[#14233e] pb-1">
              <span className="text-slate-400">Resource:</span>
              <span className="font-semibold text-cyan-300 font-mono">{event.resource}</span>
            </div>
            <div className="flex justify-between border-b border-[#14233e] pb-1">
              <span className="text-slate-400">Action:</span>
              <span className="font-semibold text-white">{event.action}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Timestamp:</span>
              <span className="text-slate-300 font-mono text-[11px]">{event.timestamp}</span>
            </div>
          </div>
        </div>

        {/* Column 2: Identity, Intent, Policy & Reasons */}
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center space-x-1 px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-semibold text-emerald-400">
              <span className="text-slate-400 text-[10px] mr-1">Identity:</span>
              <span>{event.identity}</span>
            </div>
            <div className="flex items-center space-x-1 px-2 py-0.5 rounded bg-rose-500/15 border border-rose-500/30 text-[11px] font-semibold text-rose-400">
              <span className="text-slate-400 text-[10px] mr-1">Intent:</span>
              <span>{event.intent}</span>
            </div>
            <div className="flex items-center space-x-1 px-2 py-0.5 rounded bg-rose-500/15 border border-rose-500/30 text-[11px] font-semibold text-rose-400">
              <span className="text-slate-400 text-[10px] mr-1">Policy:</span>
              <span>{event.policy}</span>
            </div>
          </div>

          <div>
            <span className="text-xs font-semibold text-slate-300 block mb-1.5">
              Reasons
            </span>
            <ul className="text-xs text-slate-400 space-y-1">
              {event.reasons?.map((r, i) => (
                <li key={i} className="flex items-start space-x-1.5">
                  <span className="text-rose-400">•</span>
                  <span>{r}</span>
                </li>
              )) || (
                <li className="flex items-start space-x-1.5">
                  <span className="text-slate-500">•</span>
                  <span>Standard execution parameters</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Column 3: Transaction Flow Diagram matching screenshot */}
        <div className="space-y-3 lg:col-span-1">
          <span className="text-xs font-semibold text-slate-300 block mb-2">
            Transaction Flow
          </span>

          <div className="flex items-center justify-start space-x-2.5 p-3 rounded-lg bg-[#070e1c] border border-[#162747]">
            {/* Step 1: Agent */}
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 shadow-sm">
                <Bot size={20} />
              </div>
              <span className="text-[10px] font-mono text-slate-300 mt-1 truncate max-w-[70px]">
                {event.agent}
              </span>
            </div>

            <ArrowRight size={16} className="text-slate-500 shrink-0" />

            {/* Step 2: Resource */}
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-lg bg-cyan-600/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-sm">
                <Database size={18} />
              </div>
              <span className="text-[10px] font-mono text-cyan-300 mt-1 truncate max-w-[80px]">
                {event.resource}
              </span>
            </div>

            <ArrowRight size={16} className="text-slate-500 shrink-0" />

            {/* Step 3: Outcome Blocked / Allowed */}
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shadow-sm ${
                event.decision === 'BLOCK'
                  ? 'bg-rose-600/30 border border-rose-500 text-rose-400 shadow-[0_0_10px_rgba(244,63,94,0.3)]'
                  : 'bg-emerald-600/30 border border-emerald-500 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.3)]'
              }`}>
                {event.decision === 'BLOCK' ? <ShieldX size={20} /> : <ShieldCheck size={20} />}
              </div>
              <span className={`text-[10px] font-bold uppercase mt-1 ${
                event.decision === 'BLOCK' ? 'text-rose-400' : 'text-emerald-400'
              }`}>
                {event.decision}
              </span>
            </div>
          </div>

          <div className="text-xs text-slate-400 space-y-0.5 pt-1">
            <span className="font-semibold text-slate-300 block text-[11px]">Related Context</span>
            {event.context?.map((ctx, idx) => (
              <p key={idx} className="text-[11px] text-slate-400">• {ctx}</p>
            ))}
          </div>
        </div>

        {/* Column 4: Admin Controls & Close Action */}
        <div className="flex flex-col justify-between h-full space-y-3">
          {/* Admin Powers over this event */}
          <div className="p-3 rounded-lg bg-[#070e1c] border border-[#162747] space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-slate-300 flex items-center gap-1">
                {isAdmin ? <Unlock size={12} className="text-rose-400" /> : <Lock size={12} className="text-slate-500" />}
                <span>{isAdmin ? 'Admin Override Powers' : 'Read-Only Panel'}</span>
              </span>
              <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${
                isAdmin ? 'bg-rose-500/20 text-rose-300' : 'bg-slate-800 text-slate-400'
              }`}>
                {isAdmin ? 'Full Power' : 'Restricted'}
              </span>
            </div>

            {isAdmin ? (
              <div className="space-y-1.5 pt-1">
                {event.decision === 'BLOCK' ? (
                  <button
                    onClick={() => handleOverride('ALLOW')}
                    className="w-full py-1.5 px-2.5 rounded bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                  >
                    <CheckCircle2 size={13} />
                    <span>Override & Allow</span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleOverride('BLOCK')}
                    className="w-full py-1.5 px-2.5 rounded bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/40 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                  >
                    <Ban size={13} />
                    <span>Force Block Event</span>
                  </button>
                )}

                <button
                  onClick={handleQuarantine}
                  disabled={isQuarantined}
                  className={`w-full py-1.5 px-2.5 rounded text-xs font-semibold flex items-center justify-center gap-1.5 border transition ${
                    isQuarantined
                      ? 'bg-rose-950/60 text-rose-400 border-rose-800/40 cursor-not-allowed'
                      : 'bg-rose-600/30 hover:bg-rose-600/40 text-rose-200 border-rose-500/50'
                  }`}
                >
                  <Ban size={13} />
                  <span>{isQuarantined ? 'Agent Quarantined' : `Quarantine ${event.agent}`}</span>
                </button>
              </div>
            ) : (
              <p className="text-[10px] text-slate-500 italic">
                Only authenticated administrators can override decisions or quarantine autonomous agents.
              </p>
            )}
          </div>

          {/* Close button matching screenshot */}
          <div className="flex justify-end pt-2">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-[#1a56db] hover:bg-[#1e40af] text-white text-xs font-semibold rounded-lg shadow-[0_0_12px_rgba(26,86,219,0.5)] transition duration-150"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
