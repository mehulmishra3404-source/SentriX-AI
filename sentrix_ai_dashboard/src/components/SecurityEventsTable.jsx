import React, { useState, useMemo } from 'react';
import { 
  Search, 
  ChevronDown, 
  ArrowUpDown, 
  Bot, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Eye,
  FileSpreadsheet,
  ShieldCheck,
  ShieldAlert
} from 'lucide-react';
import { useAuthRole } from '../context/AuthRoleContext';

export default function SecurityEventsTable({ events, selectedEvent, onSelectEvent, onOverrideDecision }) {
  const { isAdmin } = useAuthRole();
  const [searchTerm, setSearchTerm] = useState('');
  const [agentFilter, setAgentFilter] = useState('All Agents');
  const [resourceFilter, setResourceFilter] = useState('All Resources');
  const [decisionFilter, setDecisionFilter] = useState('All Decisions');
  const [sortOrder, setSortOrder] = useState('Newest');

  // Filter and search logic
  const filteredEvents = useMemo(() => {
    return events
      .filter((evt) => {
        const matchesSearch =
          searchTerm === '' ||
          evt.agent.toLowerCase().includes(searchTerm.toLowerCase()) ||
          evt.resource.toLowerCase().includes(searchTerm.toLowerCase()) ||
          evt.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
          evt.intent.toLowerCase().includes(searchTerm.toLowerCase()) ||
          evt.policy.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesAgent = agentFilter === 'All Agents' || evt.agent === agentFilter;
        const matchesResource = resourceFilter === 'All Resources' || evt.resource === resourceFilter;
        const matchesDecision = decisionFilter === 'All Decisions' || evt.decision === decisionFilter;

        return matchesSearch && matchesAgent && matchesResource && matchesDecision;
      })
      .sort((a, b) => {
        if (sortOrder === 'Newest') {
          return new Date(b.timestamp) - new Date(a.timestamp);
        } else if (sortOrder === 'Oldest') {
          return new Date(a.timestamp) - new Date(b.timestamp);
        } else if (sortOrder === 'Highest Risk') {
          return b.riskScore - a.riskScore;
        }
        return 0;
      });
  }, [events, searchTerm, agentFilter, resourceFilter, decisionFilter, sortOrder]);

  // Unique lists for dropdowns
  const uniqueAgents = ['All Agents', ...new Set(events.map((e) => e.agent))];
  const uniqueResources = ['All Resources', ...new Set(events.map((e) => e.resource))];
  const uniqueDecisions = ['All Decisions', 'ALLOW', 'BLOCK', 'REVIEW'];

  const getIntentBadge = (intent) => {
    if (intent === 'SAFE') {
      return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30';
    }
    if (intent === 'SUSPICIOUS') {
      return 'bg-amber-500/15 text-amber-400 border border-amber-500/30';
    }
    return 'bg-blue-500/15 text-blue-400 border border-blue-500/30';
  };

  const getPolicyBadge = (policy) => {
    if (policy === 'ALLOWED') {
      return 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30';
    }
    if (policy === 'DENIED') {
      return 'bg-rose-500/15 text-rose-400 border border-rose-500/30';
    }
    return 'bg-amber-500/15 text-amber-400 border border-amber-500/30';
  };

  const getDecisionBadge = (decision) => {
    if (decision === 'ALLOW') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
          <CheckCircle size={11} />
          <span>ALLOW</span>
        </span>
      );
    }
    if (decision === 'BLOCK') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-500/20 text-rose-400 border border-rose-500/40">
          <XCircle size={11} />
          <span>BLOCK</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/40">
        <AlertTriangle size={11} />
        <span>REVIEW</span>
      </span>
    );
  };

  return (
    <div className="bg-[#0c1322] border border-[#172642] rounded-xl p-4 sm:p-5 flex flex-col justify-between hover:border-slate-600 transition duration-200">
      {/* Title & Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="text-sm font-semibold text-white tracking-wide">
            Security Events
          </h3>
          <span className="text-[11px] text-slate-400">
            Showing {filteredEvents.length} of {events.length} logged interactions
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Search bar */}
          <div className="relative flex-1 sm:w-64 min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by agent, resource, action, or user..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#080d19] border border-[#1a2b47] rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/50"
            />
          </div>

          {/* All Agents Dropdown */}
          <select
            value={agentFilter}
            onChange={(e) => setAgentFilter(e.target.value)}
            className="bg-[#080d19] border border-[#1a2b47] rounded-lg px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-cyan-500"
          >
            {uniqueAgents.map((ag) => (
              <option key={ag} value={ag}>{ag}</option>
            ))}
          </select>

          {/* All Resources Dropdown */}
          <select
            value={resourceFilter}
            onChange={(e) => setResourceFilter(e.target.value)}
            className="bg-[#080d19] border border-[#1a2b47] rounded-lg px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-cyan-500"
          >
            {uniqueResources.map((res) => (
              <option key={res} value={res}>{res}</option>
            ))}
          </select>

          {/* All Decisions Dropdown */}
          <select
            value={decisionFilter}
            onChange={(e) => setDecisionFilter(e.target.value)}
            className="bg-[#080d19] border border-[#1a2b47] rounded-lg px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-cyan-500"
          >
            {uniqueDecisions.map((dec) => (
              <option key={dec} value={dec}>{dec}</option>
            ))}
          </select>

          {/* Sort Dropdown */}
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="bg-[#080d19] border border-[#1a2b47] rounded-lg px-2.5 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-cyan-500"
          >
            <option value="Newest">Sort: Newest</option>
            <option value="Oldest">Sort: Oldest</option>
            <option value="Highest Risk">Sort: Highest Risk</option>
          </select>
        </div>
      </div>

      {/* Table Container with horizontal scroll for responsiveness */}
      <div className="overflow-x-auto rounded-lg border border-[#15233c] bg-[#090f1e]">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-[#172744] bg-[#0b1426] text-slate-400 uppercase text-[10px] tracking-wider font-semibold">
              <th className="py-2.5 px-3">#</th>
              <th className="py-2.5 px-3">
                <div className="flex items-center gap-1">
                  <span>Timestamp</span>
                  <ArrowUpDown size={11} className="text-slate-500" />
                </div>
              </th>
              <th className="py-2.5 px-3">Agent</th>
              <th className="py-2.5 px-3">Resource</th>
              <th className="py-2.5 px-3">Action</th>
              <th className="py-2.5 px-3">Identity</th>
              <th className="py-2.5 px-3">
                <div className="flex items-center gap-1">
                  <span>Intent</span>
                  <ArrowUpDown size={11} className="text-slate-500" />
                </div>
              </th>
              <th className="py-2.5 px-3">Policy</th>
              <th className="py-2.5 px-3">Risk Score</th>
              <th className="py-2.5 px-3">Decision</th>
              <th className="py-2.5 px-3 text-center">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#132038]">
            {filteredEvents.map((evt) => {
              const isSelected = selectedEvent && selectedEvent.id === evt.id;
              return (
                <tr
                  key={evt.id}
                  onClick={() => onSelectEvent(evt)}
                  className={`
                    hover:bg-[#111c34] transition-colors cursor-pointer
                    ${isSelected ? 'bg-[#142340] border-l-2 border-l-cyan-400' : ''}
                  `}
                >
                  <td className="py-2.5 px-3 text-slate-500 font-mono">{evt.id}</td>
                  <td className="py-2.5 px-3 text-slate-300 font-mono whitespace-nowrap">
                    {evt.timestamp}
                  </td>
                  <td className="py-2.5 px-3">
                    <div className="flex items-center space-x-1.5 font-medium text-white">
                      <div className="w-5 h-5 rounded bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                        <Bot size={12} />
                      </div>
                      <span>{evt.agent}</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-3 font-mono text-cyan-300 text-[11px]">
                    {evt.resource}
                  </td>
                  <td className="py-2.5 px-3 text-slate-300 font-medium">
                    {evt.action}
                  </td>
                  <td className="py-2.5 px-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      {evt.identity}
                    </span>
                  </td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${getIntentBadge(evt.intent)}`}>
                      {evt.intent}
                    </span>
                  </td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${getPolicyBadge(evt.policy)}`}>
                      {evt.policy}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 font-mono font-semibold">
                    <span className={
                      evt.riskScore >= 70 ? 'text-rose-400' : evt.riskScore >= 30 ? 'text-amber-400' : 'text-emerald-400'
                    }>
                      {evt.riskScore}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    {getDecisionBadge(evt.decision)}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectEvent(evt);
                      }}
                      className="text-cyan-400 hover:text-cyan-300 font-medium hover:underline text-xs"
                    >
                      View
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
