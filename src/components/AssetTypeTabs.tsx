import React from 'react';
import { AssetTypeFilter } from '../types';

interface AssetTypeTabsProps {
  activeType: AssetTypeFilter;
  onChangeType: (type: AssetTypeFilter) => void;
  allCount: number;
  leasedCount: number;
  rentedCount: number;
}

export const AssetTypeTabs: React.FC<AssetTypeTabsProps> = ({
  activeType,
  onChangeType,
  allCount,
  leasedCount,
  rentedCount,
}) => {
  const tabs: Array<{ id: AssetTypeFilter; label: string; count: number }> = [
    { id: 'All', label: 'All Assets', count: allCount },
    { id: 'Leased', label: 'Leased', count: leasedCount },
    { id: 'Rented', label: 'Rented', count: rentedCount },
  ];

  return (
    <div className="flex items-center justify-center gap-2 p-1.5 bg-slate-200/90 rounded-xl border border-slate-300 shadow-2xs mx-auto">
      {tabs.map((tab) => {
        const isActive = activeType === tab.id;
        return (
          <button
            key={tab.id}
            id={`tab-asset-${tab.id.toLowerCase()}`}
            type="button"
            onClick={() => onChangeType(tab.id)}
            className={`whitespace-nowrap flex items-center gap-2 px-4 sm:px-5 py-2 rounded-lg text-sm sm:text-base font-bold transition-all cursor-pointer ${
              isActive
                ? 'bg-[#162744] text-white shadow-xs'
                : 'bg-white text-slate-800 hover:bg-slate-100 hover:text-slate-950 border border-slate-300/80 shadow-2xs'
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`text-xs px-2 py-0.5 rounded-full font-black ${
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
