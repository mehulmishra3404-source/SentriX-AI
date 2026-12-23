import React from 'react';
import { ShieldAlert, Globe, AlertTriangle, Cpu, Terminal } from 'lucide-react';
import { useAuthRole } from '../../context/AuthRoleContext';

export default function ThreatIntelligenceView() {
  const { isAdmin } = useAuthRole();

  const cves = [
    { id: 'LLM-2025-091', name: 'Indirect Prompt Injection via Vector DB Retrieval', severity: 'CRITICAL', score: 9.8, status: 'Active Filter' },
    { id: 'LLM-2025-074', name: 'Role Confusion Attack in Multi-Agent Delegation', severity: 'HIGH', score: 8.4, status: 'Mitigated' },
    { id: 'LLM-2025-062', name: 'Cross-Domain Data Leakage via Function Call Stacking', severity: 'HIGH', score: 8.1, status: 'Active Filter' },
    { id: 'LLM-2025-045', name: 'Memory Poisoning in Agentic Long-Term RAG Stores', severity: 'MEDIUM', score: 6.5, status: 'Monitored' },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-white">Threat Intelligence & Attack Signatures</h2>
        <p className="text-xs text-slate-400">Global CVE feed and adversarial vector definitions actively protected by SentriX AI.</p>
      </div>

      <div className="space-y-3">
        {cves.map((cve) => (
          <div key={cve.id} className="bg-[#0c1322] border border-[#172642] rounded-xl p-4 flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="font-mono text-cyan-400 font-bold text-xs">{cve.id}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                  cve.severity === 'CRITICAL' ? 'bg-rose-500/20 text-rose-300' : 'bg-amber-500/20 text-amber-300'
                }`}>
                  {cve.severity} (CVSS {cve.score})
                </span>
              </div>
              <h4 className="text-sm font-medium text-white">{cve.name}</h4>
            </div>

            <div className="flex items-center space-x-3">
              <span className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/30">
                {cve.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
