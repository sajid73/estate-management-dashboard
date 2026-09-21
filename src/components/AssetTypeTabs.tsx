import React from 'react';
import { AssetType } from '../types';
import { FileCheck, KeyRound } from 'lucide-react';

interface AssetTypeTabsProps {
  activeType: AssetType;
  onChangeType: (type: AssetType) => void;
  leasedCount: number;
  rentedCount: number;
}

export const AssetTypeTabs: React.FC<AssetTypeTabsProps> = ({
  activeType,
  onChangeType,
  leasedCount,
  rentedCount,
}) => {
  return (
    <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
      {/* Leased Tab */}
      <button
        id="tab-asset-leased"
        type="button"
        onClick={() => onChangeType('Leased')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-xs ${
          activeType === 'Leased'
            ? 'bg-[#162744] text-white ring-2 ring-blue-600/30'
            : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
        }`}
      >
        <FileCheck
          className={`w-4 h-4 ${
            activeType === 'Leased' ? 'text-teal-400' : 'text-slate-500'
          }`}
        />
        <span>Leased Assets</span>
        <span
          className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
            activeType === 'Leased'
              ? 'bg-teal-500 text-white'
              : 'bg-slate-100 text-slate-700'
          }`}
        >
          {leasedCount}
        </span>
      </button>

      {/* Rented Tab */}
      <button
        id="tab-asset-rented"
        type="button"
        onClick={() => onChangeType('Rented')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-xs ${
          activeType === 'Rented'
            ? 'bg-[#162744] text-white ring-2 ring-blue-600/30'
            : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
        }`}
      >
        <KeyRound
          className={`w-4 h-4 ${
            activeType === 'Rented' ? 'text-orange-400' : 'text-slate-500'
          }`}
        />
        <span>Rented Assets</span>
        <span
          className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
            activeType === 'Rented'
              ? 'bg-orange-500 text-white'
              : 'bg-slate-100 text-slate-700'
          }`}
        >
          {rentedCount}
        </span>
      </button>
    </div>
  );
};
