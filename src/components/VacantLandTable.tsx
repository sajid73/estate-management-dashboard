import React, { useState, useMemo, useEffect } from 'react';
import { VacantAsset } from '../types';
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
  AlertCircle,
} from 'lucide-react';

interface VacantLandTableProps {
  assets: VacantAsset[];
  selectedAssetId: string | null;
  onSelectAssetForMap: (asset: VacantAsset) => void;
}

const ITEMS_PER_PAGE = 10;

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
      case 'Available for Lease':
        return 'bg-teal-100 text-teal-900 border-teal-300';
      case 'Under Survey':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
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

      {/* Table Container with Sticky Header */}
      <div className="flex-1 overflow-x-auto overflow-y-auto min-h-[220px] scrollbar-thin">
        <table className="w-full min-w-[860px] text-left text-xs border-collapse">
          <thead className="sticky top-0 bg-[#162744] text-white font-bold uppercase tracking-wider text-[10px] border-b border-[#22395d] z-10 shadow-xs">
            <tr>
              <th className="py-2.5 px-3 min-w-[190px]">Vacant Plot Name</th>
              <th className="py-2.5 px-2.5 min-w-[120px]">Proposed Category</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">Land Amount</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">Mouza</th>
              <th className="py-2.5 px-3 min-w-[180px]">Proposed Zoning / Use</th>
              <th className="py-2.5 px-2.5 whitespace-nowrap">Tender Status</th>
              <th className="py-2.5 px-2.5 text-center whitespace-nowrap">Details</th>
              <th className="py-2.5 px-2.5 text-center whitespace-nowrap">Map</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {paginatedAssets.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center py-12 text-slate-400">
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
                    {/* Plot Name & Code */}
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-slate-900 text-xs leading-tight">
                        {row.plotName}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                        #{row.plotCode}
                      </div>
                    </td>

                    {/* Proposed Category */}
                    <td className="py-2.5 px-2.5 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 font-semibold text-slate-800 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md text-[11px]">
                        <Building className="w-3 h-3 text-slate-500" />
                        {row.category}
                      </span>
                    </td>

                    {/* Land Amount */}
                    <td className="py-2.5 px-2.5 whitespace-nowrap">
                      <span className="font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded text-[11px] border border-slate-200">
                        {row.landAmount}
                      </span>
                    </td>

                    {/* Mouza */}
                    <td className="py-2.5 px-2.5 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 text-slate-700 font-medium text-[11px]">
                        <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                        {row.mouza}
                      </span>
                    </td>

                    {/* Proposed Zoning / Use */}
                    <td className="py-2.5 px-3">
                      <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                        {row.zoning}
                      </p>
                    </td>

                    {/* Tender Status */}
                    <td className="py-2.5 px-2.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(
                          row.status
                        )}`}
                      >
                        {row.status}
                      </span>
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
                        title={`View details for ${row.plotName}`}
                      >
                        <Info className="w-3.5 h-3.5" />
                        <span>Details</span>
                      </button>
                    </td>

                    {/* Map View Button */}
                    <td className="py-2.5 px-2.5 text-center whitespace-nowrap">
                      <button
                        id={`btn-view-vacant-map-${row.id}`}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectAssetForMap(row);
                        }}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-amber-700 text-white shadow-xs'
                            : 'bg-amber-50 text-amber-900 hover:bg-amber-600 hover:text-white border border-amber-200'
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
                <AlertCircle className="w-4 h-4 text-amber-400" />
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
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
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
