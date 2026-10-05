import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Landmark,
  Store,
  KeyRound,
  Maximize2,
  Anchor,
  ShieldAlert,
  Waves,
  Mountain,
  ArrowRight,
} from 'lucide-react';
import { estateData } from '../data/estateData';
import { NonCommercialCategoryName } from '../types';

interface LandHierarchyProps {
  onOpenAlreadyRented: () => void;
  onOpenAvailableVacant: () => void;
  onOpenNonCommercial: (category: NonCommercialCategoryName) => void;
}

export const LandHierarchy: React.FC<LandHierarchyProps> = ({
  onOpenAlreadyRented,
  onOpenAvailableVacant,
  onOpenNonCommercial,
}) => {
  // Level 1 starts collapsed; when expanded, inner categories also start collapsed
  const [isTotalEstateExpanded, setIsTotalEstateExpanded] = useState(false);
  const [isCommercialExpanded, setIsCommercialExpanded] = useState(false);
  const [isNonCommercialExpanded, setIsNonCommercialExpanded] = useState(false);

  const { totalLand } = estateData;
  const { commercial, nonCommercial } = totalLand;

  // 5 Non-commercial categories: gentle light shed backgrounds, comfortable on the eyes, subtle borders
  const nonCommercialCategories: Array<{
    name: NonCommercialCategoryName;
    acre: string;
    icon: React.ReactNode;
    bgClass: string;
    borderClass: string;
    badgeClass: string;
    textClass: string;
    btnClass: string;
  }> = [
    {
      name: 'CPA-Occupied Land',
      acre: '820 Acres',
      icon: (
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-2xs shrink-0">
          <Anchor className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </div>
      ),
      bgClass: 'bg-[#EFF6FF] hover:bg-[#E5EFFF]',
      borderClass: 'border border-blue-200/90',
      badgeClass: 'bg-white text-blue-900 border border-blue-300 font-extrabold',
      textClass: 'text-slate-800 group-hover:text-blue-950',
      btnClass: 'bg-white hover:bg-blue-600 text-blue-700 hover:text-white border border-blue-300',
    },
    {
      name: 'Govt. / Organizational Land',
      acre: '640 Acres',
      icon: (
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-2xs shrink-0">
          <Landmark className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </div>
      ),
      bgClass: 'bg-[#F0FDF4] hover:bg-[#E7F9EC]',
      borderClass: 'border border-emerald-200/90',
      badgeClass: 'bg-white text-emerald-900 border border-emerald-300 font-extrabold',
      textClass: 'text-slate-800 group-hover:text-emerald-950',
      btnClass: 'bg-white hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-300',
    },
    {
      name: 'Occupied Land',
      acre: '310 Acres',
      icon: (
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-rose-600 text-white flex items-center justify-center shadow-2xs shrink-0">
          <ShieldAlert className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </div>
      ),
      bgClass: 'bg-[#FFF1F2] hover:bg-[#FFE4E6]',
      borderClass: 'border border-rose-200/90',
      badgeClass: 'bg-white text-rose-900 border border-rose-300 font-extrabold',
      textClass: 'text-slate-800 group-hover:text-rose-950',
      btnClass: 'bg-white hover:bg-rose-600 text-rose-700 hover:text-white border border-rose-300',
    },
    {
      name: 'Infrastructure & Waterways',
      acre: '560 Acres',
      icon: (
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-cyan-600 text-white flex items-center justify-center shadow-2xs shrink-0">
          <Waves className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </div>
      ),
      bgClass: 'bg-[#ECFEFF] hover:bg-[#E0F9FB]',
      borderClass: 'border border-cyan-200/90',
      badgeClass: 'bg-white text-cyan-900 border border-cyan-300 font-extrabold',
      textClass: 'text-slate-800 group-hover:text-cyan-950',
      btnClass: 'bg-white hover:bg-cyan-600 text-cyan-700 hover:text-white border border-cyan-300',
    },
    {
      name: 'Unusable Land',
      acre: '420 Acres',
      icon: (
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-slate-600 text-white flex items-center justify-center shadow-2xs shrink-0">
          <Mountain className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </div>
      ),
      bgClass: 'bg-[#F8FAFC] hover:bg-[#F1F5F9]',
      borderClass: 'border border-slate-300/80',
      badgeClass: 'bg-white text-slate-800 border border-slate-300 font-extrabold',
      textClass: 'text-slate-800 group-hover:text-slate-950',
      btnClass: 'bg-white hover:bg-slate-700 text-slate-700 hover:text-white border border-slate-300',
    },
  ];

  return (
    <section
      id="executive-estate-hierarchy"
      aria-label="Estate Land Hierarchy"
      className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden"
    >
      {/* ============================================================ */}
      {/* LEVEL 1: TOTAL LAND BAR - BLUE-600, BALANCED COMPACT PADDING */}
      {/* Centered text: “Total Land : 3,056 acre”                     */}
      {/* ============================================================ */}
      <div
        id="section-total-estate"
        onClick={() => setIsTotalEstateExpanded(!isTotalEstateExpanded)}
        className="px-4 sm:px-6 py-3 sm:py-3.5 bg-blue-600 text-white cursor-pointer select-none transition-colors hover:bg-blue-700 flex items-center justify-between gap-3 border-b border-blue-700 shadow-sm"
      >
        {/* Left: Expand/collapse toggle + Landmark icon */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsTotalEstateExpanded(!isTotalEstateExpanded);
            }}
            className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-lg bg-white/20 hover:bg-white/30 border border-white/40 flex items-center justify-center text-white transition-all shrink-0 cursor-pointer shadow-2xs"
            aria-label={isTotalEstateExpanded ? 'Collapse Total Land' : 'Expand Total Land'}
          >
            {isTotalEstateExpanded ? (
              <ChevronDown className="w-4.5 h-4.5 text-white" />
            ) : (
              <ChevronRight className="w-4.5 h-4.5 text-white" />
            )}
          </button>
          <div className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-lg bg-white/20 border border-white/40 flex items-center justify-center text-white shrink-0 shadow-2xs">
            <Landmark className="w-4.5 h-4.5 text-white" />
          </div>
        </div>

        {/* Centered Total Land Title */}
        <div className="flex-1 flex items-center justify-center text-center px-2">
          <span
            id="total-estate-value"
            className="text-base sm:text-xl md:text-2xl font-black text-white tracking-wide uppercase drop-shadow-xs"
          >
            Total Land : 3,056 acre
          </span>
        </div>

        {/* Right: Details / Hide button with fixed width to prevent text shift */}
        <div className="shrink-0 flex items-center justify-end">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsTotalEstateExpanded(!isTotalEstateExpanded);
            }}
            className="w-20 sm:w-24 py-1.5 bg-white hover:bg-blue-50 text-blue-700 font-extrabold rounded-lg text-xs sm:text-sm shadow-2xs transition-colors cursor-pointer border border-white text-center select-none"
          >
            {isTotalEstateExpanded ? 'Hide' : 'Details'}
          </button>
        </div>
      </div>

      {/* ============================================================ */}
      {/* LEVEL 2: CHILDREN UNDER TOTAL ESTATE                         */}
      {/* Soft light shed backgrounds, comfortable on the eyes         */}
      {/* ============================================================ */}
      {isTotalEstateExpanded && (
        <div className="p-3 sm:p-4 space-y-3 bg-slate-50/60 border-t border-slate-200">
          {/* ---------------------------------------------------------- */}
          {/* LEVEL 2.1: COMMERCIAL CONTAINER BOX (Light Mint/Teal Tint)  */}
          {/* ---------------------------------------------------------- */}
          <div className="bg-[#F4FBF9] rounded-xl border border-teal-200/80 shadow-2xs overflow-hidden">
            {/* Commercial Header Row - Store icon */}
            <div
              id="row-commercial-land"
              onClick={() => setIsCommercialExpanded(!isCommercialExpanded)}
              className="p-2.5 sm:p-3 px-3.5 sm:px-4 flex items-center justify-between bg-[#E6F7F3] hover:bg-[#DCF3EE] cursor-pointer select-none transition-colors border-b border-teal-200/70"
            >
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsCommercialExpanded(!isCommercialExpanded);
                  }}
                  className="w-7 h-7 rounded-md bg-white hover:bg-slate-100 border border-teal-300 flex items-center justify-center text-teal-900 transition-colors shrink-0 cursor-pointer shadow-2xs"
                  aria-label={isCommercialExpanded ? 'Collapse Commercial' : 'Expand Commercial'}
                >
                  {isCommercialExpanded ? (
                    <ChevronDown className="w-4 h-4 text-teal-900" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-teal-900" />
                  )}
                </button>
                <div className="w-7 h-7 rounded-md bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Store className="w-4 h-4" />
                </div>
              </div>

              {/* Commercial Title + Badge (Indented from left, not completely at the left) */}
              <div className="flex-1 flex items-center justify-start gap-2.5 text-left ml-[4%] sm:ml-[8%]">
                <span className="text-sm sm:text-base font-extrabold text-teal-950 whitespace-nowrap">
                  Commercial :
                </span>
                <span
                  id="commercial-land-value"
                  className="text-xs sm:text-sm font-black text-teal-950 bg-white border border-teal-300 px-3 py-0.5 sm:py-1 rounded-lg shadow-2xs whitespace-nowrap"
                >
                  285 Acres
                </span>
              </div>

              <div className="shrink-0 text-xs text-teal-800 font-bold w-14 text-right select-none">
                {isCommercialExpanded ? 'Hide' : 'Expand'}
              </div>
            </div>

            {/* LEVEL 3: BREAKDOWN UNDER COMMERCIAL */}
            {isCommercialExpanded && (
              <div className="p-2.5 sm:p-3 space-y-2.5 bg-[#F4FBF9]/60">
                {/* ---------------------------------------------------- */}
                {/* CATEGORY 1: ALREADY RENTED (Light Emerald Tint)      */}
                {/* ---------------------------------------------------- */}
                <div
                  id="card-already-rented"
                  onClick={onOpenAlreadyRented}
                  className="bg-[#ECFDF5] hover:bg-[#E4FAF0] rounded-xl border border-emerald-200/90 shadow-2xs hover:shadow-xs cursor-pointer transition-all duration-150 py-2.5 sm:py-3 px-3.5 sm:px-4 flex items-center justify-between gap-3 group"
                  title="Click anywhere to open Already Rented modal"
                >
                  {/* Left: Icon */}
                  <div className="flex items-center gap-2.5 shrink-0">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-2xs shrink-0">
                      <KeyRound className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                  </div>

                  {/* Sub-category Middle Content: Left aligned with 15% left margin (50% reduction from 30%) */}
                  <div className="flex-1 flex items-center justify-start gap-2.5 text-left ml-[6%] sm:ml-[12%] md:ml-[15%] min-w-0">
                    <span className="text-sm sm:text-base font-bold text-slate-800 group-hover:text-emerald-950 transition-colors whitespace-nowrap">
                      Already Rented :
                    </span>
                    <span
                      id="already-rented-land-value"
                      className="text-xs sm:text-sm font-extrabold text-emerald-950 bg-white border border-emerald-300 px-3 py-0.5 sm:py-1 rounded-lg shadow-2xs whitespace-nowrap"
                    >
                      190 Acres
                    </span>
                  </div>

                  {/* Right: Show details Button */}
                  <div className="shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenAlreadyRented();
                      }}
                      className="px-3 py-1 sm:py-1.5 bg-white hover:bg-emerald-600 text-emerald-700 hover:text-white font-bold text-xs rounded-lg border border-emerald-300 shadow-2xs transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <span>Show details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* ---------------------------------------------------- */}
                {/* CATEGORY 2: AVAILABLE / VACANT (Light Amber Tint)    */}
                {/* ---------------------------------------------------- */}
                <div
                  id="card-available-vacant"
                  onClick={onOpenAvailableVacant}
                  className="bg-[#FFFBEB] hover:bg-[#FEF5D8] rounded-xl border border-amber-200/90 shadow-2xs hover:shadow-xs cursor-pointer transition-all duration-150 py-2.5 sm:py-3 px-3.5 sm:px-4 flex items-center justify-between gap-3 group"
                  title="Click anywhere to open Available / Vacant modal"
                >
                  {/* Left: Icon */}
                  <div className="flex items-center gap-2.5 shrink-0">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-amber-600 text-white flex items-center justify-center shadow-2xs shrink-0">
                      <Maximize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                  </div>

                  {/* Sub-category Middle Content: Left aligned with 15% left margin (50% reduction from 30%) */}
                  <div className="flex-1 flex items-center justify-start gap-2.5 text-left ml-[6%] sm:ml-[12%] md:ml-[15%] min-w-0">
                    <span className="text-sm sm:text-base font-bold text-slate-800 group-hover:text-amber-950 transition-colors whitespace-nowrap">
                      Available / Vacant :
                    </span>
                    <span
                      id="available-vacant-land-value"
                      className="text-xs sm:text-sm font-extrabold text-amber-950 bg-white border border-amber-300 px-3 py-0.5 sm:py-1 rounded-lg shadow-2xs whitespace-nowrap"
                    >
                      80 Acres
                    </span>
                  </div>

                  {/* Right: Show details Button */}
                  <div className="shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenAvailableVacant();
                      }}
                      className="px-3 py-1 sm:py-1.5 bg-white hover:bg-amber-600 text-amber-700 hover:text-white font-bold text-xs rounded-lg border border-amber-300 shadow-2xs transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <span>Show details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ---------------------------------------------------------- */}
          {/* LEVEL 2.2: NON-COMMERCIAL CONTAINER BOX (Light Slate Tint) */}
          {/* ---------------------------------------------------------- */}
          <div className="bg-[#F8FAFC] rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
            {/* Non-Commercial Header Row - Landmark icon */}
            <div
              id="row-non-commercial-land"
              onClick={() => setIsNonCommercialExpanded(!isNonCommercialExpanded)}
              className="p-2.5 sm:p-3 px-3.5 sm:px-4 flex items-center justify-between bg-[#F1F5F9] hover:bg-[#E9EFF5] cursor-pointer select-none transition-colors border-b border-slate-200"
            >
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsNonCommercialExpanded(!isNonCommercialExpanded);
                  }}
                  className="w-7 h-7 rounded-md bg-white hover:bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-800 transition-colors shrink-0 cursor-pointer shadow-2xs"
                  aria-label={isNonCommercialExpanded ? 'Collapse Non-Commercial' : 'Expand Non-Commercial'}
                >
                  {isNonCommercialExpanded ? (
                    <ChevronDown className="w-4 h-4 text-slate-800" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-slate-800" />
                  )}
                </button>
                <div className="w-7 h-7 rounded-md bg-slate-700 text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Landmark className="w-4 h-4" />
                </div>
              </div>

              {/* Non-Commercial Title + Badge (Indented from left, not completely at the left) */}
              <div className="flex-1 flex items-center justify-start gap-2.5 text-left ml-[4%] sm:ml-[8%]">
                <span className="text-sm sm:text-base font-extrabold text-slate-950 whitespace-nowrap">
                  Non-Commercial :
                </span>
                <span
                  id="non-commercial-land-value"
                  className="text-xs sm:text-sm font-black text-slate-950 bg-white border border-slate-300 px-3 py-0.5 sm:py-1 rounded-lg shadow-2xs whitespace-nowrap"
                >
                  2,750 Acres
                </span>
              </div>

              <div className="shrink-0 text-xs text-slate-700 font-bold w-14 text-right select-none">
                {isNonCommercialExpanded ? 'Hide' : 'Expand'}
              </div>
            </div>

            {/* LEVEL 3: 5 NON-COMMERCIAL SUB-CATEGORIES (Light Pastels) */}
            {isNonCommercialExpanded && (
              <div className="p-2.5 sm:p-3 space-y-2.5 bg-[#F8FAFC]/60">
                {nonCommercialCategories.map((cat) => (
                  <div
                    key={cat.name}
                    id={`card-non-comm-${cat.name.toLowerCase().replace(/[\s/.]/g, '-')}`}
                    onClick={() => onOpenNonCommercial(cat.name)}
                    className={`${cat.bgClass} rounded-xl ${cat.borderClass} py-2.5 sm:py-3 px-3.5 sm:px-4 cursor-pointer transition-all duration-150 flex items-center justify-between gap-3 group shadow-2xs hover:shadow-xs`}
                    title={`Click anywhere to view ${cat.name} details & map`}
                  >
                    {/* Left: Icon */}
                    <div className="shrink-0">{cat.icon}</div>

                    {/* Sub-category Middle Content: Left aligned with 15% left margin (50% reduction from 30%) */}
                    <div className="flex-1 flex items-center justify-start gap-2.5 text-left ml-[6%] sm:ml-[12%] md:ml-[15%] min-w-0">
                      <span className={`text-sm sm:text-base font-bold ${cat.textClass} transition-colors whitespace-nowrap`}>
                        {cat.name} :
                      </span>
                      <span
                        className={`text-xs sm:text-sm font-extrabold px-3 py-0.5 sm:py-1 rounded-lg shadow-2xs ${cat.badgeClass} whitespace-nowrap`}
                      >
                        {cat.acre}
                      </span>
                    </div>

                    {/* Right: Show details Button */}
                    <div className="shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenNonCommercial(cat.name);
                        }}
                        className={`px-3 py-1 sm:py-1.5 font-bold text-xs rounded-lg shadow-2xs transition-all cursor-pointer flex items-center gap-1.5 ${cat.btnClass}`}
                      >
                        <span>Show details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
