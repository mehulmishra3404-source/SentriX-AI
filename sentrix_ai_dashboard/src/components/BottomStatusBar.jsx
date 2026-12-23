import React, { useState, useEffect } from 'react';
import { RefreshCw, Radio } from 'lucide-react';

export default function BottomStatusBar({ onAutoRefreshTrigger }) {
  const [secondsLeft, setSecondsLeft] = useState(8);
  const [isAutoRefreshOn, setIsAutoRefreshOn] = useState(true);

  useEffect(() => {
    if (!isAutoRefreshOn) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (onAutoRefreshTrigger) onAutoRefreshTrigger();
          return 8;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isAutoRefreshOn, onAutoRefreshTrigger]);

  return (
    <footer className="w-full bg-[#060911] border-t border-[#142036] px-4 lg:px-6 py-2.5 mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
      {/* Left tagline from screenshot */}
      <div className="flex items-center space-x-2">
        <span className="font-semibold text-slate-400">SentriX AI</span>
        <span>|</span>
        <span className="text-slate-500">Security • Intelligence • Safer Tomorrow</span>
      </div>

      {/* Right status metrics from screenshot */}
      <div className="flex items-center space-x-5 font-mono text-[11px]">
        {/* Auto refresh timer */}
        <button
          onClick={() => setIsAutoRefreshOn(!isAutoRefreshOn)}
          className="flex items-center space-x-1.5 hover:text-slate-300 transition cursor-pointer"
          title="Toggle 8s Auto-Refresh"
        >
          <RefreshCw 
            size={12} 
            className={`text-cyan-400 ${isAutoRefreshOn ? 'animate-spin' : 'opacity-40'}`} 
            style={{ animationDuration: '4s' }}
          />
          <span>Auto-refresh: {isAutoRefreshOn ? `${secondsLeft}s` : 'Paused'}</span>
        </button>

        {/* Connected badge */}
        <div className="flex items-center space-x-1.5 text-emerald-400 font-semibold">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_6px_#10B981]"></span>
          </span>
          <span>Connected</span>
        </div>
      </div>
    </footer>
  );
}
