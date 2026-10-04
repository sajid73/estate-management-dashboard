import React, { useState, useMemo, useEffect } from 'react';
import { RentedAsset } from '../types';
import {
  MapPin,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Inbox,
  Building,
} from 'lucide-react';

interface RentedLandTableProps {
  assets: RentedAsset[];
  selectedAssetId: string | null;
  onSelectAssetForMap: (asset: RentedAsset) => void;
}

const ITEMS_PER_PAGE = 10;

export const RentedLandTable: React.FC<RentedLandTableProps> = ({
  assets,
  selectedAssetId,
  onSelectAssetForMap,
}) => {
  const [currentPage, setCurrentPage] = useState(1);

  // Reset to page 1 whenever assets list changes (e.g., when filters or search change)
  useEffect(() => {
    setCurrentPage(1);
  }, [assets]);

  const totalPages = Math.max(1, Math.ceil(assets.length / ITEMS_PER_PAGE));
  const validPage = Math.min(currentPage, totalPages);

  const paginatedAssets = useMemo(() => {
    const start = (validPage - 1) * ITEMS_PER_PAGE;
    return assets.slice(start, start + ITEMS_PER_PAGE);
  }, [assets, validPage]);

  return (
    <div className="flex flex-col h-full bg-white rounded-lg border border-slate-200 overflow-hidden shadow-2xs">
      {/* Table Sub-header: Count Summary */}
      <div className="px-3 py-2 border-b border-slate-200 bg-slate-50 flex items-center justify-between text-xs">
        <div className="text-slate-700 font-semibold">
          Showing <strong className="text-slate-900">{assets.length}</strong> records (10 per page)
        </div>
        <div className="text-[11px] text-slate-500">
          Page <strong className="text-slate-900">{validPage}</strong> of {totalPages}
        </div>
      </div>

      {/* Table Container with Sticky Header */}
      <div className="flex-1 overflow-x-auto overflow-y-auto min-h-[220px] scrollbar-thin">
        <table className="w-full min-w-[960px] text-left text-xs border-collapse">
          <thead className="sticky top-0 bg-[#162744] text-white font-bold uppercase tracking-wider text-[10px] border-b border-[#22395d] z-10 shadow-xs">
            <tr>
              <th className="py-2.5 px-3 min-w-[170px]">1. Client Name</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">2. Type</th>
              <th className="py-2.5 px-3 min-w-[130px]">3. Category</th>
              <th className="py-2.5 px-2.5 min-w-[110px]">4. Mouza</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">5. Land Amount</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">6. Agreement</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">7. Renewable</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">8. Installment</th>
              <th className="py-2.5 px-3 whitespace-nowrap">9. Due Amount</th>
              <th className="py-2.5 px-2.5 text-center whitespace-nowrap">10. Map</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {paginatedAssets.length === 0 ? (
              <tr>
                <td colSpan={10} className="text-center py-12 text-slate-400">
                  <Inbox className="w-7 h-7 mx-auto mb-1.5 opacity-40" />
                  <span className="text-xs">No matching asset records found. Adjust your filters or search.</span>
                </td>
              </tr>
            ) : (
              paginatedAssets.map((row) => {
                const isSelected = selectedAssetId === row.id;
                const isLeased = row.assetType === 'Leased';
                return (
                  <tr
                    key={row.id}
                    id={`table-row-${row.id}`}
                    className={`transition-colors cursor-pointer hover:bg-teal-50/70 ${
                      isSelected
                        ? 'bg-teal-50 font-medium ring-1 ring-inset ring-teal-500'
                        : 'odd:bg-white even:bg-slate-50/40'
                    }`}
                    onClick={() => onSelectAssetForMap(row)}
                  >
                    {/* 1. Client Name (Clean, prominent with ID tag) */}
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-slate-900 text-xs leading-tight">
                        {row.clientName}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                        #{row.id}
                      </div>
                    </td>

                    {/* 2. Type (Leased vs Rented - Distinct badge) */}
                    <td className="py-2.5 px-2.5 whitespace-nowrap">
                      {isLeased ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 text-teal-900 border border-teal-300">
                          Leased
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                          Rented
                        </span>
                      )}
                    </td>

                    {/* 3. Category (Dedicated, readable cell) */}
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 font-semibold text-slate-800 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md text-[11px]">
                        <Building className="w-3 h-3 text-slate-500" />
                        {row.category}
                      </span>
                    </td>

                    {/* 4. Mouza (Dedicated, readable cell with pin icon) */}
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

                    {/* 6. Agreement Date */}
                    <td className="py-2.5 px-2.5 text-slate-600 whitespace-nowrap text-[11px]">
                      {row.agreementDate}
                    </td>

                    {/* 7. Renewable Date */}
                    <td className="py-2.5 px-2.5 text-slate-800 whitespace-nowrap font-medium text-[11px]">
                      {row.renewableDate}
                    </td>

                    {/* 8. Installment Fee (Status Badge) */}
                    <td className="py-2.5 px-2.5 whitespace-nowrap">
                      {row.installmentStatus === 'Paid' ? (
                        <span
                          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300"
                          title="Installment Fee: Paid"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                          Paid
                        </span>
                      ) : (
                        <span
                          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-300"
                          title="Installment Fee: Unpaid"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-600 animate-pulse"></span>
                          Unpaid
                        </span>
                      )}
                    </td>

                    {/* 9. Due Amount (Amount + Duration in bracket & on hover) */}
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      {row.dueAmount > 0 ? (
                        <div
                          className="cursor-help inline-flex flex-wrap items-baseline gap-1"
                          title={`${row.dueMonths} ${row.dueMonths === 1 ? 'month' : 'months'} due: ${row.dueAmount.toLocaleString()} BDT`}
                        >
                          <span className="font-bold text-rose-700 text-xs">
                            {row.dueAmount.toLocaleString()} BDT
                          </span>
                          <span className="text-[10px] text-slate-500 font-semibold">
                            ({row.dueMonths} {row.dueMonths === 1 ? 'month' : 'months'})
                          </span>
                        </div>
                      ) : (
                        <div className="cursor-default" title="No overdue balance">
                          <span className="text-slate-400 font-medium text-xs">0 BDT</span>
                        </div>
                      )}
                    </td>

                    {/* 10. Map View */}
                    <td className="py-2.5 px-2.5 text-center whitespace-nowrap">
                      <button
                        id={`btn-view-map-${row.id}`}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectAssetForMap(row);
                        }}
                        className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-teal-700 text-white shadow-xs'
                            : 'bg-teal-50 text-teal-700 hover:bg-teal-600 hover:text-white border border-teal-200'
                        }`}
                        title={`Locate ${row.clientName} on map`}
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
