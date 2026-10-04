import React, { useState, useMemo, useEffect } from 'react';
import {
  X,
  TableProperties,
  MapPin,
  Search,
  Anchor,
  Landmark,
  ShieldAlert,
  Waves,
  Mountain,
  Layers,
} from 'lucide-react';
import { NonCommercialAsset, NonCommercialCategoryName, MouzaLocation } from '../types';
import { nonCommercialData } from '../data/nonCommercialData';
import { NonCommercialTable } from './NonCommercialTable';
import { NonCommercialMap } from './NonCommercialMap';
import { MapErrorBoundary } from './MapErrorBoundary';
import { MultiSelectDropdown } from './MultiSelectDropdown';

interface NonCommercialModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory?: NonCommercialCategoryName | 'All';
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

const CATEGORIES: Array<{
  id: NonCommercialCategoryName | 'All';
  label: string;
  countAcre: string;
  icon: React.ReactNode;
}> = [
  { id: 'All', label: 'All Non-Commercial', countAcre: '2,750 acre', icon: <Layers className="w-3.5 h-3.5" /> },
  { id: 'CPA-Occupied Land', label: 'CPA-Occupied', countAcre: '820 acre', icon: <Anchor className="w-3.5 h-3.5" /> },
  { id: 'Govt. / Organizational Land', label: 'Govt. / Org.', countAcre: '640 acre', icon: <Landmark className="w-3.5 h-3.5" /> },
  { id: 'Occupied Land', label: 'Occupied Land', countAcre: '310 acre', icon: <ShieldAlert className="w-3.5 h-3.5" /> },
  { id: 'Infrastructure & Waterways', label: 'Infrastructure', countAcre: '560 acre', icon: <Waves className="w-3.5 h-3.5" /> },
  { id: 'Unusable Land', label: 'Unusable Land', countAcre: '420 acre', icon: <Mountain className="w-3.5 h-3.5" /> },
];

export const NonCommercialModal: React.FC<NonCommercialModalProps> = ({
  isOpen,
  onClose,
  initialCategory = 'All',
}) => {
  const [mobileView, setMobileView] = useState<'table' | 'map'>('table');
  const [activeCategory, setActiveCategory] = useState<NonCommercialCategoryName | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMouzas, setSelectedMouzas] = useState<string[]>([]);
  const [selectedAsset, setSelectedAsset] = useState<NonCommercialAsset | null>(null);

  // Sync initialCategory when modal opens
  useEffect(() => {
    if (isOpen) {
      setActiveCategory(initialCategory);
      setMobileView('table');
      setSelectedAsset(null);
    }
  }, [isOpen, initialCategory]);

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

  // Clear all filters
  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedMouzas([]);
    setSelectedAsset(null);
  };

  const hasActiveFilters = searchTerm.trim() !== '' || selectedMouzas.length > 0;

  // Filtered dataset
  const filteredAssets = useMemo(() => {
    return nonCommercialData.filter((item) => {
      // 1. Category filter
      if (activeCategory !== 'All' && item.category !== activeCategory) {
        return false;
      }

      // 2. Search term filter
      if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase();
        const matches =
          item.plotName.toLowerCase().includes(term) ||
          item.departmentOrOccupant.toLowerCase().includes(term) ||
          item.mouza.toLowerCase().includes(term) ||
          item.landAmount.toLowerCase().includes(term) ||
          item.currentUsage.toLowerCase().includes(term);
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
      id="non-commercial-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-1 sm:p-4 bg-black/60 backdrop-blur-xs transition-opacity"
      onClick={onClose}
    >
      <div
        id="non-commercial-modal-dialog"
        className="bg-white w-[98vw] sm:w-[92vw] h-[96vh] sm:h-[90vh] rounded-xl shadow-2xl border border-slate-300 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="non-commercial-modal-title"
      >
        {/* Modal Header */}
        <div className="px-3 sm:px-6 py-2.5 sm:py-3 bg-[#162744] text-white flex items-center justify-between border-b border-[#22395d]">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-7 h-7 sm:w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-blue-300 shrink-0">
              <Anchor className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div>
              <h2
                id="non-commercial-modal-title"
                className="text-xs sm:text-base font-bold tracking-tight text-white uppercase"
              >
                Non-Commercial Land & Spatial Records
              </h2>
              <p className="text-[9px] sm:text-[11px] text-slate-300 truncate max-w-[240px] sm:max-w-none">
                Chittagong Port Authority internal reserves, institutional plots & waterways (2,750 acre)
              </p>
            </div>
          </div>

          <button
            id="btn-close-non-commercial-modal"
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
          {/* Category Tabs (High Visibility & Centered) */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 border-b border-slate-200 pb-2">
            <div className="flex-1 flex justify-center w-full overflow-x-auto">
              <div className="flex items-center gap-1.5 p-1.5 bg-slate-200/90 rounded-lg border border-slate-300 scrollbar-thin">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      id={`tab-non-comm-${cat.id.toLowerCase().replace(/[\s/.]/g, '-')}`}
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
                      <span className="shrink-0">{cat.icon}</span>
                      <span>{cat.label}</span>
                      <span
                        className={`text-[11px] px-1.5 py-0.2 rounded-full font-black ${
                          isActive
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-200 text-slate-800'
                        }`}
                      >
                        {cat.countAcre}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile View Switcher: Table vs Map */}
            <div
              id="mobile-view-toggle-non-comm"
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

          {/* Filter Row: Search & Mouza (Pixel-aligned on the exact same horizontal level) */}
          <div className="bg-white p-2.5 sm:p-3 rounded-lg border border-slate-200 shadow-2xs flex flex-wrap items-end gap-2.5">
            {/* Search Input with matching label */}
            <div className="flex-1 min-w-[220px] flex flex-col gap-1 text-xs">
              <label htmlFor="search-non-comm-input" className="font-semibold text-slate-700 h-[18px] flex items-center">
                Search
              </label>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="search-non-comm-input"
                  type="text"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setSelectedAsset(null);
                  }}
                  placeholder="Search plot name, department, mouza, usage..."
                  className="w-full pl-8 pr-7 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-[34px]"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Mouza Location Filter */}
            <div className="w-[190px] sm:w-[220px]">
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
                className="h-[34px] px-3 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold border border-rose-200 rounded-lg text-xs transition-colors cursor-pointer flex items-center justify-center shrink-0 shadow-2xs"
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
              <NonCommercialTable
                assets={filteredAssets}
                selectedAssetId={selectedAsset?.id || null}
                onSelectAssetForMap={(asset) => {
                  setSelectedAsset(asset);
                  setMobileView('map');
                }}
              />
            </div>

            {/* Chittagong Map */}
            <div
              className={`${
                mobileView === 'map' ? 'flex' : 'hidden lg:flex'
              } lg:col-span-5 flex-col min-h-0 h-full`}
            >
              <MapErrorBoundary>
                <NonCommercialMap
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
            <strong>{nonCommercialData.length}</strong> plots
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
