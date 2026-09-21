import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Landmark,
  Building,
  TreePine,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { estateData } from '../data/estateData';

interface LandHierarchyProps {
  onOpenAlreadyRented: () => void;
}

export const LandHierarchy: React.FC<LandHierarchyProps> = ({
  onOpenAlreadyRented,
}) => {
  // STRICT RULE: ALL SECTIONS START COLLAPSED BY DEFAULT
  const [isTotalLandExpanded, setIsTotalLandExpanded] = useState(false);
  const [isCommercialExpanded, setIsCommercialExpanded] = useState(false);
  const [isNonCommercialExpanded, setIsNonCommercialExpanded] = useState(false);
  const [isAlreadyRentedExpanded, setIsAlreadyRentedExpanded] = useState(false);
  const [isAvailableVacantExpanded, setIsAvailableVacantExpanded] = useState(false);

  const { totalLand } = estateData;
  const { commercial, nonCommercial } = totalLand;

  return (
    <section
      id="executive-land-hierarchy"
      aria-label="Estate Land Hierarchy"
      className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden"
    >
      {/* ============================================================ */}
      {/* LEVEL 1: TOTAL LAND - HIGHLIGHTED & EXECUTIVE PRESENTATION */}
      {/* ============================================================ */}
      <div
        id="section-total-land"
        onClick={() => setIsTotalLandExpanded(!isTotalLandExpanded)}
        className="px-5 py-4 bg-[#162744] text-white cursor-pointer select-none transition-colors hover:bg-[#1a2f52] flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#22395d]"
      >
        <div className="flex items-center gap-3.5">
          {/* Chevron expand/collapse toggle */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsTotalLandExpanded(!isTotalLandExpanded);
            }}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all shrink-0"
            aria-label={isTotalLandExpanded ? 'Collapse Total Land' : 'Expand Total Land'}
          >
            {isTotalLandExpanded ? (
              <ChevronDown className="w-4 h-4 text-white" />
            ) : (
              <ChevronRight className="w-4 h-4 text-white" />
            )}
          </button>

          <div className="w-9 h-9 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-300 shrink-0">
            <Landmark className="w-5 h-5" />
          </div>

          <div>
            <div className="text-[10px] text-blue-300 font-bold uppercase tracking-wider">
              Estate Master Total
            </div>
            <h2
              id="heading-total-land"
              className="text-lg sm:text-xl font-bold tracking-tight text-white"
            >
              Total Land
            </h2>
          </div>
        </div>

        {/* Highlighted Acreage display for Top Management */}
        <div className="flex items-center gap-3 pl-11 sm:pl-0 self-end sm:self-auto">
          <div className="text-right">
            <span className="text-[11px] text-slate-300 font-medium block">
              Total Jurisdiction
            </span>
            <span
              id="total-land-value"
              className="text-xl sm:text-2xl font-black text-amber-300 tracking-tight"
            >
              {totalLand.acre}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsTotalLandExpanded(!isTotalLandExpanded);
            }}
            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-slate-100 flex items-center gap-1 transition-colors"
          >
            <span>{isTotalLandExpanded ? 'Hide' : 'Details'}</span>
            {isTotalLandExpanded ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* ============================================================ */}
      {/* LEVEL 2: CHILDREN UNDER TOTAL LAND */}
      {/* ============================================================ */}
      {isTotalLandExpanded && (
        <div className="p-4 sm:p-5 space-y-3 bg-slate-50/60 border-t border-slate-200">
          {/* ---------------------------------------------------------- */}
          {/* LEVEL 2.1: COMMERCIAL (Starts Collapsed) */}
          {/* ---------------------------------------------------------- */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
            {/* Commercial Header Row */}
            <div
              id="row-commercial-land"
              onClick={() => setIsCommercialExpanded(!isCommercialExpanded)}
              className="p-3 sm:p-3.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer select-none transition-colors"
            >
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsCommercialExpanded(!isCommercialExpanded);
                  }}
                  className="w-7 h-7 rounded-md bg-slate-100 hover:bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-700 transition-colors shrink-0"
                  aria-label={isCommercialExpanded ? 'Collapse Commercial' : 'Expand Commercial'}
                >
                  {isCommercialExpanded ? (
                    <ChevronDown className="w-4 h-4 text-slate-700" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-slate-700" />
                  )}
                </button>

                <div className="w-7 h-7 rounded-md bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shrink-0">
                  <Building className="w-4 h-4" />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Commercial
                  </h3>
                  <span className="text-[11px] text-slate-500">
                    Revenue generating leases & vacant plots
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <span
                  id="commercial-land-value"
                  className="text-xs sm:text-sm font-bold text-teal-900 bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-md"
                >
                  {commercial.acre}
                </span>
                <span className="text-xs text-slate-400 font-medium hidden sm:inline">
                  {isCommercialExpanded ? 'Hide' : 'Expand'}
                </span>
              </div>
            </div>

            {/* LEVEL 3: CHILDREN UNDER COMMERCIAL */}
            {isCommercialExpanded && (
              <div className="p-3 sm:p-4 space-y-3 bg-slate-50/70 border-t border-slate-200 pl-4 sm:pl-11">
                {/* Level 3.1: ALREADY RENTED (Interactive Card) */}
                <div
                  id="card-already-rented"
                  className="bg-white rounded-lg border border-teal-300 shadow-2xs overflow-hidden"
                >
                  <div
                    onClick={() => setIsAlreadyRentedExpanded(!isAlreadyRentedExpanded)}
                    className="p-3 bg-teal-50/60 hover:bg-teal-100/50 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsAlreadyRentedExpanded(!isAlreadyRentedExpanded);
                        }}
                        className="w-6 h-6 rounded-md bg-white border border-teal-300 flex items-center justify-center text-teal-800 shrink-0"
                        aria-label={isAlreadyRentedExpanded ? 'Collapse Already Rented' : 'Expand Already Rented'}
                      >
                        {isAlreadyRentedExpanded ? (
                          <ChevronDown className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <div className="w-6 h-6 rounded-md bg-teal-600 text-white flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>

                      <div className="flex items-center gap-2">
                        <h4 className="text-xs sm:text-sm font-bold text-teal-950 uppercase">
                          Already Rented
                        </h4>
                        <span className="text-[11px] text-teal-800 hidden sm:inline">
                          ({commercial.alreadyRented.acre} • {commercial.alreadyRented.assets} assets • {commercial.alreadyRented.revenueBDT})
                        </span>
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
                      className="px-3 py-1 bg-teal-700 hover:bg-teal-800 text-white font-semibold rounded-md text-xs shadow-2xs transition-colors flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
                      title="Open Rented Land & Asset Details Dialog"
                    >
                      <span>View Asset Details & Map</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Summary Bar */}
                  <div className="px-4 py-2 bg-white border-t border-teal-100 flex flex-wrap items-center justify-between text-xs text-slate-700">
                    <div className="flex items-center gap-4">
                      <span><strong>Land:</strong> {commercial.alreadyRented.acre}</span>
                      <span>•</span>
                      <span><strong>Assets:</strong> {commercial.alreadyRented.assets} assets</span>
                      <span>•</span>
                      <span><strong>Revenue:</strong> {commercial.alreadyRented.revenueBDT}</span>
                    </div>

                    <button
                      type="button"
                      onClick={onOpenAlreadyRented}
                      className="text-[11px] text-teal-700 hover:underline font-bold"
                    >
                      Open Modal &rarr;
                    </button>
                  </div>

                  {isAlreadyRentedExpanded && (
                    <div className="p-3 bg-slate-50 border-t border-slate-100 text-xs text-slate-600">
                      Active port commercial allotments, sheds, storage warehouses, and leased premises.
                    </div>
                  )}
                </div>

                {/* Level 3.2: AVAILABLE / VACANT */}
                <div
                  id="card-available-vacant"
                  className="bg-white rounded-lg border border-amber-300 shadow-2xs overflow-hidden"
                >
                  <div
                    onClick={() => setIsAvailableVacantExpanded(!isAvailableVacantExpanded)}
                    className="p-3 bg-amber-50/60 hover:bg-amber-100/50 cursor-pointer flex items-center justify-between transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsAvailableVacantExpanded(!isAvailableVacantExpanded);
                        }}
                        className="w-6 h-6 rounded-md bg-white border border-amber-300 flex items-center justify-center text-amber-800 shrink-0"
                        aria-label={isAvailableVacantExpanded ? 'Collapse Available/Vacant' : 'Expand Available/Vacant'}
                      >
                        {isAvailableVacantExpanded ? (
                          <ChevronDown className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <div className="w-6 h-6 rounded-md bg-amber-500 text-white flex items-center justify-center shrink-0">
                        <AlertCircle className="w-3.5 h-3.5" />
                      </div>

                      <h4 className="text-xs sm:text-sm font-bold text-amber-950 uppercase">
                        Available / Vacant
                      </h4>
                    </div>

                    <div className="flex items-center gap-3 text-xs font-semibold text-amber-900">
                      <span><strong>Land:</strong> {commercial.availableVacant.acre}</span>
                      <span>•</span>
                      <span><strong>Assets:</strong> {commercial.availableVacant.assets} assets</span>
                    </div>
                  </div>

                  {isAvailableVacantExpanded && (
                    <div className="p-3 bg-white border-t border-amber-100 text-xs text-slate-600 pl-11">
                      Vacant commercial plots ready for future port tender allocations.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* ---------------------------------------------------------- */}
          {/* LEVEL 2.2: NON-COMMERCIAL (Starts Collapsed) */}
          {/* ---------------------------------------------------------- */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
            <div
              id="row-non-commercial-land"
              onClick={() => setIsNonCommercialExpanded(!isNonCommercialExpanded)}
              className="p-3 sm:p-3.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer select-none transition-colors"
            >
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsNonCommercialExpanded(!isNonCommercialExpanded);
                  }}
                  className="w-7 h-7 rounded-md bg-slate-100 hover:bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-700 transition-colors shrink-0"
                  aria-label={isNonCommercialExpanded ? 'Collapse Non-Commercial' : 'Expand Non-Commercial'}
                >
                  {isNonCommercialExpanded ? (
                    <ChevronDown className="w-4 h-4 text-slate-700" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-slate-700" />
                  )}
                </button>

                <div className="w-7 h-7 rounded-md bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                  <TreePine className="w-4 h-4" />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Non-Commercial
                  </h3>
                  <span className="text-[11px] text-slate-500">
                    Port infrastructure, residential colonies, civic utilities
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <span
                  id="non-commercial-land-value"
                  className="text-xs sm:text-sm font-bold text-slate-800 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md"
                >
                  {nonCommercial.acre}
                </span>
                <span className="text-xs text-slate-400 font-medium hidden sm:inline">
                  {isNonCommercialExpanded ? 'Hide' : 'Expand'}
                </span>
              </div>
            </div>

            {isNonCommercialExpanded && (
              <div className="p-3 bg-slate-50 border-t border-slate-200 text-xs text-slate-600 pl-4 sm:pl-11">
                Port security reserves, staff colonies, hospitals, roads, and non-revenue community installations ({nonCommercial.acre}).
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
