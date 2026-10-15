import React, { useState, useMemo, useEffect } from 'react';
import { RentedAsset, AssetCategory } from '../types';
import {
  MapPin,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Inbox,
  Building,
  Building2,
  Store,
  Warehouse,
  ShoppingBag,
  Maximize2,
  Factory,
  Layers,
  Menu,
  X,
  CheckCircle2,
  AlertCircle,
  FileCheck,
} from 'lucide-react';

interface RentedLandTableProps {
  assets: RentedAsset[];
  selectedAssetId: string | null;
  onSelectAssetForMap: (asset: RentedAsset) => void;
}

const ITEMS_PER_PAGE = 10;

// Category-specific icons matching title
const getCategoryIcon = (category: AssetCategory | string) => {
  switch (category) {
    case 'Shop':
      return <Store className="w-3.5 h-3.5 text-blue-600 shrink-0" />;
    case 'Warehouse':
      return <Warehouse className="w-3.5 h-3.5 text-amber-600 shrink-0" />;
    case 'Office':
      return <Building2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />;
    case 'Market':
      return <ShoppingBag className="w-3.5 h-3.5 text-emerald-600 shrink-0" />;
    case 'Open Space':
      return <Maximize2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />;
    case 'Commercial Space':
      return <Building className="w-3.5 h-3.5 text-sky-600 shrink-0" />;
    case 'Industrial Space':
      return <Factory className="w-3.5 h-3.5 text-violet-600 shrink-0" />;
    default:
      return <Layers className="w-3.5 h-3.5 text-slate-500 shrink-0" />;
  }
};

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

      {/* Table Container with Sticky Header - Fits container without horizontal scroll */}
      <div className="flex-1 overflow-x-auto overflow-y-auto min-h-[220px] scrollbar-thin">
        <table className="w-full text-left text-xs border-collapse">
          <thead className="sticky top-0 bg-[#162744] text-white font-bold uppercase tracking-wider text-[10px] border-b border-[#22395d] z-10 shadow-xs">
            <tr>
              <th className="py-2.5 px-3">Client Name</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">Category</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">Lease Dates</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">Installment Fee</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">Paid Amount</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">Due Amount</th>
              <th className="py-2.5 px-2 text-center whitespace-nowrap w-[76px]">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {paginatedAssets.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-12 text-slate-400">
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
                    {/* Client Name with Land Amount & Mouza */}
                    <td className="py-2 px-3">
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

                    {/* Category with proper specific icon */}
                    <td className="py-2 px-2.5 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md text-[11px]">
                        {getCategoryIcon(row.category)}
                        {row.category}
                      </span>
                    </td>

                    {/* Lease Dates (2 Lines: Renewable date and Agreement date) */}
                    <td className="py-2 px-2.5 whitespace-nowrap">
                      <div className="text-[11px] text-slate-800 font-semibold leading-tight">
                        <span className="text-[10px] text-slate-400 font-normal">Ren: </span>
                        {row.renewableDate}
                      </div>
                      <div className="text-[10px] text-slate-500 leading-tight mt-0.5">
                        <span className="text-slate-400">Agr: </span>
                        {row.agreementDate}
                      </div>
                    </td>

                    {/* Installment Fee (2 Lines: Plain amount matching badge color, then status badge) */}
                    <td className="py-2 px-2.5 whitespace-nowrap">
                      {row.installmentStatus === 'Paid' ? (
                        <div className="flex flex-col items-start leading-tight">
                          <span className="text-xs font-normal text-emerald-700">
                            {row.installmentAmount.toLocaleString()} BDT
                          </span>
                          <span className="inline-block mt-0.5 px-2 py-0.2 rounded-full text-[10px] font-bold uppercase tracking-wide bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-2xs">
                            Paid
                          </span>
                        </div>
                      ) : (
                        <div className="flex flex-col items-start leading-tight">
                          <span className="text-xs font-normal text-rose-700">
                            {row.installmentAmount.toLocaleString()} BDT
                          </span>
                          <span className="inline-block mt-0.5 px-2 py-0.2 rounded-full text-[10px] font-bold uppercase tracking-wide bg-rose-100 text-rose-800 border border-rose-300 shadow-2xs">
                            Unpaid
                          </span>
                        </div>
                      )}
                    </td>

                    {/* Paid Amount (Total amount paid so far for this asset) */}
                    <td className="py-2 px-2.5 whitespace-nowrap">
                      <div className="flex flex-col items-start leading-tight">
                        <span className="text-xs font-semibold text-emerald-800">
                          {row.paidAmount.toLocaleString()} BDT
                        </span>
                        <span className="text-[10px] text-slate-400 font-normal">
                          Paid so far
                        </span>
                      </div>
                    </td>

                    {/* Due Amount (Amount + Duration in bracket) */}
                    <td className="py-2 px-2.5 whitespace-nowrap">
                      {row.dueAmount > 0 ? (
                        <div
                          className="cursor-help inline-flex flex-wrap items-baseline gap-1"
                          title={`${row.dueMonths} ${row.dueMonths === 1 ? 'month' : 'months'} due: ${row.dueAmount.toLocaleString()} BDT`}
                        >
                          <span className="font-bold text-rose-700 text-xs">
                            {row.dueAmount.toLocaleString()} BDT
                          </span>
                          <span className="text-[10px] text-slate-500 font-semibold">
                            ({row.dueMonths} {row.dueMonths === 1 ? 'm' : 'mos'})
                          </span>
                        </div>
                      ) : (
                        <div className="cursor-default" title="No overdue balance">
                          <span className="text-slate-400 font-medium text-xs">0 BDT</span>
                        </div>
                      )}
                    </td>

                    {/* Actions Column (Map first, Details 3-bar Menu second) */}
                    <td className="py-2 px-2 text-center whitespace-nowrap w-[76px]">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectAssetForMap(row);
                          }}
                          className="p-1 rounded-md text-teal-600 hover:text-teal-800 hover:bg-teal-50 border border-teal-200 transition-colors cursor-pointer shadow-2xs"
                          title="Locate on Map"
                          aria-label="Locate on Map"
                        >
                          <MapPin className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDetailAsset(row);
                          }}
                          className="p-1 rounded-md text-blue-600 hover:text-blue-800 hover:bg-blue-50 border border-blue-200 transition-colors cursor-pointer shadow-2xs"
                          title="View Asset Details"
                          aria-label="View Asset Details"
                        >
                          <Menu className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="px-3 py-2 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
        <div className="text-slate-500 hidden sm:block">
          Showing {assets.length > 0 ? (validPage - 1) * ITEMS_PER_PAGE + 1 : 0} to{' '}
          {Math.min(validPage * ITEMS_PER_PAGE, assets.length)} of {assets.length} entries
        </div>

        <div className="flex items-center gap-1 mx-auto sm:mx-0">
          <button
            type="button"
            onClick={() => setCurrentPage(1)}
            disabled={validPage === 1}
            className="p-1 rounded border border-slate-300 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            title="First Page"
          >
            <ChevronsLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={validPage === 1}
            className="p-1 rounded border border-slate-300 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            title="Previous Page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="px-2 text-xs font-semibold text-slate-700">
            {validPage} / {totalPages}
          </span>

          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={validPage === totalPages}
            className="p-1 rounded border border-slate-300 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            title="Next Page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage(totalPages)}
            disabled={validPage === totalPages}
            className="p-1 rounded border border-slate-300 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            title="Last Page"
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Small Asset Details Popup Modal */}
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
                <FileCheck className="w-4 h-4 text-teal-400" />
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
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                      detailAsset.assetType === 'Allocations' ||
                      detailAsset.assetType === 'Allocation'
                        ? 'bg-purple-100 text-purple-900 border-purple-300'
                        : detailAsset.assetType === 'Leased'
                        ? 'bg-teal-100 text-teal-900 border-teal-300'
                        : 'bg-amber-100 text-amber-900 border-amber-300'
                    }`}
                  >
                    {detailAsset.assetType === 'Allocations' ||
                    detailAsset.assetType === 'Allocation'
                      ? 'Allocated (6-Month)'
                      : detailAsset.assetType}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                    {getCategoryIcon(detailAsset.category)}
                    {detailAsset.category}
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

              {/* Installment, Paid and Due info */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-600">Installment Fee:</span>
                  {detailAsset.installmentStatus === 'Paid' ? (
                    <div className="flex items-center gap-2">
                      <span className="font-normal text-emerald-700">
                        {detailAsset.installmentAmount.toLocaleString()} BDT
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 border border-emerald-300">
                        Paid
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="font-normal text-rose-700">
                        {detailAsset.installmentAmount.toLocaleString()} BDT
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-rose-100 text-rose-800 border border-rose-300">
                        Unpaid
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-slate-200 pt-2">
                  <span className="font-semibold text-slate-600">Paid Amount (So far):</span>
                  <span className="font-bold text-emerald-700 text-xs">
                    {detailAsset.paidAmount.toLocaleString()} BDT
                  </span>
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

                {detailAsset.allocationDuration && (
                  <div className="flex items-center justify-between border-t border-slate-200 pt-2">
                    <span className="font-semibold text-slate-600">Allocation Duration:</span>
                    <span className="font-bold text-purple-700 text-xs">
                      {detailAsset.allocationDuration}
                    </span>
                  </div>
                )}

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
