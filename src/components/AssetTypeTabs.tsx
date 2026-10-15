import React from 'react';
import { AssetTypeFilter } from '../types';

interface AssetTypeTabsProps {
  activeType: AssetTypeFilter;
  onChangeType: (type: AssetTypeFilter) => void;
  allCount: number;
  leasedCount: number;
  licensedCount?: number;
  rentedCount?: number;
  allocationsCount: number;
}

export const AssetTypeTabs: React.FC<AssetTypeTabsProps> = ({
  activeType,
  onChangeType,
  allCount,
  leasedCount,
  licensedCount,
  rentedCount,
  allocationsCount,
}) => {
  const finalLicensedCount = licensedCount ?? rentedCount ?? 0;

  const tabs: Array<{ id: AssetTypeFilter; label: string; count: number }> = [
    { id: 'All', label: 'All Assets', count: allCount },
    { id: 'Leased', label: 'Leased', count: leasedCount },
    { id: 'Licensed', label: 'Licensed', count: finalLicensedCount },
    { id: 'Allocations', label: 'Allocated (6-Month)', count: allocationsCount },
  ];

  return (
    <div className="flex items-center justify-center gap-1.5 sm:gap-2 p-1.5 bg-slate-200/90 rounded-xl border border-slate-300 shadow-2xs mx-auto overflow-x-auto max-w-full">
      {tabs.map((tab) => {
        const isActive = activeType === tab.id;
        return (
          <button
            key={tab.id}
            id={`tab-asset-${tab.id.toLowerCase()}`}
            type="button"
            onClick={() => onChangeType(tab.id)}
            className={`whitespace-nowrap flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              isActive
                ? 'bg-[#162744] text-white shadow-xs'
                : 'bg-white text-slate-800 hover:bg-slate-100 hover:text-slate-950 border border-slate-300/80 shadow-2xs'
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`text-[11px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full font-black ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-200 text-slate-800'
              }`}
            >
              {tab.count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
