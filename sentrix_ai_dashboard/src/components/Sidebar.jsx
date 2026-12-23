import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  BarChart3, 
  ShieldAlert, 
  Settings, 
  ShieldCheck,
  Zap,
  Lock,
  Cpu
} from 'lucide-react';
import { useAuthRole } from '../context/AuthRoleContext';

export default function Sidebar() {
  const { 
    activeTab, 
    setActiveTab, 
    isMobileNavOpen, 
    setIsMobileNavOpen,
    isAdmin,
    setAdminControlModalOpen 
  } = useAuthRole();

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'Audit Logs', icon: FileText },
    { name: 'Analytics', icon: BarChart3 },
    { name: 'Threat Intelligence', icon: ShieldAlert },
    { name: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop overlay */}
      {isMobileNavOpen && (
        <div 
          onClick={() => setIsMobileNavOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
        />
      )}

      <aside className={`
        fixed lg:static top-0 bottom-0 left-0 z-30
        w-60 bg-[#070c18] border-r border-[#15233c] flex flex-col justify-between
        transition-transform duration-300 ease-in-out
        ${isMobileNavOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Navigation items list */}
        <div className="pt-5 px-3 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.name;

            return (
              <button
                key={item.name}
                onClick={() => {
                  setActiveTab(item.name);
                  setIsMobileNavOpen(false);
                }}
                className={`
                  w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150
                  ${isActive 
                    ? 'bg-[#1a56db] text-white shadow-[0_0_15px_rgba(26,86,219,0.5)] font-semibold' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }
                `}
              >
                <Icon size={18} className={isActive ? 'text-white' : 'text-slate-400'} />
                <span>{item.name}</span>
              </button>
            );
          })}

          {/* Admin Powers Special Sidebar Action (when in Admin role) */}
          {isAdmin && (
            <div className="pt-4 mt-4 border-t border-[#16233a]">
              <div className="text-[11px] font-semibold text-rose-400 uppercase tracking-wider px-3 mb-2 flex items-center gap-1.5">
                <Lock size={12} />
                <span>Admin Controls</span>
              </div>
              <button
                onClick={() => setAdminControlModalOpen(true)}
                className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-xs font-medium text-rose-300 bg-rose-950/40 hover:bg-rose-900/50 border border-rose-800/40 transition shadow-[0_0_10px_rgba(244,63,94,0.15)]"
              >
                <Zap size={15} className="text-rose-400" />
                <span>Power Control Center</span>
              </button>
            </div>
          )}
        </div>

        {/* Sidebar Footer: SentriX AI v1.0.0 */}
        <div className="p-4 border-t border-[#15233c] flex items-center space-x-3 text-slate-400">
          <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-700/60 flex items-center justify-center text-cyan-400">
            <ShieldCheck size={18} />
          </div>
          <div className="text-left">
            <p className="text-xs font-semibold text-slate-200">SentriX AI</p>
            <p className="text-[10px] text-slate-500 font-mono">v1.0.0</p>
          </div>
        </div>
      </aside>
    </>
  );
}
