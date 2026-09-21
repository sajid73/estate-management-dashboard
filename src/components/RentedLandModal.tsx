import React, { useState, useMemo, useEffect } from 'react';
import { X, Building2, Layers } from 'lucide-react';
import { AssetType, RentedAsset, MouzaLocation, AssetCategory } from '../types';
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
  // Primary Asset Type Tab: Leased or Rented (default: Leased)
  const [activeAssetType, setActiveAssetType] = useState<AssetType>('Leased');

  // Filters
  const [selectedMouzas, setSelectedMouzas] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Selected asset for map centering & popup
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

  // Counts for tabs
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
    setSelectedMouzas([]);
    setSelectedCategories([]);
    setDateFrom('');
    setDateTo('');
    setSearchTerm('');
    setSelectedAsset(null);
  };

  const hasActiveFilters =
    selectedMouzas.length > 0 ||
    selectedCategories.length > 0 ||
    dateFrom !== '' ||
    dateTo !== '' ||
    searchTerm !== '';

  // Filter pipeline: assetType -> Mouza -> Category -> Date Range
  const filteredAssets = useMemo(() => {
    return rentedLandData.filter((item) => {
      // 1. Asset Type (Leased vs Rented)
      if (item.assetType !== activeAssetType) return false;

      // 2. Mouza Multi-Select Filter
      if (selectedMouzas.length > 0 && !selectedMouzas.includes(item.mouza)) {
        return false;
      }

      // 3. Category Multi-Select Filter
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(item.category)
      ) {
        return false;
      }

      // 4. Renewable Date Range Filter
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
    selectedMouzas,
    selectedCategories,
    dateFrom,
    dateTo,
  ]);

  if (!isOpen) return null;

  return (
    <div
      id="rented-land-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/65 backdrop-blur-xs transition-opacity duration-200"
      onClick={onClose}
    >
      <div
        id="rented-land-modal-dialog"
        className="bg-white w-[94vw] sm:w-[90vw] h-[94vh] sm:h-[90vh] rounded-xl shadow-2xl border border-slate-300 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Modal Header */}
        <div className="px-4 sm:px-6 py-3 bg-[#162744] text-white flex items-center justify-between border-b border-[#22395d]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-400">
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

          <div className="flex items-center gap-2">
            <button
              id="btn-close-modal"
              type="button"
              onClick={onClose}
              className="p-1 text-slate-300 hover:text-white hover:bg-slate-800 rounded-md transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 flex flex-col p-3 sm:p-4 overflow-hidden bg-slate-50 gap-3">
          {/* Top Asset Type Tabs (Leased vs Rented) */}
          <AssetTypeTabs
            activeType={activeAssetType}
            onChangeType={(type) => {
              setActiveAssetType(type);
              setSelectedAsset(null);
            }}
            leasedCount={leasedCount}
            rentedCount={rentedCount}
          />

          {/* Filters Area (Mouza Multi-select, Category Multi-select, Renewable Date Range) */}
          <RentedLandFilters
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

          {/* 60 / 40 Split Layout (Desktop: 60% Left Table, 40% Right Map; Stacked on Mobile) */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 overflow-hidden min-h-0">
            {/* Left: 60% Table (7 cols out of 12) */}
            <div className="lg:col-span-7 flex flex-col min-h-0 h-full">
              <RentedLandTable
                assets={filteredAssets}
                selectedAssetId={selectedAsset?.id || null}
                onSelectAssetForMap={(asset) => setSelectedAsset(asset)}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
              />
            </div>

            {/* Right: 40% Chittagong Map (5 cols out of 12) */}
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
        <div className="px-4 sm:px-6 py-2 bg-white border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
          <div className="text-[11px] text-slate-500">
            Showing <strong className="text-slate-800">{filteredAssets.length}</strong> {activeAssetType.toLowerCase()} records in Chittagong estate registry
          </div>
          <button
            id="btn-close-modal-footer"
            type="button"
            onClick={onClose}
            className="px-4 py-1 bg-[#162744] hover:bg-slate-900 text-white font-semibold rounded-md transition-colors text-xs shadow-2xs cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
