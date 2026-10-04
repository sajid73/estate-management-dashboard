import React, { useState, useMemo, useEffect } from 'react';
import { X, AlertCircle, TableProperties, MapPin, Search } from 'lucide-react';
import { VacantAsset, AssetCategory, MouzaLocation } from '../types';
import { vacantLandData } from '../data/vacantLandData';
import { VacantLandTable } from './VacantLandTable';
import { VacantLandMap } from './VacantLandMap';
import { MapErrorBoundary } from './MapErrorBoundary';
import { MultiSelectDropdown } from './MultiSelectDropdown';

interface VacantLandModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ALL_MOUZAS: MouzaLocation[] = [
  'Patenga',
  'Halishahar',
  'Agrabad',
  'Bandar',
  'North Halishahar',
  'South Halishahar',
  'Chattogram Port',
  'Faujdarhat',
];

const CATEGORY_TABS: Array<{ id: AssetCategory | 'All'; label: string }> = [
  { id: 'All', label: 'All Vacant Plots' },
  { id: 'Open Space', label: 'Open Space' },
  { id: 'Warehouse', label: 'Warehouse' },
  { id: 'Industrial Space', label: 'Industrial' },
  { id: 'Office', label: 'Office' },
  { id: 'Commercial Space', label: 'Commercial' },
  { id: 'Shop', label: 'Shop' },
  { id: 'Market', label: 'Market' },
];

export const VacantLandModal: React.FC<VacantLandModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [mobileView, setMobileView] = useState<'table' | 'map'>('table');
  const [activeCategory, setActiveCategory] = useState<AssetCategory | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMouzas, setSelectedMouzas] = useState<string[]>([]);
  const [selectedAsset, setSelectedAsset] = useState<VacantAsset | null>(null);

  useEffect(() => {
    if (isOpen) {
      setMobileView('table');
      setSelectedAsset(null);
    }
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedMouzas([]);
    setSelectedAsset(null);
  };

  const hasActiveFilters = searchTerm.trim() !== '' || selectedMouzas.length > 0;

  const filteredAssets = useMemo(() => {
    return vacantLandData.filter((item) => {
      // 1. Category Tab
      if (activeCategory !== 'All' && item.category !== activeCategory) {
        return false;
      }

      // 2. Search Term
      if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase();
        const matches =
          item.plotName.toLowerCase().includes(term) ||
          item.plotCode.toLowerCase().includes(term) ||
          item.mouza.toLowerCase().includes(term) ||
          item.category.toLowerCase().includes(term) ||
          item.zoning.toLowerCase().includes(term) ||
          item.status.toLowerCase().includes(term) ||
          item.landAmount.toLowerCase().includes(term);
        if (!matches) return false;
      }

      // 3. Mouza filter
      if (selectedMouzas.length > 0 && !selectedMouzas.includes(item.mouza)) {
        return false;
      }

      return true;
    });
  }, [activeCategory, searchTerm, selectedMouzas]);

  if (!isOpen) return null;

  return (
    <div
      id="vacant-land-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-1 sm:p-4 bg-black/60 backdrop-blur-xs transition-opacity"
      onClick={onClose}
    >
      <div
        id="vacant-land-modal-dialog"
        className="bg-white w-[98vw] sm:w-[92vw] h-[96vh] sm:h-[90vh] rounded-xl shadow-2xl border border-slate-300 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="vacant-modal-title"
      >
        {/* Modal Header */}
        <div className="px-3 sm:px-6 py-2.5 sm:py-3 bg-[#162744] text-white flex items-center justify-between border-b border-[#22395d]">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-7 h-7 sm:w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0">
              <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div>
              <h2
                id="vacant-modal-title"
                className="text-xs sm:text-base font-bold tracking-tight text-white uppercase"
              >
                Available / Vacant - Commercial Land Records
              </h2>
              <p className="text-[9px] sm:text-[11px] text-slate-300 truncate max-w-[240px] sm:max-w-none">
                Chittagong Port unallocated plots ready for lease tenders & future allocations (80 acre • {vacantLandData.length} plots)
              </p>
            </div>
          </div>

          <button
            id="btn-close-vacant-modal"
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 flex flex-col p-2 sm:p-4 overflow-y-auto lg:overflow-hidden bg-slate-50 gap-2 sm:gap-3 min-h-0">
          {/* Category Tabs (Styled identical to non-commercial tabs & Centered!) */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 border-b border-slate-200 pb-2">
            <div className="flex-1 flex justify-center w-full overflow-x-auto">
              <div className="flex items-center gap-1.5 p-1.5 bg-slate-200/90 rounded-lg border border-slate-300 scrollbar-thin">
                {CATEGORY_TABS.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  const count =
                    cat.id === 'All'
                      ? vacantLandData.length
                      : vacantLandData.filter((i) => i.category === cat.id).length;

                  return (
                    <button
                      key={cat.id}
                      id={`tab-vacant-${cat.id.toLowerCase().replace(/[\s/.]/g, '-')}`}
                      type="button"
                      onClick={() => {
                        setActiveCategory(cat.id);
                        setSelectedAsset(null);
                      }}
                      className={`whitespace-nowrap flex items-center gap-2 px-3 py-1.5 rounded-md text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#162744] text-white shadow-xs'
                          : 'bg-white text-slate-800 hover:bg-slate-100 hover:text-slate-950 border border-slate-300/80 shadow-2xs'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded-full font-black ${
                          isActive
                            ? 'bg-amber-500 text-white'
                            : 'bg-slate-200 text-slate-800'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile View Switcher: Table vs Map */}
            <div
              id="mobile-view-toggle-vacant"
              className="flex lg:hidden items-center p-0.5 bg-slate-200/90 rounded-lg self-center sm:self-auto gap-0.5 shrink-0"
            >
              <button
                type="button"
                onClick={() => setMobileView('table')}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-md transition-all ${
                  mobileView === 'table'
                    ? 'bg-[#162744] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <TableProperties className="w-3.5 h-3.5" />
                <span>Table</span>
              </button>
              <button
                type="button"
                onClick={() => setMobileView('map')}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-md transition-all ${
                  mobileView === 'map'
                    ? 'bg-[#162744] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Map ({filteredAssets.length})</span>
              </button>
            </div>
          </div>

          {/* Filter Row: Search & Mouza only */}
          <div className="bg-white p-2.5 rounded-lg border border-slate-200 shadow-2xs flex flex-wrap items-center gap-2.5">
            {/* Search Input */}
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setSelectedAsset(null);
                }}
                placeholder="Search vacant plot name, code, mouza, zoning..."
                className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded-md text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>

            {/* Mouza Location Filter */}
            <div className="min-w-[180px]">
              <MultiSelectDropdown
                label="Mouza"
                options={ALL_MOUZAS}
                selected={selectedMouzas}
                onChange={(m) => {
                  setSelectedMouzas(m);
                  setSelectedAsset(null);
                }}
                placeholder="All Mouzas"
              />
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold border border-rose-200 rounded-md text-xs transition-colors cursor-pointer"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* Content Area: Side-by-Side (60/40) on Desktop, Tabbed on Mobile */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 overflow-hidden min-h-0">
            {/* Table */}
            <div
              className={`${
                mobileView === 'table' ? 'flex' : 'hidden lg:flex'
              } lg:col-span-7 flex-col min-h-0 h-full`}
            >
              <VacantLandTable
                assets={filteredAssets}
                selectedAssetId={selectedAsset?.id || null}
                onSelectAssetForMap={(asset) => {
                  setSelectedAsset(asset);
                  setMobileView('map');
                }}
              />
            </div>

            {/* Spatial Map */}
            <div
              className={`${
                mobileView === 'map' ? 'flex' : 'hidden lg:flex'
              } lg:col-span-5 flex-col min-h-0 h-full`}
            >
              <MapErrorBoundary>
                <VacantLandMap
                  assets={filteredAssets}
                  selectedAsset={selectedAsset}
                  onResetMap={() => setSelectedAsset(null)}
                  onMarkerClick={(asset) => setSelectedAsset(asset)}
                  isVisible={mobileView === 'map'}
                  onSwitchToTable={() => setMobileView('table')}
                />
              </MapErrorBoundary>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-3 sm:px-6 py-2 bg-white border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
          <div className="text-[10px] sm:text-[11px] text-slate-500">
            Showing <strong className="text-slate-800">{filteredAssets.length}</strong> of{' '}
            <strong>{vacantLandData.length}</strong> vacant plots
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1 sm:py-1.5 bg-[#162744] hover:bg-slate-900 text-white font-semibold rounded-md transition-colors text-xs cursor-pointer shadow-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
