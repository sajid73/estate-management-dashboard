import React, { useState } from 'react';
import {
  Home,
  Calendar,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  X,
  Crosshair,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeItem?: string;
  onSelectSubmenu?: (item: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  activeItem = 'Dashboard',
  onSelectSubmenu,
}) => {
  const [isEstateOpen, setIsEstateOpen] = useState(true);

  const estateSubmenuItems = [
    'Setup',
    'Manage Asset',
    'Application',
    'Clients',
    'Client Agreement',
    'Tenant/Client Bill',
    'Transaction',
    'Bill Send to Account',
    'Available Asset',
    'Rented Asset',
    'Reports',
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-xs transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        id="app-sidebar"
        className={`fixed lg:sticky top-0 lg:top-[5.25rem] left-0 z-40 lg:z-10 h-full lg:h-[calc(100vh-5.25rem)] w-60 bg-[#162744] text-slate-300 flex flex-col border-r border-[#22395d] transition-transform duration-200 ease-in-out select-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Top Logo / CPA badge from screenshot */}
        <div className="px-4 py-3 border-b border-[#22395d] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center p-0.5 shadow-sm border border-slate-300">
              <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
                <circle cx="50" cy="50" r="46" stroke="#162744" strokeWidth="4" fill="#ffffff" />
                <path d="M50 16 L50 84 M30 38 Q50 24 70 38 M25 58 Q50 78 75 58" stroke="#162744" strokeWidth="5" strokeLinecap="round" />
                <circle cx="50" cy="28" r="6" fill="#162744" />
                <path d="M22 62 L15 54 M78 62 L85 54" stroke="#162744" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </div>
            <span className="text-xs font-bold text-white tracking-wider uppercase">CPA ESTATE</span>
          </div>

          <div className="flex items-center gap-2">
            <Crosshair className="w-4 h-4 text-blue-400 opacity-80" />
            <button
              onClick={onClose}
              className="lg:hidden text-slate-400 hover:text-white p-1"
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto py-2 px-2 space-y-1 scrollbar-thin text-xs">
          {/* Dashboard Item (Active state matching screenshot) */}
          <button
            id="nav-dashboard-item"
            type="button"
            onClick={() => {
              if (onSelectSubmenu) onSelectSubmenu('Dashboard');
              if (window.innerWidth < 1024) onClose();
            }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md font-medium transition-colors ${
              activeItem === 'Dashboard'
                ? 'bg-blue-600/90 text-white shadow-xs font-semibold'
                : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
            }`}
          >
            <Home className="w-4 h-4 shrink-0 text-white" />
            <span className="truncate tracking-wide">Dashboard</span>
          </button>

          {/* Estate Management System Parent Item */}
          <div className="pt-1">
            <button
              id="nav-estate-parent-btn"
              type="button"
              onClick={() => setIsEstateOpen(!isEstateOpen)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-md font-medium text-slate-200 hover:bg-slate-800/60 transition-colors"
              aria-expanded={isEstateOpen}
            >
              <div className="flex items-center gap-3 truncate">
                <Calendar className="w-4 h-4 text-slate-300 shrink-0" />
                <span className="truncate tracking-tight font-medium text-slate-200">
                  Estate Management Sys
                </span>
              </div>
              {isEstateOpen ? (
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              )}
            </button>

            {/* Submenu with right arrows -> matching screenshot */}
            {isEstateOpen && (
              <div id="estate-submenu" className="mt-0.5 pl-2 space-y-0.5">
                {estateSubmenuItems.map((item) => {
                  const isSelected = activeItem === item;
                  return (
                    <button
                      key={item}
                      id={`nav-sub-${item.toLowerCase().replace(/[\s/]/g, '-')}`}
                      type="button"
                      onClick={() => {
                        if (onSelectSubmenu) onSelectSubmenu(item);
                        if (window.innerWidth < 1024) onClose();
                      }}
                      className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-md text-[11px] transition-colors text-left ${
                        isSelected
                          ? 'bg-slate-800 text-blue-400 font-semibold'
                          : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                      }`}
                    >
                      <ArrowRight className="w-3 h-3 text-slate-400 shrink-0" />
                      <span className="truncate">{item}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-[#22395d] text-[10px] text-slate-400 bg-[#121f36]">
          <div className="text-slate-300 font-semibold">Chittagong Port Authority</div>
          <div className="text-slate-400">Estate Management System v2.0</div>
        </div>
      </aside>
    </>
  );
};
