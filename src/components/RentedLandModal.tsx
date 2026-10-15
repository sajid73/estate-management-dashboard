import React, { useState, useMemo, useEffect } from 'react';
import { X, KeyRound, TableProperties, MapPin } from 'lucide-react';
import { AssetTypeFilter, RentedAsset, MouzaLocation, AssetCategory } from '../types';
import { rentedLandData } from '../data/rentedLandData';
import { AssetTypeTabs } from './AssetTypeTabs';
import { RentedLandFilters } from './RentedLandFilters';
import { RentedLandTable } from './RentedLandTable';
import { EstateMap } from './EstateMap';
import { MapErrorBoundary } from './MapErrorBoundary';

interface RentedLandModalProps {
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

const ALL_CATEGORIES: AssetCategory[] = [
  'Shop',
  'Open Space',
  'Office',
  'Warehouse',
  'Market',
  'Commercial Space',
  'Industrial Space',
  'Other',
];

export const RentedLandModal: React.FC<RentedLandModalProps> = ({
  isOpen,
  onClose,
}) => {
  // Mobile View Switcher ('table' vs 'map')
  const [mobileView, setMobileView] = useState<'table' | 'map'>('table');

  // Primary Asset Type Tab: 'All' | 'Leased' | 'Rented' (Default: 'All')
  const [activeAssetType, setActiveAssetType] = useState<AssetTypeFilter>('All');

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMouzas, setSelectedMouzas] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Selected asset for map fly-to and popup highlight
  const [selectedAsset, setSelectedAsset] = useState<RentedAsset | null>(null);

  // Reset to table view whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setMobileView('table');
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

  // Tab counts
  const allCount = rentedLandData.length;
  const leasedCount = useMemo(
    () => rentedLandData.filter((i) => i.assetType === 'Leased').length,
    []
  );
  const licensedCount = useMemo(
    () =>
      rentedLandData.filter(
        (i) => i.assetType === 'Licensed' || i.assetType === 'Rented'
      ).length,
    []
  );
  const allocationsCount = useMemo(
    () =>
      rentedLandData.filter(
        (i) => i.assetType === 'Allocations' || i.assetType === 'Allocation'
      ).length,
    []
  );

  // Clear all filters
  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedMouzas([]);
    setSelectedCategories([]);
    setDateFrom('');
    setDateTo('');
    setSelectedAsset(null);
  };

  const hasActiveFilters =
    searchTerm.trim() !== '' ||
    selectedMouzas.length > 0 ||
    selectedCategories.length > 0 ||
    dateFrom !== '' ||
    dateTo !== '';

  // Filter pipeline: Asset Type -> Search -> Mouza -> Category -> Date Range
  const filteredAssets = useMemo(() => {
    return rentedLandData.filter((item) => {
      // 1. Asset Type Tab ('All', 'Leased', 'Licensed', or 'Allocations')
      if (activeAssetType !== 'All') {
        if (activeAssetType === 'Allocations') {
          if (
            item.assetType !== 'Allocations' &&
            item.assetType !== 'Allocation'
          ) {
            return false;
          }
        } else if (activeAssetType === 'Licensed') {
          if (item.assetType !== 'Licensed' && item.assetType !== 'Rented') {
            return false;
          }
        } else if (item.assetType !== activeAssetType) {
          return false;
        }
      }

      // 2. Search Term Filter
      if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase();
        const matches =
          item.clientName.toLowerCase().includes(term) ||
          item.mouza.toLowerCase().includes(term) ||
          item.category.toLowerCase().includes(term) ||
          item.landAmount.toLowerCase().includes(term) ||
          item.installmentStatus.toLowerCase().includes(term);
        if (!matches) return false;
      }

      // 3. Mouza Multi-Select Filter
      if (selectedMouzas.length > 0 && !selectedMouzas.includes(item.mouza)) {
        return false;
      }

      // 4. Category Multi-Select Filter
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(item.category)
      ) {
        return false;
      }

      // 5. Renewable Date Range Filter
      if (dateFrom || dateTo) {
        const itemDate = new Date(item.renewableDate);
        if (!isNaN(itemDate.getTime())) {
          if (dateFrom) {
            const from = new Date(dateFrom);
            if (itemDate < from) return false;
          }
          if (dateTo) {
            const to = new Date(dateTo);
            to.setHours(23, 59, 59, 999);
            if (itemDate > to) return false;
          }
        }
      }

      return true;
    });
  }, [
    activeAssetType,
    searchTerm,
    selectedMouzas,
    selectedCategories,
    dateFrom,
    dateTo,
  ]);

  if (!isOpen) return null;

  return (
    <div
      id="rented-land-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-1 sm:p-4 bg-black/60 backdrop-blur-xs transition-opacity"
      onClick={onClose}
    >
      <div
        id="rented-land-modal-dialog"
        className="bg-white w-[98vw] sm:w-[92vw] h-[96vh] sm:h-[90vh] rounded-xl shadow-2xl border border-slate-300 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Modal Header */}
        <div className="px-3 sm:px-6 py-2.5 sm:py-3 bg-[#162744] text-white flex items-center justify-between border-b border-[#22395d]">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-7 h-7 sm:w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-400 shrink-0">
              <KeyRound className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div>
              <h2
                id="modal-title"
                className="text-xs sm:text-base font-bold tracking-tight text-white uppercase"
              >
                Already Rented - Land & Asset Details
              </h2>
              <p className="text-[9px] sm:text-[11px] text-slate-300 truncate max-w-[240px] sm:max-w-none">
                Chittagong Port Authority estate allocation records & spatial locations
              </p>
            </div>
          </div>

          <button
            id="btn-close-modal"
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
          {/* Top Controls: Asset Type Tabs + Mobile View Switcher (Table vs Map) */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 border-b border-slate-200 pb-2">
            <div className="flex-1 flex justify-center w-full">
              <AssetTypeTabs
                activeType={activeAssetType}
                onChangeType={(type) => {
                  setActiveAssetType(type);
                  setSelectedAsset(null);
                }}
                allCount={allCount}
                leasedCount={leasedCount}
                licensedCount={licensedCount}
                allocationsCount={allocationsCount}
              />
            </div>

            {/* Mobile View Switcher: Table vs Map (Visible on mobile/tablet screens only) */}
            <div
              id="mobile-view-toggle"
              className="flex lg:hidden items-center p-0.5 bg-slate-200/90 rounded-lg self-center sm:self-auto gap-0.5 shrink-0"
            >
              <button
                id="btn-mobile-view-table"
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
                id="btn-mobile-view-map"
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

          {/* Unified Filter Row with Search, Mouza, Category, Renewable Dates, and Clear */}
          <RentedLandFilters
            searchTerm={searchTerm}
            onSearchChange={(val) => {
              setSearchTerm(val);
              setSelectedAsset(null);
            }}
            allMouzas={ALL_MOUZAS}
            selectedMouzas={selectedMouzas}
            onMouzaChange={(m) => {
              setSelectedMouzas(m);
              setSelectedAsset(null);
            }}
            allCategories={ALL_CATEGORIES}
            selectedCategories={selectedCategories}
            onCategoryChange={(c) => {
              setSelectedCategories(c);
              setSelectedAsset(null);
            }}
            dateFrom={dateFrom}
            onDateFromChange={(d) => {
              setDateFrom(d);
              setSelectedAsset(null);
            }}
            dateTo={dateTo}
            onDateToChange={(d) => {
              setDateTo(d);
              setSelectedAsset(null);
            }}
            onClearFilters={handleClearFilters}
            hasActiveFilters={hasActiveFilters}
          />

          {/* Content Area: Side-by-Side (60/40) on Desktop, Tabbed on Mobile */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 overflow-hidden min-h-0">
            {/* Table: Full on mobile when table tab active; 60% (7 cols) on desktop */}
            <div
              className={`${
                mobileView === 'table' ? 'flex' : 'hidden lg:flex'
              } lg:col-span-7 flex-col min-h-0 h-full`}
            >
              <RentedLandTable
                assets={filteredAssets}
                selectedAssetId={selectedAsset?.id || null}
                onSelectAssetForMap={(asset) => {
                  setSelectedAsset(asset);
                  setMobileView('map');
                }}
              />
            </div>

            {/* Chittagong Spatial Map: Full on mobile when map tab active; 40% (5 cols) on desktop */}
            <div
              className={`${
                mobileView === 'map' ? 'flex' : 'hidden lg:flex'
              } lg:col-span-5 flex-col min-h-0 h-full`}
            >
              <MapErrorBoundary>
                <EstateMap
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
            <strong>{allCount}</strong> records
          </div>
          <button
            id="btn-close-modal-footer"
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
