import React, { useState, useMemo, useEffect } from 'react';
import { X, Building2 } from 'lucide-react';
import { AssetTypeFilter, RentedAsset, MouzaLocation, AssetCategory } from '../types';
import { rentedLandData } from '../data/rentedLandData';
import { AssetTypeTabs } from './AssetTypeTabs';
import { RentedLandFilters } from './RentedLandFilters';
import { RentedLandTable } from './RentedLandTable';
import { EstateMap } from './EstateMap';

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
  const rentedCount = useMemo(
    () => rentedLandData.filter((i) => i.assetType === 'Rented').length,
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
      // 1. Asset Type Tab ('All', 'Leased', or 'Rented')
      if (activeAssetType !== 'All' && item.assetType !== activeAssetType) {
        return false;
      }

      // 2. Search Term Filter
      if (searchTerm.trim()) {
        const term = searchTerm.toLowerCase();
        const matches =
          item.clientName.toLowerCase().includes(term) ||
          item.mouza.toLowerCase().includes(term) ||
          item.category.toLowerCase().includes(term) ||
          item.landAmount.toLowerCase().includes(term);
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
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-xs transition-opacity"
      onClick={onClose}
    >
      <div
        id="rented-land-modal-dialog"
        className="bg-white w-[95vw] sm:w-[92vw] h-[94vh] sm:h-[90vh] rounded-xl shadow-2xl border border-slate-300 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Modal Header */}
        <div className="px-4 sm:px-6 py-3 bg-[#162744] text-white flex items-center justify-between border-b border-[#22395d]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-400 shrink-0">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <h2
                id="modal-title"
                className="text-sm sm:text-base font-bold tracking-tight text-white uppercase"
              >
                Already Rented - Land & Asset Details
              </h2>
              <p className="text-[10px] sm:text-[11px] text-slate-300">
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
        <div className="flex-1 flex flex-col p-3 sm:p-4 overflow-hidden bg-slate-50 gap-3">
          {/* Top Asset Type Tabs: All | Leased | Rented */}
          <AssetTypeTabs
            activeType={activeAssetType}
            onChangeType={(type) => {
              setActiveAssetType(type);
              setSelectedAsset(null);
            }}
            allCount={allCount}
            leasedCount={leasedCount}
            rentedCount={rentedCount}
          />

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

          {/* 60 / 40 Split Layout (60% Left Table, 40% Right Map) */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 overflow-hidden min-h-0">
            {/* Left: 60% Table (7 columns) */}
            <div className="lg:col-span-7 flex flex-col min-h-0 h-full">
              <RentedLandTable
                assets={filteredAssets}
                selectedAssetId={selectedAsset?.id || null}
                onSelectAssetForMap={(asset) => setSelectedAsset(asset)}
              />
            </div>

            {/* Right: 40% Chittagong Spatial Map (5 columns) */}
            <div className="lg:col-span-5 flex flex-col min-h-0 h-full">
              <EstateMap
                assets={filteredAssets}
                selectedAsset={selectedAsset}
                onResetMap={() => setSelectedAsset(null)}
                onMarkerClick={(asset) => setSelectedAsset(asset)}
              />
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-4 sm:px-6 py-2.5 bg-white border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
          <div className="text-[11px] text-slate-500">
            Showing <strong className="text-slate-800">{filteredAssets.length}</strong> of{' '}
            <strong>{allCount}</strong> total asset records
          </div>
          <button
            id="btn-close-modal-footer"
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-[#162744] hover:bg-slate-900 text-white font-semibold rounded-md transition-colors text-xs cursor-pointer shadow-xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
