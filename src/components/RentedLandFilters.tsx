import React, { useState } from 'react';
import { MultiSelectDropdown } from './MultiSelectDropdown';
import { RotateCcw, Calendar, Search, X, SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react';

interface RentedLandFiltersProps {
  searchTerm: string;
  onSearchChange: (val: string) => void;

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
  searchTerm,
  onSearchChange,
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
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const advancedFiltersCount =
    selectedMouzas.length +
    selectedCategories.length +
    (dateFrom ? 1 : 0) +
    (dateTo ? 1 : 0);

  return (
    <div className="bg-white p-2 sm:p-3 rounded-lg border border-slate-200 shadow-2xs">
      {/* Mobile-Only Top Search + Filter Toggle Bar */}
      <div className="flex lg:hidden items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            id="filter-search-input-mobile"
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search client, mouza, type..."
            className="w-full pl-8 pr-7 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-[34px]"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Toggle Advanced Filters Button */}
        <button
          id="btn-toggle-mobile-filters"
          type="button"
          onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
          className={`h-[34px] px-2.5 text-xs font-semibold rounded-lg border flex items-center gap-1.5 transition-all shrink-0 ${
            isMobileFiltersOpen || advancedFiltersCount > 0
              ? 'bg-[#162744] text-white border-[#162744]'
              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
          }`}
          aria-expanded={isMobileFiltersOpen}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Filters</span>
          {advancedFiltersCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-teal-400 text-[#162744] text-[10px] font-black flex items-center justify-center">
              {advancedFiltersCount}
            </span>
          )}
          {isMobileFiltersOpen ? (
            <ChevronUp className="w-3 h-3 ml-0.5" />
          ) : (
            <ChevronDown className="w-3 h-3 ml-0.5" />
          )}
        </button>

        {/* Clear Button if active */}
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="h-[34px] px-2 text-xs font-semibold rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 transition-colors flex items-center justify-center shrink-0"
            title="Clear all filters"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Main Filter Grid (Always open on lg+, expandable on mobile) */}
      <div
        className={`${
          isMobileFiltersOpen ? 'grid' : 'hidden lg:grid'
        } grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2 sm:gap-2.5 items-end mt-2 lg:mt-0`}
      >
        {/* 1. Search Input (Desktop visible) */}
        <div className="hidden lg:flex lg:col-span-3 flex-col gap-1 text-xs">
          <label htmlFor="filter-search-input" className="font-semibold text-slate-700 h-[18px] flex items-center">
            Search
          </label>
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id="filter-search-input"
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Client, Mouza, etc..."
              className="w-full pl-8 pr-7 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500 h-[34px]"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 2. Mouza Multi-Select Filter */}
        <div className="col-span-1 sm:col-span-1 lg:col-span-3 relative">
          <MultiSelectDropdown
            label="Mouza"
            options={allMouzas}
            selected={selectedMouzas}
            onChange={onMouzaChange}
            placeholder="All Mouzas"
          />
        </div>

        {/* 3. Category Multi-Select Filter */}
        <div className="col-span-1 sm:col-span-1 lg:col-span-3 relative">
          <MultiSelectDropdown
            label="Category"
            options={allCategories}
            selected={selectedCategories}
            onChange={onCategoryChange}
            placeholder="All Categories"
          />
        </div>

        {/* 4. Renewable Date Range (From & To) */}
        <div className="col-span-1 sm:col-span-1 lg:col-span-2 flex flex-col gap-1 text-xs">
          <label className="font-semibold text-slate-700 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>Renewable Date</span>
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-0.5">
                From
              </span>
              <input
                id="filter-date-from"
                type="date"
                value={dateFrom}
                onChange={(e) => onDateFromChange(e.target.value)}
                className="w-full px-1.5 py-1 bg-white border border-slate-300 rounded-md text-[11px] text-slate-700 focus:outline-hidden focus:border-blue-500 h-[30px]"
                title="Renewable Date From"
              />
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-0.5">
                To
              </span>
              <input
                id="filter-date-to"
                type="date"
                value={dateTo}
                onChange={(e) => onDateToChange(e.target.value)}
                className="w-full px-1.5 py-1 bg-white border border-slate-300 rounded-md text-[11px] text-slate-700 focus:outline-hidden focus:border-blue-500 h-[30px]"
                title="Renewable Date To"
              />
            </div>
          </div>
        </div>

        {/* 5. Clear Filters Button (Desktop visible, or inside expanded mobile view) */}
        <div className="col-span-1 sm:col-span-1 lg:col-span-1 flex items-end">
          <button
            id="btn-clear-filters"
            type="button"
            onClick={onClearFilters}
            disabled={!hasActiveFilters}
            className={`w-full h-[34px] px-2 text-xs font-semibold rounded-lg border flex items-center justify-center gap-1 transition-all ${
              hasActiveFilters
                ? 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-red-50 hover:text-red-600 hover:border-red-200 cursor-pointer'
                : 'bg-slate-50 text-slate-300 border-slate-200 cursor-not-allowed'
            }`}
            title="Reset all filters"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="text-[11px]">Clear</span>
          </button>
        </div>
      </div>
    </div>
  );
};
