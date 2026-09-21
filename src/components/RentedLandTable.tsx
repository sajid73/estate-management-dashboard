import React, { useState, useMemo } from 'react';
import { RentedAsset } from '../types';
import {
  Search,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Filter,
} from 'lucide-react';

interface RentedLandTableProps {
  assets: RentedAsset[];
  selectedAssetId: string | null;
  onSelectAssetForMap: (asset: RentedAsset) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

const ITEMS_PER_PAGE = 10;

export const RentedLandTable: React.FC<RentedLandTableProps> = ({
  assets,
  selectedAssetId,
  onSelectAssetForMap,
  searchTerm,
  onSearchChange,
}) => {
  const [currentPage, setCurrentPage] = useState(1);

  // Search across Client Name, Mouza, Category
  const filteredAssets = useMemo(() => {
    if (!searchTerm.trim()) return assets;
    const term = searchTerm.toLowerCase();
    return assets.filter(
      (item) =>
        item.clientName.toLowerCase().includes(term) ||
        item.mouza.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term) ||
        item.landAmount.toLowerCase().includes(term)
    );
  }, [assets, searchTerm]);

  // Pagination calculation (10 per page)
  const totalPages = Math.max(1, Math.ceil(filteredAssets.length / ITEMS_PER_PAGE));
  const validPage = Math.min(currentPage, totalPages);

  const paginatedAssets = useMemo(() => {
    const start = (validPage - 1) * ITEMS_PER_PAGE;
    return filteredAssets.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredAssets, validPage]);

  return (
    <div className="flex flex-col h-full bg-white rounded-lg border border-slate-200 overflow-hidden shadow-2xs">
      {/* Search Header Bar */}
      <div className="p-2.5 border-b border-slate-200 bg-slate-50/90 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="relative w-full sm:max-w-xs">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            id="table-search-input"
            type="text"
            value={searchTerm}
            onChange={(e) => {
              onSearchChange(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search Client Name, Mouza, Category..."
            className="w-full pl-8 pr-3 py-1 text-xs bg-white border border-slate-300 rounded-md focus:outline-hidden focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-slate-800 placeholder-slate-400"
          />
        </div>

        <div className="text-[11px] text-slate-500 font-medium whitespace-nowrap self-end sm:self-auto">
          Showing <span className="font-bold text-slate-800">{filteredAssets.length}</span> records (10/page)
        </div>
      </div>

      {/* Table Container with Sticky Header */}
      <div className="flex-1 overflow-x-auto overflow-y-auto max-h-[390px] scrollbar-thin">
        <table className="w-full text-left text-xs border-collapse">
          <thead className="sticky top-0 bg-[#162744] text-white font-bold uppercase tracking-wider text-[10px] border-b border-[#22395d] z-10 shadow-xs">
            <tr>
              <th className="py-2.5 px-3">1. Client Name</th>
              <th className="py-2.5 px-3">2. Land Amount</th>
              <th className="py-2.5 px-3">3. Agreement Date</th>
              <th className="py-2.5 px-3">4. Renewable Date</th>
              <th className="py-2.5 px-3 text-center">5. Map View</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {paginatedAssets.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-10 text-slate-400">
                  <Filter className="w-6 h-6 mx-auto mb-1 opacity-40" />
                  <span>No matching records found. Try adjusting the search or filters.</span>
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
                        ? 'bg-teal-100/90 font-medium ring-1 ring-inset ring-teal-600'
                        : 'odd:bg-white even:bg-slate-50/50'
                    }`}
                    onClick={() => onSelectAssetForMap(row)}
                  >
                    {/* 1. Client Name */}
                    <td className="py-2 px-3">
                      <div className="font-semibold text-slate-900">
                        {row.clientName}
                      </div>
                      <div className="text-[10px] text-slate-500 flex items-center gap-1.5 mt-0.5">
                        <span className="font-medium text-teal-700 bg-teal-50 border border-teal-200/80 px-1.5 py-0.2 rounded-xs">
                          {row.category}
                        </span>
                        <span>•</span>
                        <span className="text-slate-600 font-medium">Mouza: {row.mouza}</span>
                      </div>
                    </td>

                    {/* 2. Land Amount */}
                    <td className="py-2 px-3 whitespace-nowrap">
                      <span className="font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded text-[11px] border border-slate-200">
                        {row.landAmount}
                      </span>
                    </td>

                    {/* 3. Agreement Date */}
                    <td className="py-2 px-3 text-slate-600 whitespace-nowrap">
                      {row.agreementDate}
                    </td>

                    {/* 4. Renewable Date */}
                    <td className="py-2 px-3 text-slate-600 whitespace-nowrap font-medium">
                      {row.renewableDate}
                    </td>

                    {/* 5. Map View */}
                    <td className="py-2 px-3 text-center whitespace-nowrap">
                      <button
                        id={`btn-view-map-${row.id}`}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectAssetForMap(row);
                        }}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold rounded-md transition-all shadow-2xs ${
                          isSelected
                            ? 'bg-teal-700 text-white ring-2 ring-teal-500'
                            : 'bg-teal-50 text-teal-700 hover:bg-teal-600 hover:text-white border border-teal-300'
                        }`}
                        title={`View ${row.clientName} on map`}
                      >
                        <MapPin className="w-3.5 h-3.5" />
                        <span>View Map</span>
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
            className="p-1 rounded text-slate-600 hover:bg-slate-200 disabled:opacity-30 disabled:hover:bg-transparent"
            title="First Page"
          >
            <ChevronsLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={validPage <= 1}
            className="p-1 rounded text-slate-600 hover:bg-slate-200 disabled:opacity-30 disabled:hover:bg-transparent"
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
            className="p-1 rounded text-slate-600 hover:bg-slate-200 disabled:opacity-30 disabled:hover:bg-transparent"
            title="Next Page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setCurrentPage(totalPages)}
            disabled={validPage >= totalPages}
            className="p-1 rounded text-slate-600 hover:bg-slate-200 disabled:opacity-30 disabled:hover:bg-transparent"
            title="Last Page"
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
