import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Landmark,
  Building,
  TreePine,
  CheckCircle2,
  AlertCircle,
  TableProperties,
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
  // Starts collapsed by default; user expands as needed
  const [isTotalEstateExpanded, setIsTotalEstateExpanded] = useState(false);
  const [isCommercialExpanded, setIsCommercialExpanded] = useState(true);
  const [isNonCommercialExpanded, setIsNonCommercialExpanded] = useState(true);

  const { totalLand } = estateData;
  const { commercial, nonCommercial } = totalLand;

  const nonCommercialCategories: Array<{
    name: NonCommercialCategoryName;
    acre: string;
    plots: number;
    description: string;
    icon: React.ReactNode;
    badgeColor: string;
    borderHover: string;
  }> = [
    {
      name: 'CPA-Occupied Land',
      acre: nonCommercial.categories.cpaOccupied.acre,
      plots: nonCommercial.categories.cpaOccupied.plots,
      description: nonCommercial.categories.cpaOccupied.description,
      icon: <Building2 className="w-4 h-4 text-blue-600" />,
      badgeColor: 'bg-blue-50 text-blue-900 border-blue-200',
      borderHover: 'hover:border-blue-400',
    },
    {
      name: 'Govt. / Organizational Land',
      acre: nonCommercial.categories.govtOrganizational.acre,
      plots: nonCommercial.categories.govtOrganizational.plots,
      description: nonCommercial.categories.govtOrganizational.description,
      icon: <Shield className="w-4 h-4 text-emerald-600" />,
      badgeColor: 'bg-emerald-50 text-emerald-900 border-emerald-200',
      borderHover: 'hover:border-emerald-400',
    },
    {
      name: 'Occupied Land',
      acre: nonCommercial.categories.occupiedLand.acre,
      plots: nonCommercial.categories.occupiedLand.plots,
      description: nonCommercial.categories.occupiedLand.description,
      icon: <AlertTriangle className="w-4 h-4 text-rose-600" />,
      badgeColor: 'bg-rose-50 text-rose-900 border-rose-200',
      borderHover: 'hover:border-rose-400',
    },
    {
      name: 'Infrastructure & Waterways',
      acre: nonCommercial.categories.infrastructureWaterways.acre,
      plots: nonCommercial.categories.infrastructureWaterways.plots,
      description: nonCommercial.categories.infrastructureWaterways.description,
      icon: <Waves className="w-4 h-4 text-cyan-600" />,
      badgeColor: 'bg-cyan-50 text-cyan-900 border-cyan-200',
      borderHover: 'hover:border-cyan-400',
    },
    {
      name: 'Unusable Land',
      acre: nonCommercial.categories.unusableLand.acre,
      plots: nonCommercial.categories.unusableLand.plots,
      description: nonCommercial.categories.unusableLand.description,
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
      {/* LEVEL 1: TOTAL ESTATE - #5A8DEE ROYAL BLUE BACKGROUND & WHITE TEXT */}
      {/* ============================================================ */}
      <div
        id="section-total-estate"
        onClick={() => setIsTotalEstateExpanded(!isTotalEstateExpanded)}
        className="px-4 py-2.5 sm:py-3 bg-[#5A8DEE] text-white cursor-pointer select-none transition-colors hover:bg-[#4d7fdc] flex items-center justify-between gap-3 border-b border-[#4d7fdc] shadow-xs"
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
            aria-label={isTotalEstateExpanded ? 'Collapse Total Estate' : 'Expand Total Estate'}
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

        {/* Center: “Total Estate” and “Total Amount” in the middle of the bar */}
        <div className="flex-1 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-6 gap-y-1 text-center">
          <span className="text-sm sm:text-base font-extrabold text-white uppercase tracking-wider drop-shadow-2xs">
            Total Estate
          </span>
          <span className="hidden sm:inline text-white/60 font-bold">•</span>
          <div className="inline-flex items-center gap-1.5">
            <span className="text-xs font-bold text-white/90 uppercase tracking-tight">
              Total Amount:
            </span>
            <span
              id="total-estate-value"
              className="text-base sm:text-xl font-black text-white bg-white/20 px-2.5 py-0.5 rounded-md border border-white/30 tracking-tight shadow-2xs"
            >
              {totalLand.acre}
            </span>
          </div>
        </div>

        {/* Right: Compact Details button */}
        <div className="shrink-0 flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsTotalEstateExpanded(!isTotalEstateExpanded);
            }}
            className="px-3 py-1 bg-white hover:bg-blue-50 text-[#5A8DEE] font-bold rounded-md text-xs shadow-xs transition-colors cursor-pointer border border-white"
          >
            {isTotalEstateExpanded ? 'Hide' : 'Details'}
          </button>
        </div>
      </div>

      {/* ============================================================ */}
      {/* LEVEL 2: CHILDREN UNDER TOTAL ESTATE                         */}
      {/* ============================================================ */}
      {isTotalEstateExpanded && (
        <div className="p-3 sm:p-4 space-y-3 bg-slate-50/60 border-t border-slate-200">
          {/* ---------------------------------------------------------- */}
          {/* LEVEL 2.1: COMMERCIAL                                      */}
          {/* ---------------------------------------------------------- */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
            {/* Commercial Header Row */}
            <div
              id="row-commercial-land"
              onClick={() => setIsCommercialExpanded(!isCommercialExpanded)}
              className="p-2.5 sm:p-3 flex items-center justify-between hover:bg-slate-50 cursor-pointer select-none transition-colors border-b border-slate-100"
            >
              <div className="flex items-center gap-2.5">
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

                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  Commercial
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <span
                  id="commercial-land-value"
                  className="text-xs font-bold text-teal-900 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-md"
                >
                  {commercial.acre}
                </span>
                <span className="text-[11px] text-slate-400 font-medium hidden sm:inline">
                  {isCommercialExpanded ? 'Hide' : 'Expand'}
                </span>
              </div>
            </div>

            {/* LEVEL 3: BREAKDOWN UNDER COMMERCIAL */}
            {isCommercialExpanded && (
              <div className="p-3 sm:p-3.5 space-y-3 bg-slate-50/50">
                {/* ---------------------------------------------------- */}
                {/* CATEGORY 1: ALREADY RENTED                           */}
                {/* Clicking anywhere on the bar/box opens modal!        */}
                {/* ---------------------------------------------------- */}
                <div
                  id="card-already-rented"
                  onClick={onOpenAlreadyRented}
                  className="bg-white rounded-lg border border-teal-200 hover:border-teal-400 hover:shadow-md cursor-pointer transition-all overflow-hidden group"
                  title="Click anywhere to open Already Rented modal"
                >
                  {/* Category Header */}
                  <div className="p-3 bg-gradient-to-r from-teal-50/90 via-emerald-50/50 to-white flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-teal-100">
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-md bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-2xs">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-teal-950 uppercase tracking-wide group-hover:text-teal-700 transition-colors">
                          Already Rented
                        </h4>
                        <p className="text-[10px] sm:text-[11px] text-teal-700">
                          Active commercial allotments, leased warehouses & business premises
                        </p>
                      </div>
                    </div>

                    {/* View Details CTA Button */}
                    <button
                      id="btn-open-already-rented-modal"
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenAlreadyRented();
                      }}
                      className="px-3 py-1 bg-[#162744] hover:bg-slate-900 text-white font-semibold rounded-md text-xs shadow-xs transition-colors flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
                    >
                      <TableProperties className="w-3.5 h-3.5 text-teal-300" />
                      <span>View Asset Details & Map</span>
                    </button>
                  </div>

                  {/* Highlighted Metrics Grid: Land Amount, Number of Assets, Revenue */}
                  <div className="p-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {/* Stat 1: Land Amount */}
                    <div className="p-2.5 bg-teal-50/70 border border-teal-200/80 rounded-lg">
                      <span className="text-[10px] font-bold text-teal-800 uppercase tracking-wider block">
                        Land Amount
                      </span>
                      <div
                        id="already-rented-land-value"
                        className="text-lg sm:text-xl font-black text-teal-950 mt-0.5 tracking-tight"
                      >
                        {commercial.alreadyRented.acre}
                      </div>
                      <span className="text-[10px] text-teal-700/80 mt-0.5 block">
                        Allocated commercial acreage
                      </span>
                    </div>

                    {/* Stat 2: Number of Assets */}
                    <div className="p-2.5 bg-blue-50/70 border border-blue-200/80 rounded-lg">
                      <span className="text-[10px] font-bold text-blue-800 uppercase tracking-wider block">
                        Number of Assets
                      </span>
                      <div
                        id="already-rented-assets-value"
                        className="text-lg sm:text-xl font-black text-blue-950 mt-0.5 tracking-tight"
                      >
                        {commercial.alreadyRented.assets}
                      </div>
                      <span className="text-[10px] text-blue-700/80 mt-0.5 block">
                        Active leased & rented units
                      </span>
                    </div>

                    {/* Stat 3: Revenue */}
                    <div className="p-2.5 bg-emerald-50/80 border border-emerald-300/80 rounded-lg ring-1 ring-emerald-500/20">
                      <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">
                        Revenue
                      </span>
                      <div
                        id="already-rented-revenue-value"
                        className="text-lg sm:text-xl font-black text-emerald-950 mt-0.5 tracking-tight"
                      >
                        {commercial.alreadyRented.revenueBDT}
                      </div>
                      <span className="text-[10px] text-emerald-700/80 mt-0.5 block">
                        Monthly collected lease revenue
                      </span>
                    </div>
                  </div>
                </div>

                {/* ---------------------------------------------------- */}
                {/* CATEGORY 2: AVAILABLE / VACANT                       */}
                {/* Clicking anywhere on the bar/box opens modal!        */}
                {/* (Revenue explicitly NOT present for vacant)          */}
                {/* ---------------------------------------------------- */}
                <div
                  id="card-available-vacant"
                  onClick={onOpenAvailableVacant}
                  className="bg-white rounded-lg border border-amber-200 hover:border-amber-400 hover:shadow-md cursor-pointer transition-all overflow-hidden group"
                  title="Click anywhere to open Available / Vacant modal"
                >
                  <div className="p-3 bg-gradient-to-r from-amber-50/90 via-yellow-50/50 to-white flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-amber-100">
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-md bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-2xs">
                        <AlertCircle className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-amber-950 uppercase tracking-wide group-hover:text-amber-800 transition-colors">
                          Available / Vacant
                        </h4>
                        <p className="text-[10px] sm:text-[11px] text-amber-700">
                          Unallocated port commercial plots ready for future leasing and tenders
                        </p>
                      </div>
                    </div>

                    {/* View Details CTA Button for Vacant Land */}
                    <button
                      id="btn-open-available-vacant-modal"
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenAvailableVacant();
                      }}
                      className="px-3 py-1 bg-[#162744] hover:bg-slate-900 text-white font-semibold rounded-md text-xs shadow-xs transition-colors flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
                    >
                      <TableProperties className="w-3.5 h-3.5 text-amber-300" />
                      <span>View Asset Details & Map</span>
                    </button>
                  </div>

                  {/* Highlighted Metrics Grid: Land Amount, Number of Assets (NO revenue!) */}
                  <div className="p-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="p-2.5 bg-amber-50/70 border border-amber-200/80 rounded-lg">
                      <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wider block">
                        Land Amount
                      </span>
                      <div
                        id="available-vacant-land-value"
                        className="text-lg sm:text-xl font-black text-amber-950 mt-0.5 tracking-tight"
                      >
                        {commercial.availableVacant.acre}
                      </div>
                      <span className="text-[10px] text-amber-700/80 mt-0.5 block">
                        Unallocated commercial plots
                      </span>
                    </div>

                    <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                      <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wider block">
                        Number of Assets
                      </span>
                      <div
                        id="available-vacant-assets-value"
                        className="text-lg sm:text-xl font-black text-slate-900 mt-0.5 tracking-tight"
                      >
                        {commercial.availableVacant.assets}
                      </div>
                      <span className="text-[10px] text-slate-500 mt-0.5 block">
                        Plots available for upcoming tender
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ---------------------------------------------------------- */}
          {/* LEVEL 2.2: NON-COMMERCIAL - 5 CATEGORIES                   */}
          {/* Clicking anywhere on any category bar/box opens modal!     */}
          {/* ---------------------------------------------------------- */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
            {/* Non-Commercial Header Row */}
            <div
              id="row-non-commercial-land"
              onClick={() => setIsNonCommercialExpanded(!isNonCommercialExpanded)}
              className="p-2.5 sm:p-3 flex items-center justify-between hover:bg-slate-50 cursor-pointer select-none transition-colors border-b border-slate-100"
            >
              <div className="flex items-center gap-2.5">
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

                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  Non-Commercial
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <span
                  id="non-commercial-land-value"
                  className="text-xs font-bold text-slate-800 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md"
                >
                  {nonCommercial.acre}
                </span>
                <span className="text-[11px] text-slate-400 font-medium hidden sm:inline">
                  {isNonCommercialExpanded ? 'Hide' : 'Expand'}
                </span>
              </div>
            </div>

            {/* LEVEL 3: 5 NON-COMMERCIAL CATEGORIES */}
            {isNonCommercialExpanded && (
              <div className="p-3 sm:p-3.5 space-y-2.5 bg-slate-50/50">
                <p className="text-[11px] text-slate-500 font-medium pb-0.5">
                  Select or click any non-commercial category bar to view detailed spatial plot records and map:
                </p>

                <div className="grid grid-cols-1 gap-2">
                  {nonCommercialCategories.map((cat) => (
                    <div
                      key={cat.name}
                      id={`card-non-comm-${cat.name.toLowerCase().replace(/[\s/.]/g, '-')}`}
                      onClick={() => onOpenNonCommercial(cat.name)}
                      className={`bg-white rounded-lg border border-slate-200 ${cat.borderHover} hover:shadow-xs p-3 cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 group`}
                      title={`Click anywhere to view ${cat.name} details & map`}
                    >
                      {/* Left: Icon, Title & Description */}
                      <div className="flex items-start gap-2.5">
                        <div className="w-7 h-7 rounded-md bg-slate-100 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-slate-200 transition-colors">
                          {cat.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                              {cat.name}
                            </h4>
                            <span className="text-[10px] text-slate-400 font-medium">
                              ({cat.plots} plots)
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 line-clamp-1 max-w-xl">
                            {cat.description}
                          </p>
                        </div>
                      </div>

                      {/* Right: Acreage & View Details Action */}
                      <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-1 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                        <span
                          className={`text-xs sm:text-sm font-black px-2.5 py-1 rounded-md border ${cat.badgeColor}`}
                        >
                          {cat.acre}
                        </span>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenNonCommercial(cat.name);
                          }}
                          className="px-2.5 py-1 bg-slate-100 hover:bg-[#162744] text-slate-700 hover:text-white rounded-md text-[11px] font-bold transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <TableProperties className="w-3 h-3" />
                          <span>View Details</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
