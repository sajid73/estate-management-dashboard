import React, { useState, useMemo, useEffect } from 'react';
import { VacantAsset, AssetCategory } from '../types';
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
  Eye,
  X,
  Compass,
} from 'lucide-react';

interface VacantLandTableProps {
  assets: VacantAsset[];
  selectedAssetId: string | null;
  onSelectAssetForMap: (asset: VacantAsset) => void;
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

export const VacantLandTable: React.FC<VacantLandTableProps> = ({
  assets,
  selectedAssetId,
  onSelectAssetForMap,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [detailAsset, setDetailAsset] = useState<VacantAsset | null>(null);

  // Reset page when assets change
  useEffect(() => {
    setCurrentPage(1);
  }, [assets]);

  const totalPages = Math.max(1, Math.ceil(assets.length / ITEMS_PER_PAGE));
  const validPage = Math.min(currentPage, totalPages);

  const paginatedAssets = useMemo(() => {
    const start = (validPage - 1) * ITEMS_PER_PAGE;
    return assets.slice(start, start + ITEMS_PER_PAGE);
  }, [assets, validPage]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Ready for Tender':
        return 'bg-emerald-100 text-emerald-900 border-emerald-300';
      case 'Tender Scheduled':
        return 'bg-blue-100 text-blue-900 border-blue-300';
      case 'Under Survey':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'Available for Lease':
        return 'bg-teal-100 text-teal-900 border-teal-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg border border-slate-200 overflow-hidden shadow-2xs relative">
      {/* Table Sub-header: Count Summary */}
      <div className="px-3 py-2 border-b border-slate-200 bg-slate-50 flex items-center justify-between text-xs">
        <div className="text-slate-700 font-semibold">
          Showing <strong className="text-slate-900">{assets.length}</strong> vacant plots (10 per page)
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
              <th className="py-2.5 px-3">Vacant Plot Name</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">Category</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">Status</th>
              <th className="py-2.5 px-2 text-center whitespace-nowrap w-[76px]">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {paginatedAssets.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-12 text-slate-400">
                  <Inbox className="w-7 h-7 mx-auto mb-1.5 opacity-40" />
                  <span className="text-xs">No matching vacant plots found. Adjust filters or search.</span>
                </td>
              </tr>
            ) : (
              paginatedAssets.map((row) => {
                const isSelected = selectedAssetId === row.id;
                return (
                  <tr
                    key={row.id}
                    id={`vacant-row-${row.id}`}
                    className={`transition-colors cursor-pointer hover:bg-amber-50/70 ${
                      isSelected
                        ? 'bg-amber-50 font-medium ring-1 ring-inset ring-amber-500'
                        : 'odd:bg-white even:bg-slate-50/40'
                    }`}
                    onClick={() => onSelectAssetForMap(row)}
                  >
                    {/* Plot Name with Land Amount & Mouza (Same as Already Rented) */}
                    <td className="py-2 px-3">
                      <div className="font-bold text-slate-900 text-xs sm:text-sm leading-tight">
                        {row.plotName}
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
                        <span className="text-slate-400">•</span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          #{row.plotCode}
                        </span>
                      </div>
                    </td>

                    {/* Proposed Category with matching icon */}
                    <td className="py-2 px-2.5 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md text-[11px]">
                        {getCategoryIcon(row.category)}
                        {row.category}
                      </span>
                    </td>

                    {/* Tender Status */}
                    <td className="py-2 px-2.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border shadow-2xs ${getStatusBadge(
                          row.status
                        )}`}
                      >
                        {row.status}
                      </span>
                    </td>

                    {/* Combined Actions (Details & Map) */}
                    <td className="py-2 px-2 text-center whitespace-nowrap w-[76px]">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDetailAsset(row);
                          }}
                          className="p-1 rounded-md text-blue-600 hover:text-blue-800 hover:bg-blue-50 border border-blue-200 transition-colors cursor-pointer shadow-2xs"
                          title="View Plot Details"
                          aria-label="View Plot Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectAssetForMap(row);
                          }}
                          className="p-1 rounded-md text-amber-600 hover:text-amber-800 hover:bg-amber-50 border border-amber-200 transition-colors cursor-pointer shadow-2xs"
                          title="Locate on Map"
                          aria-label="Locate on Map"
                        >
                          <MapPin className="w-3.5 h-3.5" />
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

      {/* Small Details Popup Dialog */}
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
            aria-labelledby="vacant-details-title"
          >
            {/* Popup Header */}
            <div className="px-4 py-3 bg-[#162744] text-white flex items-center justify-between border-b border-[#22395d]">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-amber-400" />
                <h3 id="vacant-details-title" className="text-sm font-bold tracking-tight">
                  Vacant Plot Details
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
                  Plot Name & Code
                </div>
                <div className="text-base font-extrabold text-slate-900 mt-0.5">
                  {detailAsset.plotName}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                    {getCategoryIcon(detailAsset.category)}
                    {detailAsset.category}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(detailAsset.status)}`}>
                    {detailAsset.status}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    #{detailAsset.plotCode}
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
              </div>

              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Proposed Zoning / Use</div>
                <p className="text-slate-700 leading-relaxed">{detailAsset.zoning}</p>
                <div className="text-[10px] text-slate-400 font-mono mt-2 pt-2 border-t border-slate-200">
                  Coordinates: {detailAsset.latitude.toFixed(4)}, {detailAsset.longitude.toFixed(4)}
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
                className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-md text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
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
