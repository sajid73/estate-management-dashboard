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
    <div className="flex items-center gap-1.5 border-b border-slate-200 pb-2">
      {tabs.map((tab) => {
        const isActive = activeType === tab.id;
        return (
          <button
            key={tab.id}
            id={`tab-asset-${tab.id.toLowerCase()}`}
            type="button"
            onClick={() => onChangeType(tab.id)}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              isActive
                ? 'bg-[#162744] text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`text-[11px] px-1.5 py-0.2 rounded-full font-bold ${
                isActive
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-100 text-slate-600'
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
