import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  Bell, 
  ChevronDown, 
  Smartphone, 
  Menu, 
  X, 
  Sliders, 
  UserCheck, 
  Shield, 
  Zap,
  Lock,
  Unlock
} from 'lucide-react';
import { useAuthRole } from '../context/AuthRoleContext';

export default function TopNav() {
  const { 
    role, 
    toggleRole, 
    isAdmin, 
    userProfile, 
    isMobileNavOpen, 
    setIsMobileNavOpen,
    mobilePreviewModalOpen,
    setMobilePreviewModalOpen,
    setAdminControlModalOpen,
    showToast
  } = useAuthRole();

  const [currentTime, setCurrentTime] = useState('2025-08-12 14:32:17');
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  useEffect(() => {
    // Keep exact timestamp from screenshot initially or update subtly
    const timer = setInterval(() => {
      const now = new Date();
      // Format: YYYY-MM-DD HH:MM:SS
      const pad = (n) => String(n).padStart(2, '0');
      const formatted = `2025-08-12 ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
      setCurrentTime(formatted);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="w-full bg-[#090e1a]/95 border-b border-[#152238] px-4 lg:px-6 py-3 sticky top-0 z-40 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Brand Logo & Subtitle */}
        <div className="flex items-center space-x-3">
          {/* Mobile hamburger */}
          <button 
            onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            aria-label="Toggle Navigation"
          >
            {isMobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* Sentrix Shield Icon */}
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/30 border border-cyan-500/40 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <svg 
              className="w-6 h-6 text-cyan-400" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <div className="absolute inset-0 rounded-xl bg-cyan-400/10 blur-sm pointer-events-none" />
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                SentriX AI
              </h1>
              {/* Role Indicator Tag */}
              <span className={`text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full border ${
                isAdmin 
                  ? 'bg-rose-500/15 text-rose-300 border-rose-500/40 shadow-[0_0_8px_rgba(244,63,94,0.2)]' 
                  : 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40'
              }`}>
                {isAdmin ? 'Admin Panel (Full Control)' : 'User Panel (Read Only)'}
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Semantic Security Control Layer for LLM-Integrated Applications
            </p>
          </div>
        </div>

        {/* Right Section: Status, Time, Notifications, User Role switcher */}
        <div className="flex items-center space-x-3 sm:space-x-5">
          {/* Mobile View Preview Switcher (Matches bottom-right preview in user screenshot) */}
          <button
            onClick={() => setMobilePreviewModalOpen(true)}
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-300 bg-slate-800/80 hover:bg-slate-700 hover:text-cyan-300 rounded-lg border border-slate-700 transition"
            title="Preview Mobile Layout as seen in screenshot"
          >
            <Smartphone size={14} className="text-cyan-400" />
            <span>Mobile Preview</span>
          </button>

          {/* Admin Command Center Quick Button (Available for Admin) */}
          {isAdmin && (
            <button
              onClick={() => setAdminControlModalOpen(true)}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-300 bg-rose-950/40 hover:bg-rose-900/60 rounded-lg border border-rose-700/50 shadow-[0_0_10px_rgba(244,63,94,0.15)] transition"
            >
              <Zap size={14} className="text-rose-400 animate-pulse" />
              <span>Admin Power Center</span>
            </button>
          )}

          {/* System Online & Timestamp Indicator */}
          <div className="hidden sm:flex flex-col items-end text-right">
            <div className="flex items-center space-x-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-[0_0_8px_#10B981]"></span>
              </span>
              <span className="text-xs font-semibold text-emerald-400 tracking-wide">
                System Online
              </span>
            </div>
            <span className="text-[11px] text-slate-400 font-mono">
              Last Updated: {currentTime}
            </span>
          </div>

          {/* Notifications Bell */}
          <div className="relative">
            <button 
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition"
              aria-label="Notifications"
            >
              <Bell size={18} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_6px_#06b6d4]"></span>
            </button>

            {/* Notification Dropdown */}
            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-[#0c1424] border border-[#1d2f4e] rounded-xl shadow-2xl p-3 z-50 animate-in fade-in zoom-in-95">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <span className="text-xs font-semibold text-white">System Security Alerts</span>
                  <span className="text-[10px] bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded-full">3 New</span>
                </div>
                <div className="space-y-2 mt-2 max-h-60 overflow-y-auto">
                  <div className="p-2 rounded bg-rose-950/30 border border-rose-900/40 text-xs">
                    <p className="font-semibold text-rose-300">BLOCKED: WeatherAgent</p>
                    <p className="text-slate-400 text-[11px]">Unauthorized access attempt to salary_database.</p>
                  </div>
                  <div className="p-2 rounded bg-amber-950/30 border border-amber-900/40 text-xs">
                    <p className="font-semibold text-amber-300">REVIEW: FinanceAgent</p>
                    <p className="text-slate-400 text-[11px]">Unusual transaction batch on payment_api.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Role Switcher & User Profile */}
          <div className="relative">
            <div 
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              className="flex items-center space-x-2.5 p-1 sm:px-2 sm:py-1 rounded-lg hover:bg-slate-800/60 cursor-pointer transition border border-transparent hover:border-slate-700/60"
            >
              {/* Avatar circle with initial "A" */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm text-white shadow-md ${
                isAdmin 
                  ? 'bg-gradient-to-tr from-blue-600 to-cyan-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]' 
                  : 'bg-gradient-to-tr from-slate-600 to-slate-400'
              }`}>
                {userProfile.avatarLetter}
              </div>
              <div className="hidden md:flex flex-col text-left">
                <span className="text-xs font-semibold text-white leading-tight">
                  {userProfile.name}
                </span>
                <span className="text-[11px] text-slate-400 leading-tight">
                  Security Analyst
                </span>
              </div>
              <ChevronDown size={14} className="text-slate-400 hidden md:block" />
            </div>

            {/* Profile & Panel Switcher Modal / Dropdown */}
            {userDropdownOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-[#0c1424] border border-[#1e3052] rounded-xl shadow-2xl p-3.5 z-50">
                <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                    isAdmin ? 'bg-blue-600' : 'bg-slate-600'
                  }`}>
                    {userProfile.avatarLetter}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{userProfile.name}</h4>
                    <p className="text-xs text-slate-400">{userProfile.roleTitle}</p>
                  </div>
                </div>

                <div className="py-2.5">
                  <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-2">
                    Access Mode Control
                  </div>

                  {/* Switch Role Button */}
                  <button
                    onClick={() => {
                      toggleRole();
                      setUserDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-2.5 rounded-lg text-xs font-medium border transition ${
                      isAdmin
                        ? 'bg-slate-800/80 hover:bg-slate-700 text-slate-200 border-slate-700'
                        : 'bg-rose-950/50 hover:bg-rose-900/60 text-rose-300 border-rose-800/60'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      {isAdmin ? <Lock size={14} className="text-rose-400" /> : <Unlock size={14} className="text-cyan-400" />}
                      <span>Switch to {isAdmin ? 'User Panel (Read-Only)' : 'Admin Panel (Full Control)'}</span>
                    </div>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700">
                      Toggle
                    </span>
                  </button>
                </div>

                <div className="pt-2 border-t border-slate-800/80 text-[11px] text-slate-400">
                  <div className="flex items-center justify-between mb-1">
                    <span>Admin Privileges:</span>
                    <span className={isAdmin ? 'text-emerald-400 font-semibold' : 'text-slate-500'}>
                      {isAdmin ? 'Active (Max Power)' : 'Restricted'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Decision Overrides:</span>
                    <span className={isAdmin ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-semibold'}>
                      {isAdmin ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
