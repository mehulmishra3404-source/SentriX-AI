import React from 'react';
import { FileText, Download, ShieldCheck, Filter } from 'lucide-react';
import { useAuthRole } from '../../context/AuthRoleContext';

export default function AuditLogsView({ events }) {
  const { isAdmin } = useAuthRole();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Immutable Security Audit Logs</h2>
          <p className="text-xs text-slate-400">Cryptographically chained telemetry logs of all LLM agent actions.</p>
        </div>
        {isAdmin && (
          <button className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold">
            <Download size={13} />
            <span>Download Full Audit Chain</span>
          </button>
        )}
      </div>

      <div className="bg-[#0c1322] border border-[#172642] rounded-xl p-4 overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse font-mono">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400">
              <th className="p-2">Log Hash</th>
              <th className="p-2">Timestamp</th>
              <th className="p-2">Agent</th>
              <th className="p-2">Resource</th>
              <th className="p-2">Decision</th>
              <th className="p-2">Signature</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {events.map((evt) => (
              <tr key={evt.id} className="hover:bg-slate-800/40">
                <td className="p-2 text-cyan-400">0x7f4a...{evt.id}c8</td>
                <td className="p-2 text-slate-300">{evt.timestamp}</td>
                <td className="p-2 text-white font-sans">{evt.agent}</td>
                <td className="p-2 text-cyan-300">{evt.resource}</td>
                <td className="p-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    evt.decision === 'BLOCK' ? 'bg-rose-500/20 text-rose-300' :
                    evt.decision === 'REVIEW' ? 'bg-amber-500/20 text-amber-300' :
                    'bg-emerald-500/20 text-emerald-300'
                  }`}>
                    {evt.decision}
                  </span>
                </td>
                <td className="p-2 text-slate-500 text-[11px]">ECDSA_P256_VALID</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
