import React from 'react';
import { MultiSelectDropdown } from './MultiSelectDropdown';
import { RotateCcw, Calendar } from 'lucide-react';

interface RentedLandFiltersProps {
  allMouzas: string[];
  selectedMouzas: string[];
  onMouzaChange: (mouzas: string[]) => void;

  allCategories: string[];
  selectedCategories: string[];
  onCategoryChange: (categories: string[]) => void;

  dateFrom: string;
  onDateFromChange: (date: string) => void;

  dateTo: string;
  onDateToChange: (date: string) => void;

  onClearFilters: () => void;
  hasActiveFilters: boolean;
}

export const RentedLandFilters: React.FC<RentedLandFiltersProps> = ({
  allMouzas,
  selectedMouzas,
  onMouzaChange,
  allCategories,
  selectedCategories,
  onCategoryChange,
  dateFrom,
  onDateFromChange,
  dateTo,
  onDateToChange,
  onClearFilters,
  hasActiveFilters,
}) => {
  return (
    <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
        {/* Mouza Multi-Select Filter (4 columns) */}
        <div className="md:col-span-4 relative">
          <MultiSelectDropdown
            label="Mouza"
            options={allMouzas}
            selected={selectedMouzas}
            onChange={onMouzaChange}
            placeholder="All Mouzas"
          />
        </div>

        {/* Category Multi-Select Filter (4 columns) */}
        <div className="md:col-span-4 relative">
          <MultiSelectDropdown
            label="Category"
            options={allCategories}
            selected={selectedCategories}
            onChange={onCategoryChange}
            placeholder="All Categories"
          />
        </div>

        {/* Renewable Date Range (3 columns) */}
        <div className="md:col-span-3 flex flex-col gap-1 text-xs">
          <label className="font-semibold text-slate-700 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>Renewable Date Range</span>
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            <div>
              <input
                id="filter-date-from"
                type="date"
                value={dateFrom}
                onChange={(e) => onDateFromChange(e.target.value)}
                className="w-full px-2 py-1 bg-white border border-slate-300 rounded-md text-[11px] text-slate-700 focus:outline-hidden focus:border-blue-500"
                title="Renewable Date From"
              />
            </div>
            <div>
              <input
                id="filter-date-to"
                type="date"
                value={dateTo}
                onChange={(e) => onDateToChange(e.target.value)}
                className="w-full px-2 py-1 bg-white border border-slate-300 rounded-md text-[11px] text-slate-700 focus:outline-hidden focus:border-blue-500"
                title="Renewable Date To"
              />
            </div>
          </div>
        </div>

        {/* Clear Filters Button (1 column) */}
        <div className="md:col-span-1 flex items-end">
          <button
            id="btn-clear-filters"
            type="button"
            onClick={onClearFilters}
            disabled={!hasActiveFilters}
            className={`w-full h-[34px] px-2 py-1 text-xs font-semibold rounded-md border flex items-center justify-center gap-1 transition-all shadow-2xs ${
              hasActiveFilters
                ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100 cursor-pointer'
                : 'bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed opacity-60'
            }`}
            title="Clear all active filters"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Clear</span>
          </button>
        </div>
      </div>
    </div>
  );
};
