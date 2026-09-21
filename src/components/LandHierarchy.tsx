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
  FileText,
} from 'lucide-react';
import { estateData } from '../data/estateData';

interface LandHierarchyProps {
  onOpenAlreadyRented: () => void;
}

export const LandHierarchy: React.FC<LandHierarchyProps> = ({
  onOpenAlreadyRented,
}) => {
  // STRICT REQUIREMENT: BY DEFAULT, EVERY SECTION MUST BE COLLAPSED.
  const [isTotalLandExpanded, setIsTotalLandExpanded] = useState(false);
  const [isCommercialExpanded, setIsCommercialExpanded] = useState(false);
  const [isNonCommercialExpanded, setIsNonCommercialExpanded] = useState(false);
  const [isAlreadyRentedExpanded, setIsAlreadyRentedExpanded] = useState(false);
  const [isAvailableVacantExpanded, setIsAvailableVacantExpanded] = useState(false);

  const { totalLand } = estateData;
  const { commercial, nonCommercial } = totalLand;

  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-xs overflow-hidden">
      {/* ============================================================ */}
      {/* LEVEL 1: TOTAL LAND (Starts Collapsed: [ > ] Total Land 3,056 acre) */}
      {/* ============================================================ */}
      <div
        id="section-total-land"
        className="px-4 py-3.5 flex items-center justify-between bg-white hover:bg-slate-50 cursor-pointer select-none transition-colors border-b border-slate-200"
        onClick={() => setIsTotalLandExpanded(!isTotalLandExpanded)}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="w-7 h-7 rounded-md bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-colors border border-slate-300"
            aria-label={isTotalLandExpanded ? 'Collapse Total Land' : 'Expand Total Land'}
          >
            {isTotalLandExpanded ? (
              <ChevronDown className="w-4 h-4 text-slate-700" />
            ) : (
              <ChevronRight className="w-4 h-4 text-slate-700" />
            )}
          </button>

          <div className="w-7 h-7 rounded-md bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 shrink-0">
            <Landmark className="w-4 h-4" />
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
              Total Land
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span
            id="total-land-value"
            className="text-sm sm:text-base font-extrabold text-blue-800 bg-blue-50 border border-blue-200/80 px-3 py-1 rounded-md"
          >
            {totalLand.acre}
          </span>
        </div>
      </div>

      {/* ============================================================ */}
      {/* LEVEL 2: CHILDREN UNDER TOTAL LAND (Commercial & Non-Commercial) */}
      {/* ============================================================ */}
      {isTotalLandExpanded && (
        <div className="bg-slate-50/60 p-3 sm:p-4 space-y-3 pl-6 sm:pl-10 border-b border-slate-200">
          {/* ---------------------------------------------------------- */}
          {/* LEVEL 2.1: COMMERCIAL (Starts Collapsed: [ > ] Commercial 285 acre) */}
          {/* ---------------------------------------------------------- */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
            <div
              id="row-commercial-land"
              className="px-4 py-3 flex items-center justify-between hover:bg-slate-50 cursor-pointer select-none transition-colors border-b border-slate-100"
              onClick={() => setIsCommercialExpanded(!isCommercialExpanded)}
            >
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  className="w-6 h-6 rounded-md bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-colors border border-slate-300"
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

                <span className="text-xs sm:text-sm font-bold text-slate-800">
                  Commercial
                </span>
              </div>

              <span
                id="commercial-land-value"
                className="text-xs sm:text-sm font-bold text-teal-800 bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded"
              >
                {commercial.acre}
              </span>
            </div>

            {/* -------------------------------------------------------- */}
            {/* LEVEL 3: CHILDREN UNDER COMMERCIAL (Already Rented & Available/Vacant) */}
            {/* -------------------------------------------------------- */}
            {isCommercialExpanded && (
              <div className="bg-slate-50/50 p-3 pl-6 sm:pl-10 space-y-3">
                {/* Level 3.1: ALREADY RENTED (Interactive, opens modal) */}
                <div
                  id="card-already-rented"
                  className="bg-white rounded-lg border-2 border-teal-400/80 shadow-2xs overflow-hidden"
                >
                  <div
                    className="p-3 bg-teal-50/50 hover:bg-teal-100/60 cursor-pointer flex items-center justify-between transition-colors"
                    onClick={() => setIsAlreadyRentedExpanded(!isAlreadyRentedExpanded)}
                  >
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        className="w-5 h-5 rounded-md bg-white border border-teal-300 flex items-center justify-center text-teal-800"
                        aria-label={isAlreadyRentedExpanded ? 'Collapse Already Rented' : 'Expand Already Rented'}
                      >
                        {isAlreadyRentedExpanded ? (
                          <ChevronDown className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-teal-700" />
                        <span className="text-xs sm:text-sm font-bold text-teal-950">
                          Already Rented
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        id="btn-open-already-rented-modal"
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenAlreadyRented();
                        }}
                        className="flex items-center gap-1 px-3 py-1 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-md text-xs shadow-2xs transition-all cursor-pointer"
                        title="Open interactive Already Rented records & map modal"
                      >
                        <span>Open Modal</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Summary Bar */}
                  <div className="px-4 py-2 bg-teal-50/30 border-t border-teal-200/60 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-teal-900">
                    <div className="flex items-center gap-4">
                      <span><strong>Land:</strong> {commercial.alreadyRented.acre}</span>
                      <span>•</span>
                      <span><strong>Assets:</strong> {commercial.alreadyRented.assets} assets</span>
                      <span>•</span>
                      <span><strong>Revenue:</strong> {commercial.alreadyRented.revenueBDT}</span>
                    </div>

                    <span
                      onClick={onOpenAlreadyRented}
                      className="text-[11px] text-teal-700 hover:text-teal-900 underline font-bold cursor-pointer"
                    >
                      View Table & Chittagong Map &rarr;
                    </span>
                  </div>

                  {/* Detailed expandable child info */}
                  {isAlreadyRentedExpanded && (
                    <div className="p-3 bg-white border-t border-teal-200/60 text-xs text-slate-700 space-y-2">
                      <p className="text-[11px] text-slate-600">
                        Primary commercial port land assigned across long-term leases and recurring rental agreements.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center pt-1">
                        <div className="p-2 bg-slate-50 border border-slate-200 rounded">
                          <div className="text-[10px] text-slate-500 uppercase font-semibold">Total Rented Area</div>
                          <div className="font-extrabold text-teal-900 text-sm">{commercial.alreadyRented.acre}</div>
                        </div>
                        <div className="p-2 bg-slate-50 border border-slate-200 rounded">
                          <div className="text-[10px] text-slate-500 uppercase font-semibold">Allotted Asset Units</div>
                          <div className="font-extrabold text-teal-900 text-sm">{commercial.alreadyRented.assets}</div>
                        </div>
                        <div className="p-2 bg-slate-50 border border-slate-200 rounded">
                          <div className="text-[10px] text-slate-500 uppercase font-semibold">Monthly Invoiced Revenue</div>
                          <div className="font-extrabold text-teal-900 text-sm">{commercial.alreadyRented.revenueBDT}</div>
                        </div>
                      </div>
                      <div className="text-right pt-1">
                        <button
                          type="button"
                          onClick={onOpenAlreadyRented}
                          className="text-xs font-bold text-teal-800 hover:text-teal-950 underline"
                        >
                          Launch full interactive asset registry &rarr;
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Level 3.2: AVAILABLE / VACANT (Simple expand/collapse, no popup required) */}
                <div
                  id="card-available-vacant"
                  className="bg-white rounded-lg border-2 border-orange-300/80 shadow-2xs overflow-hidden"
                >
                  <div
                    className="p-3 bg-orange-50/50 hover:bg-orange-100/60 cursor-pointer flex items-center justify-between transition-colors"
                    onClick={() => setIsAvailableVacantExpanded(!isAvailableVacantExpanded)}
                  >
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        className="w-5 h-5 rounded-md bg-white border border-orange-300 flex items-center justify-center text-orange-800"
                        aria-label={isAvailableVacantExpanded ? 'Collapse Available/Vacant' : 'Expand Available/Vacant'}
                      >
                        {isAvailableVacantExpanded ? (
                          <ChevronDown className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <div className="flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-orange-700" />
                        <span className="text-xs sm:text-sm font-bold text-orange-950">
                          Available / Vacant
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-xs font-semibold text-orange-950">
                      <span><strong>Land:</strong> {commercial.availableVacant.acre}</span>
                      <span>•</span>
                      <span><strong>Assets:</strong> {commercial.availableVacant.assets} assets</span>
                    </div>
                  </div>

                  {/* Expandable details */}
                  {isAvailableVacantExpanded && (
                    <div className="p-3 bg-white border-t border-orange-200/60 text-xs text-slate-700 space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-700">Vacant Commercial Parcels:</span>
                        <span className="font-bold text-orange-950">{commercial.availableVacant.acre}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-700">Ready for Allotment/Tender:</span>
                        <span className="font-bold text-orange-950">{commercial.availableVacant.assets} assets</span>
                      </div>
                      <p className="text-[11px] text-slate-500 pt-1">
                        Currently vacant commercial land available for lease agreements or open tender allotment.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* ---------------------------------------------------------- */}
          {/* LEVEL 2.2: NON-COMMERCIAL (Starts Collapsed: [ > ] Non-Commercial 2,750 acre) */}
          {/* ---------------------------------------------------------- */}
          <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
            <div
              id="row-non-commercial-land"
              className="px-4 py-3 flex items-center justify-between hover:bg-slate-50 cursor-pointer select-none transition-colors border-b border-slate-100"
              onClick={() => setIsNonCommercialExpanded(!isNonCommercialExpanded)}
            >
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  className="w-6 h-6 rounded-md bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-colors border border-slate-300"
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

                <span className="text-xs sm:text-sm font-bold text-slate-800">
                  Non-Commercial
                </span>
              </div>

              <span
                id="non-commercial-land-value"
                className="text-xs sm:text-sm font-bold text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded"
              >
                {nonCommercial.acre}
              </span>
            </div>

            {/* Expandable details for Non-Commercial */}
            {isNonCommercialExpanded && (
              <div className="p-3 bg-slate-50/50 border-t border-slate-100 text-xs text-slate-600 pl-11 space-y-1">
                <div className="flex items-center gap-2 font-medium text-slate-800">
                  <FileText className="w-3.5 h-3.5 text-slate-500" />
                  <span>Port reserve, residential quarters, roads & community welfare estate land.</span>
                </div>
                <p className="text-[11px] text-slate-500">
                  Total non-commercial land area: <strong>{nonCommercial.acre}</strong>.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
