import React, { useState, useMemo, useEffect } from 'react';
import { NonCommercialAsset } from '../types';
import {
  MapPin,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Inbox,
  Building2,
  ShieldAlert,
  Landmark,
} from 'lucide-react';

interface NonCommercialTableProps {
  assets: NonCommercialAsset[];
  selectedAssetId: string | null;
  onSelectAssetForMap: (asset: NonCommercialAsset) => void;
}

const ITEMS_PER_PAGE = 10;

export const NonCommercialTable: React.FC<NonCommercialTableProps> = ({
  assets,
  selectedAssetId,
  onSelectAssetForMap,
}) => {
  const [currentPage, setCurrentPage] = useState(1);

  // Reset to page 1 whenever assets list changes (e.g. search/filter changes)
  useEffect(() => {
    setCurrentPage(1);
  }, [assets]);

  const totalPages = Math.max(1, Math.ceil(assets.length / ITEMS_PER_PAGE));
  const validPage = Math.min(currentPage, totalPages);

  const paginatedAssets = useMemo(() => {
    const start = (validPage - 1) * ITEMS_PER_PAGE;
    return assets.slice(start, start + ITEMS_PER_PAGE);
  }, [assets, validPage]);

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'CPA-Occupied Land':
        return 'bg-blue-100 text-blue-900 border-blue-300';
      case 'Govt. / Organizational Land':
        return 'bg-emerald-100 text-emerald-900 border-emerald-300';
      case 'Occupied Land':
        return 'bg-rose-100 text-rose-900 border-rose-300';
      case 'Infrastructure & Waterways':
        return 'bg-cyan-100 text-cyan-900 border-cyan-300';
      case 'Unusable Land':
        return 'bg-slate-200 text-slate-800 border-slate-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg border border-slate-200 overflow-hidden shadow-2xs">
      {/* Table Sub-header: Count Summary */}
      <div className="px-3 py-2 border-b border-slate-200 bg-slate-50 flex items-center justify-between text-xs">
        <div className="text-slate-700 font-semibold">
          Showing <strong className="text-slate-900">{assets.length}</strong> non-commercial records (10 per page)
        </div>
        <div className="text-[11px] text-slate-500">
          Page <strong className="text-slate-900">{validPage}</strong> of {totalPages}
        </div>
      </div>

      {/* Table Container with Sticky Header */}
      <div className="flex-1 overflow-x-auto overflow-y-auto min-h-[220px] scrollbar-thin">
        <table className="w-full min-w-[850px] text-left text-xs border-collapse">
          <thead className="sticky top-0 bg-[#162744] text-white font-bold uppercase tracking-wider text-[10px] border-b border-[#22395d] z-10 shadow-xs">
            <tr>
              <th className="py-2.5 px-3 min-w-[190px]">1. Plot / Installation Name</th>
              <th className="py-2.5 px-2.5 min-w-[130px]">2. Category</th>
              <th className="py-2.5 px-2.5 min-w-[150px]">3. Department / Occupant</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">4. Mouza</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">5. Land Amount</th>
              <th className="py-2.5 px-3 min-w-[200px]">6. Usage / Description</th>
              <th className="py-2.5 px-2.5 text-center whitespace-nowrap">7. Map</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {paginatedAssets.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-12 text-slate-400">
                  <Inbox className="w-7 h-7 mx-auto mb-1.5 opacity-40" />
                  <span className="text-xs">No matching non-commercial plots found. Adjust filters or search.</span>
                </td>
              </tr>
            ) : (
              paginatedAssets.map((row) => {
                const isSelected = selectedAssetId === row.id;
                return (
                  <tr
                    key={row.id}
                    id={`non-comm-row-${row.id}`}
                    className={`transition-colors cursor-pointer hover:bg-emerald-50/70 ${
                      isSelected
                        ? 'bg-emerald-50 font-medium ring-1 ring-inset ring-emerald-500'
                        : 'odd:bg-white even:bg-slate-50/40'
                    }`}
                    onClick={() => onSelectAssetForMap(row)}
                  >
                    {/* 1. Plot Name */}
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-slate-900 text-xs leading-tight">
                        {row.plotName}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                        #{row.id}
                      </div>
                    </td>

                    {/* 2. Category */}
                    <td className="py-2.5 px-2.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${getCategoryBadgeClass(
                          row.category
                        )}`}
                      >
                        {row.category}
                      </span>
                    </td>

                    {/* 3. Department / Occupant */}
                    <td className="py-2.5 px-2.5">
                      <div className="text-slate-800 font-semibold text-[11px] leading-tight">
                        {row.departmentOrOccupant}
                      </div>
                    </td>

                    {/* 4. Mouza */}
                    <td className="py-2.5 px-2.5 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 text-slate-700 font-medium text-[11px]">
                        <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                        {row.mouza}
                      </span>
                    </td>

                    {/* 5. Land Amount */}
                    <td className="py-2.5 px-2.5 whitespace-nowrap">
                      <span className="font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded text-[11px] border border-slate-200">
                        {row.landAmount}
                      </span>
                    </td>

                    {/* 6. Current Usage / Description */}
                    <td className="py-2.5 px-3">
                      <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                        {row.currentUsage}
                      </p>
                    </td>

                    {/* 7. Map View Button */}
                    <td className="py-2.5 px-2.5 text-center whitespace-nowrap">
                      <button
                        id={`btn-view-non-comm-map-${row.id}`}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectAssetForMap(row);
                        }}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-emerald-700 text-white shadow-xs'
                            : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-600 hover:text-white border border-emerald-200'
                        }`}
                        title={`Locate ${row.plotName} on map`}
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        <span>Map</span>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="p-2 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-600">
        <div>
          Page <span className="font-bold text-slate-900">{validPage}</span> of{' '}
          <span className="font-bold text-slate-900">{totalPages}</span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setCurrentPage(1)}
            disabled={validPage <= 1}
            className="p-1 rounded text-slate-600 hover:bg-slate-200 disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer"
            title="First Page"
          >
            <ChevronsLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={validPage <= 1}
            className="p-1 rounded text-slate-600 hover:bg-slate-200 disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer"
            title="Previous Page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="px-2 font-bold text-slate-800">
            {validPage}
          </span>

          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={validPage >= totalPages}
            className="p-1 rounded text-slate-600 hover:bg-slate-200 disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer"
            title="Next Page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage(totalPages)}
            disabled={validPage >= totalPages}
            className="p-1 rounded text-slate-600 hover:bg-slate-200 disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer"
            title="Last Page"
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
