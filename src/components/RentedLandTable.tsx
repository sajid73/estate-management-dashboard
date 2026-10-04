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
  Info,
  X,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Landmark,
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
  const [detailAsset, setDetailAsset] = useState<RentedAsset | null>(null);

  // Reset to page 1 whenever assets list changes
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
    <div className="flex flex-col h-full bg-white rounded-lg border border-slate-200 overflow-hidden shadow-2xs relative">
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
        <table className="w-full min-w-[780px] text-left text-xs border-collapse">
          <thead className="sticky top-0 bg-[#162744] text-white font-bold uppercase tracking-wider text-[10px] border-b border-[#22395d] z-10 shadow-xs">
            <tr>
              <th className="py-2.5 px-3 min-w-[200px]">Client Name</th>
              <th className="py-2.5 px-3 min-w-[130px]">Category</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">Agreement Date</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">Renewable Date</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">Installment Fee</th>
              <th className="py-2.5 px-3 whitespace-nowrap">Due Amount</th>
              <th className="py-2.5 px-2.5 text-center whitespace-nowrap">Details</th>
              <th className="py-2.5 px-2.5 text-center whitespace-nowrap">Map</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {paginatedAssets.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-12 text-slate-400">
                  <Inbox className="w-7 h-7 mx-auto mb-1.5 opacity-40" />
                  <span className="text-xs">No matching asset records found. Adjust your filters or search.</span>
                </td>
              </tr>
            ) : (
              paginatedAssets.map((row) => {
                const isSelected = selectedAssetId === row.id;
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
                    {/* Client Name (Under: Land Amount and Mouza; lease number removed) */}
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-slate-900 text-xs sm:text-sm leading-tight">
                        {row.clientName}
                      </div>
                      <div className="text-[11px] text-slate-600 flex items-center gap-1.5 mt-0.5">
                        <span className="font-bold text-slate-800 bg-slate-100 border border-slate-200 px-1.5 py-0.2 rounded-xs">
                          {row.landAmount}
                        </span>
                        <span className="text-slate-400">•</span>
                        <span className="inline-flex items-center gap-0.5 font-medium text-slate-600">
                          <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                          {row.mouza}
                        </span>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 font-semibold text-slate-800 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md text-[11px]">
                        <Building className="w-3 h-3 text-slate-500" />
                        {row.category}
                      </span>
                    </td>

                    {/* Agreement Date */}
                    <td className="py-2.5 px-2.5 text-slate-600 whitespace-nowrap text-[11px]">
                      {row.agreementDate}
                    </td>

                    {/* Renewable Date */}
                    <td className="py-2.5 px-2.5 text-slate-800 whitespace-nowrap font-medium text-[11px]">
                      {row.renewableDate}
                    </td>

                    {/* Installment Fee (Status Badge) */}
                    <td className="py-2.5 px-2.5 whitespace-nowrap">
                      {row.installmentStatus === 'Paid' ? (
                        <span
                          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300"
                          title="Installment Fee: Paid"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                          Paid
                        </span>
                      ) : (
                        <span
                          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-300"
                          title="Installment Fee: Unpaid"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-600 animate-pulse"></span>
                          Unpaid
                        </span>
                      )}
                    </td>

                    {/* Due Amount (Amount + Duration in bracket & on hover) */}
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

                    {/* Details Column */}
                    <td className="py-2.5 px-2.5 text-center whitespace-nowrap">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDetailAsset(row);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold rounded-md transition-all cursor-pointer bg-slate-100 hover:bg-[#162744] text-slate-700 hover:text-white border border-slate-300 shadow-2xs"
                        title={`View details for ${row.clientName}`}
                      >
                        <Info className="w-3.5 h-3.5" />
                        <span>Details</span>
                      </button>
                    </td>

                    {/* Map Column */}
                    <td className="py-2.5 px-2.5 text-center whitespace-nowrap">
                      <button
                        id={`btn-view-map-${row.id}`}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectAssetForMap(row);
                        }}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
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

      {/* Small Details Popup Dialog (Requirement 10d) */}
      {detailAsset && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/50 backdrop-blur-2xs"
          onClick={() => setDetailAsset(null)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl border border-slate-300 w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="asset-details-title"
          >
            {/* Popup Header */}
            <div className="px-4 py-3 bg-[#162744] text-white flex items-center justify-between border-b border-[#22395d]">
              <div className="flex items-center gap-2">
                <Landmark className="w-4 h-4 text-teal-400" />
                <h3 id="asset-details-title" className="text-sm font-bold tracking-tight">
                  Asset Details
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDetailAsset(null)}
                className="text-slate-300 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
                aria-label="Close details"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Popup Content */}
            <div className="p-4 space-y-3 text-xs text-slate-700">
              <div className="border-b border-slate-100 pb-2">
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  Client / Tenant Name
                </div>
                <div className="text-base font-extrabold text-slate-900 mt-0.5">
                  {detailAsset.clientName}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 text-teal-900 border border-teal-300">
                    {detailAsset.assetType}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                    {detailAsset.category}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    #{detailAsset.id}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Land Amount</div>
                  <div className="text-sm font-black text-slate-900">{detailAsset.landAmount}</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Mouza Location</div>
                  <div className="text-sm font-bold text-slate-800 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {detailAsset.mouza}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Agreement Date</div>
                  <div className="font-semibold text-slate-800">{detailAsset.agreementDate}</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Renewable Date</div>
                  <div className="font-semibold text-slate-800">{detailAsset.renewableDate}</div>
                </div>
              </div>

              {/* Installment and Due info */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-600">Installment Fee Status:</span>
                  {detailAsset.installmentStatus === 'Paid' ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      Paid
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-300">
                      <AlertCircle className="w-3 h-3 text-rose-600" />
                      Unpaid
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-slate-200 pt-2">
                  <span className="font-semibold text-slate-600">Due Amount:</span>
                  {detailAsset.dueAmount > 0 ? (
                    <span className="font-bold text-rose-700 text-xs">
                      {detailAsset.dueAmount.toLocaleString()} BDT ({detailAsset.dueMonths} {detailAsset.dueMonths === 1 ? 'month' : 'months'})
                    </span>
                  ) : (
                    <span className="font-semibold text-slate-500">0 BDT (No Due)</span>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-slate-200 pt-2 text-[10px] text-slate-400">
                  <span>Coordinates:</span>
                  <span className="font-mono">{detailAsset.latitude.toFixed(4)}, {detailAsset.longitude.toFixed(4)}</span>
                </div>
              </div>
            </div>

            {/* Popup Footer */}
            <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  const target = detailAsset;
                  setDetailAsset(null);
                  onSelectAssetForMap(target);
                }}
                className="px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-md text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Locate on Map</span>
              </button>

              <button
                type="button"
                onClick={() => setDetailAsset(null)}
                className="px-3.5 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-md text-xs transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
