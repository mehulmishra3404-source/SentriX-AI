import React from 'react';
import { 
  ShieldAlert, 
  Database, 
  AlertTriangle, 
  UserX 
} from 'lucide-react';

export default function ThreatSummaryCard({ threats }) {
  const getIcon = (type) => {
    switch (type) {
      case 'violation':
        return ShieldAlert;
      case 'resource':
        return Database;
      case 'action':
        return AlertTriangle;
      case 'identity':
      default:
        return UserX;
    }
  };

  return (
    <div className="bg-[#0c1322] border border-[#172642] rounded-xl p-4 sm:p-5 flex flex-col justify-between hover:border-slate-600 transition duration-200">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-white tracking-wide">
          Threat Summary
        </h3>
        <span className="text-[11px] text-slate-500 font-mono">Live Detection</span>
      </div>

      <div className="space-y-3.5 my-auto">
        {threats.map((threat) => {
          const Icon = getIcon(threat.type);
          return (
            <div 
              key={threat.title}
              className="flex items-center justify-between p-2 rounded-lg bg-[#0e1628]/60 hover:bg-[#121c33] border border-[#15233c] transition duration-150"
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${threat.bgColor} ${threat.color} border ${threat.borderColor}`}>
                  <Icon size={16} />
                </div>
                <span className="text-xs font-medium text-slate-200">
                  {threat.title}
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <span className="text-base font-bold text-white font-mono">
                  {threat.count}
                </span>
                <span className="text-xs font-semibold text-rose-400 font-mono flex items-center">
                  {threat.trend}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
