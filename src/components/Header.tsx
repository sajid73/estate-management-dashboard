import React, { useState } from 'react';
import {
  Bell,
  Maximize,
  Minimize,
  Menu,
  Bot,
} from 'lucide-react';

interface HeaderProps {
  onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
        setIsFullscreen(false);
      }
    }
  };

  return (
    <header className="bg-[#162744] text-white sticky top-0 z-30 shadow-md">
      {/* Main Top Header Bar */}
      <div className="flex items-center justify-between px-3 sm:px-6 py-2 h-14 border-b border-[#22395d]">
        {/* Left: Mobile Toggle & CPA emblem */}
        <div className="flex items-center gap-3">
          <button
            id="btn-sidebar-toggle"
            type="button"
            onClick={onToggleSidebar}
            className="lg:hidden p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-md transition-colors"
            aria-label="Toggle navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* CPA Circular Seal Emblem */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center p-0.5 shadow-sm border border-slate-300 shrink-0">
              <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
                <circle cx="50" cy="50" r="46" stroke="#162744" strokeWidth="4" fill="#ffffff" />
                <path d="M50 16 L50 84 M30 38 Q50 24 70 38 M25 58 Q50 78 75 58" stroke="#162744" strokeWidth="5" strokeLinecap="round" />
                <circle cx="50" cy="28" r="6" fill="#162744" />
                <path d="M22 62 L15 54 M78 62 L85 54" stroke="#162744" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>

        {/* Center: Prominent Title */}
        <div className="text-center">
          <h1 className="text-sm sm:text-base md:text-lg font-bold tracking-wider text-white uppercase drop-shadow-xs">
            CHITTAGONG PORT AUTHORITY
          </h1>
        </div>

        {/* Right: Actions & Demo Profile Info */}
        <div className="flex items-center gap-2 sm:gap-3.5">
          {/* Android/System Icon */}
          <div className="text-emerald-400 p-1.5 hidden sm:flex items-center justify-center" title="System Online">
            <Bot className="w-4 h-4" />
          </div>

          {/* Fullscreen Toggle */}
          <button
            id="btn-fullscreen-toggle"
            type="button"
            onClick={toggleFullscreen}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-700/60 rounded-md transition-colors hidden sm:flex items-center justify-center"
            title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
            aria-label="Toggle Fullscreen"
          >
            {isFullscreen ? (
              <Minimize className="w-4 h-4" />
            ) : (
              <Maximize className="w-4 h-4" />
            )}
          </button>

          {/* Notification Bell with Badge 0 */}
          <div className="relative">
            <button
              id="btn-notification-bell"
              type="button"
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-700/60 rounded-md transition-colors relative"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute -top-0.5 -right-0.5 bg-red-600 text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                0
              </span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-slate-700 rounded-lg shadow-xl py-2 z-50 text-xs text-slate-200">
                <div className="px-3 py-1.5 border-b border-slate-800 text-slate-400 font-semibold uppercase text-[10px]">
                  System Notifications
                </div>
                <div className="px-3 py-2 text-slate-300">No unread notifications</div>
              </div>
            )}
          </div>

          {/* User Profile Info */}
          <div className="flex items-center gap-2 pl-1 border-l border-slate-700/80">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-amber-600 border border-amber-300 flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-xs overflow-hidden">
              <span className="text-[11px] font-bold">MR</span>
            </div>

            <div className="text-left hidden sm:block leading-tight">
              <div className="text-xs font-bold text-white uppercase tracking-tight">
                MD. RAHMAN
              </div>
              <div className="text-[10px] text-slate-300 font-medium tracking-tight uppercase">
                ESTATE MANAGEMENT OFFICER
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sub Header: ALL NEWS ticker bar from screenshot */}
      <div className="bg-[#0f1d33] px-3 sm:px-6 py-1 flex items-center text-xs text-slate-300 border-b border-[#22395d]">
        <span className="font-bold text-slate-200 tracking-wider text-[11px] uppercase whitespace-nowrap mr-3">
          ALL NEWS :
        </span>
        <div className="overflow-hidden whitespace-nowrap text-slate-300 text-[11px] font-normal">
          <span className="inline-block animate-pulse">
            Chittagong Port Authority Estate Management Land Allocation & Lease Status live portal.
          </span>
        </div>
      </div>
    </header>
  );
};
