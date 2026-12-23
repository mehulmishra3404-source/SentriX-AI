import React from 'react';
import { useAuthRole } from '../context/AuthRoleContext';
import { ShieldCheck, ShieldAlert, Zap, PlusCircle, RefreshCw } from 'lucide-react';

export default function HeaderGreeting({ onSimulateAttack, onRefreshData, isRefreshing }) {
  const { isAdmin, userProfile, setAdminControlModalOpen } = useAuthRole();

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
          Welcome back, {isAdmin ? 'Security Analyst & Administrator' : 'Security Analyst'}
        </h2>
        <p className="text-xs md:text-sm text-slate-400 mt-1">
          Monitor and analyze AI agent interactions for potential security threats.
        </p>
      </div>

      {/* Admin Action Buttons (Max Power over the dashboard) */}
      <div className="flex items-center gap-2.5">
        <button
          onClick={onRefreshData}
          disabled={isRefreshing}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-800/80 hover:bg-slate-700/80 rounded-lg border border-slate-700 transition"
          title="Refresh dashboard metrics"
        >
          <RefreshCw size={13} className={`text-cyan-400 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>Sync Feed</span>
        </button>

        {isAdmin ? (
          <>
            <button
              onClick={onSimulateAttack}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-amber-300 bg-amber-950/40 hover:bg-amber-900/60 rounded-lg border border-amber-800/50 shadow-[0_0_10px_rgba(245,158,11,0.15)] transition"
              title="Admin Power: Inject test prompt injection to observe guardrail reaction"
            >
              <ShieldAlert size={14} className="text-amber-400" />
              <span>Simulate Attack</span>
            </button>

            <button
              onClick={() => setAdminControlModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 rounded-lg shadow-[0_0_12px_rgba(6,182,212,0.3)] transition"
            >
              <Zap size={14} className="text-cyan-200" />
              <span>Admin Center</span>
            </button>
          </>
        ) : (
          <div className="flex items-center gap-1.5 px-2.5 py-1 text-xs text-slate-400 bg-slate-900/60 rounded-lg border border-slate-800">
            <span className="w-2 h-2 rounded-full bg-slate-400"></span>
            <span>Read-Only Mode</span>
          </div>
        )}
      </div>
    </div>
  );
}
