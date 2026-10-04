import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Landmark,
  Building,
  TreePine,
  CheckCircle2,
  AlertCircle,
  Building2,
  Shield,
  AlertTriangle,
  Waves,
  Mountain,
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

  const nonCommercialCategories: Array<{
    name: NonCommercialCategoryName;
    acre: string;
    icon: React.ReactNode;
    badgeColor: string;
    borderHover: string;
  }> = [
    {
      name: 'CPA-Occupied Land',
      acre: '820 Acres',
      icon: <Building2 className="w-4 h-4 text-blue-600" />,
      badgeColor: 'bg-blue-50 text-blue-900 border-blue-200',
      borderHover: 'hover:border-blue-400',
    },
    {
      name: 'Govt. / Organizational Land',
      acre: '640 Acres',
      icon: <Shield className="w-4 h-4 text-emerald-600" />,
      badgeColor: 'bg-emerald-50 text-emerald-900 border-emerald-200',
      borderHover: 'hover:border-emerald-400',
    },
    {
      name: 'Occupied Land',
      acre: '310 Acres',
      icon: <AlertTriangle className="w-4 h-4 text-rose-600" />,
      badgeColor: 'bg-rose-50 text-rose-900 border-rose-200',
      borderHover: 'hover:border-rose-400',
    },
    {
      name: 'Infrastructure & Waterways',
      acre: '560 Acres',
      icon: <Waves className="w-4 h-4 text-cyan-600" />,
      badgeColor: 'bg-cyan-50 text-cyan-900 border-cyan-200',
      borderHover: 'hover:border-cyan-400',
    },
    {
      name: 'Unusable Land',
      acre: '420 Acres',
      icon: <Mountain className="w-4 h-4 text-slate-600" />,
      badgeColor: 'bg-slate-100 text-slate-900 border-slate-300',
      borderHover: 'hover:border-slate-400',
    },
  ];

  return (
    <section
      id="executive-estate-hierarchy"
      aria-label="Estate Land Hierarchy"
      className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden"
    >
      {/* ============================================================ */}
      {/* LEVEL 1: TOTAL LAND BAR - BLUE-600 WITH ONLY CENTERED TEXT   */}
      {/* ============================================================ */}
      <div
        id="section-total-estate"
        onClick={() => setIsTotalEstateExpanded(!isTotalEstateExpanded)}
        className="px-4 py-2.5 sm:py-3 bg-blue-600 text-white cursor-pointer select-none transition-colors hover:bg-blue-700 flex items-center justify-between gap-3 border-b border-blue-700 shadow-xs"
      >
        {/* Left: Expand/collapse toggle + Landmark icon */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsTotalEstateExpanded(!isTotalEstateExpanded);
            }}
            className="w-7 h-7 rounded-md bg-white/20 hover:bg-white/30 border border-white/30 flex items-center justify-center text-white transition-all shrink-0 cursor-pointer shadow-2xs"
            aria-label={isTotalEstateExpanded ? 'Collapse Total Land' : 'Expand Total Land'}
          >
            {isTotalEstateExpanded ? (
              <ChevronDown className="w-4 h-4 text-white" />
            ) : (
              <ChevronRight className="w-4 h-4 text-white" />
            )}
          </button>
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-md bg-white/20 border border-white/30 flex items-center justify-center text-white shrink-0 shadow-2xs">
            <Landmark className="w-4 h-4" />
          </div>
        </div>

        {/* Center: ONLY THIS TEXT: “Total Land : 3,056 acre” */}
        <div className="flex-1 text-center">
          <span
            id="total-estate-value"
            className="text-sm sm:text-base md:text-lg font-bold text-white tracking-wide drop-shadow-2xs"
          >
            Total Land : 3,056 acre
          </span>
        </div>

        {/* Right: Details / Hide button */}
        <div className="shrink-0 flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsTotalEstateExpanded(!isTotalEstateExpanded);
            }}
            className="px-3 py-1 bg-white hover:bg-blue-50 text-blue-600 font-bold rounded-md text-xs shadow-xs transition-colors cursor-pointer border border-white"
          >
            {isTotalEstateExpanded ? 'Hide' : 'Details'}
          </button>
        </div>
      </div>

      {/* ============================================================ */}
      {/* LEVEL 2: CHILDREN UNDER TOTAL ESTATE                         */}
      {/* Inner categories start collapsed when Level 1 expands        */}
      {/* ============================================================ */}
      {isTotalEstateExpanded && (
        <div className="p-3 sm:p-4 space-y-3 bg-slate-50/60 border-t border-slate-200">
          {/* ---------------------------------------------------------- */}
          {/* LEVEL 2.1: COMMERCIAL (Starts Collapsed)                   */}
          {/* ---------------------------------------------------------- */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
            {/* Commercial Header Row - Centered content */}
            <div
              id="row-commercial-land"
              onClick={() => setIsCommercialExpanded(!isCommercialExpanded)}
              className="p-2.5 sm:p-3 flex items-center justify-between hover:bg-slate-50 cursor-pointer select-none transition-colors border-b border-slate-100"
            >
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsCommercialExpanded(!isCommercialExpanded);
                  }}
                  className="w-6 h-6 rounded-md bg-slate-100 hover:bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-700 transition-colors shrink-0 cursor-pointer"
                  aria-label={isCommercialExpanded ? 'Collapse Commercial' : 'Expand Commercial'}
                >
                  {isCommercialExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-700" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-700" />
                  )}
                </button>
                <div className="w-6 h-6 rounded-md bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shrink-0">
                  <Building className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Centered Commercial Title + Badge */}
              <div className="flex-1 flex items-center justify-center gap-2 text-center">
                <span className="text-sm font-bold text-slate-900">
                  Commercial :
                </span>
                <span
                  id="commercial-land-value"
                  className="text-xs font-bold text-teal-900 bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded-md"
                >
                  285 Acres
                </span>
              </div>

              <div className="shrink-0 text-[11px] text-slate-400 font-medium">
                {isCommercialExpanded ? 'Hide' : 'Expand'}
              </div>
            </div>

            {/* LEVEL 3: BREAKDOWN UNDER COMMERCIAL */}
            {isCommercialExpanded && (
              <div className="p-3 sm:p-3.5 space-y-2.5 bg-slate-50/50">
                {/* ---------------------------------------------------- */}
                {/* CATEGORY 1: ALREADY RENTED                           */}
                {/* Centered title & badge, subtitles/inside cards removed */}
                {/* ---------------------------------------------------- */}
                <div
                  id="card-already-rented"
                  onClick={onOpenAlreadyRented}
                  className="bg-white rounded-lg border border-teal-200 hover:border-teal-400 hover:shadow-md cursor-pointer transition-all p-3 text-center flex items-center justify-center gap-2 group"
                  title="Click anywhere to open Already Rented modal"
                >
                  <div className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <CheckCircle2 className="w-3 h-3" />
                  </div>
                  <span className="text-sm font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                    Already Rented :
                  </span>
                  <span
                    id="already-rented-land-value"
                    className="text-xs font-bold text-teal-900 bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded-md"
                  >
                    190 Acres
                  </span>
                </div>

                {/* ---------------------------------------------------- */}
                {/* CATEGORY 2: AVAILABLE / VACANT                       */}
                {/* Centered title & badge, subtitles/inside cards removed */}
                {/* ---------------------------------------------------- */}
                <div
                  id="card-available-vacant"
                  onClick={onOpenAvailableVacant}
                  className="bg-white rounded-lg border border-amber-200 hover:border-amber-400 hover:shadow-md cursor-pointer transition-all p-3 text-center flex items-center justify-center gap-2 group"
                  title="Click anywhere to open Available / Vacant modal"
                >
                  <div className="w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <AlertCircle className="w-3 h-3" />
                  </div>
                  <span className="text-sm font-bold text-slate-900 group-hover:text-amber-800 transition-colors">
                    Available / Vacant :
                  </span>
                  <span
                    id="available-vacant-land-value"
                    className="text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-md"
                  >
                    80 Acres
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* ---------------------------------------------------------- */}
          {/* LEVEL 2.2: NON-COMMERCIAL (Starts Collapsed)               */}
          {/* ---------------------------------------------------------- */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
            {/* Non-Commercial Header Row - Centered content */}
            <div
              id="row-non-commercial-land"
              onClick={() => setIsNonCommercialExpanded(!isNonCommercialExpanded)}
              className="p-2.5 sm:p-3 flex items-center justify-between hover:bg-slate-50 cursor-pointer select-none transition-colors border-b border-slate-100"
            >
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsNonCommercialExpanded(!isNonCommercialExpanded);
                  }}
                  className="w-6 h-6 rounded-md bg-slate-100 hover:bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-700 transition-colors shrink-0 cursor-pointer"
                  aria-label={isNonCommercialExpanded ? 'Collapse Non-Commercial' : 'Expand Non-Commercial'}
                >
                  {isNonCommercialExpanded ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-700" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5 text-slate-700" />
                  )}
                </button>
                <div className="w-6 h-6 rounded-md bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                  <TreePine className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Centered Non-Commercial Title + Badge */}
              <div className="flex-1 flex items-center justify-center gap-2 text-center">
                <span className="text-sm font-bold text-slate-900">
                  Non-Commercial :
                </span>
                <span
                  id="non-commercial-land-value"
                  className="text-xs font-bold text-slate-800 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-md"
                >
                  2,750 Acres
                </span>
              </div>

              <div className="shrink-0 text-[11px] text-slate-400 font-medium">
                {isNonCommercialExpanded ? 'Hide' : 'Expand'}
              </div>
            </div>

            {/* LEVEL 3: 5 NON-COMMERCIAL SUB-CATEGORIES (Centered titles, subtitles removed) */}
            {isNonCommercialExpanded && (
              <div className="p-3 sm:p-3.5 space-y-2 bg-slate-50/50">
                {nonCommercialCategories.map((cat) => (
                  <div
                    key={cat.name}
                    id={`card-non-comm-${cat.name.toLowerCase().replace(/[\s/.]/g, '-')}`}
                    onClick={() => onOpenNonCommercial(cat.name)}
                    className={`bg-white rounded-lg border border-slate-200 ${cat.borderHover} hover:shadow-xs p-3 cursor-pointer transition-all flex items-center justify-center gap-2.5 group text-center`}
                    title={`Click anywhere to view ${cat.name} details & map`}
                  >
                    <div className="shrink-0">{cat.icon}</div>
                    <span className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {cat.name} :
                    </span>
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-md border ${cat.badgeColor}`}
                    >
                      {cat.acre}
                    </span>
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
