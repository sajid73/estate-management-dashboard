import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import {
  TrendingUp,
  Sparkles,
  Landmark,
  Store,
  KeyRound,
  Maximize2,
  Anchor,
  ShieldAlert,
  Waves,
  Mountain,
  Building,
} from 'lucide-react';
import { NonCommercialCategoryName } from '../types';
import { monthlyRevenueData } from '../data/revenueData';

interface ExecutiveSummaryRowProps {
  onOpenAlreadyRented: () => void;
  onOpenAvailableVacant: () => void;
  onOpenNonCommercial: (category: NonCommercialCategoryName) => void;
}

const formatBDT = (val: number): string => `${val.toLocaleString()} BDT`;

export const ExecutiveSummaryRow: React.FC<ExecutiveSummaryRowProps> = ({
  onOpenAlreadyRented,
  onOpenAvailableVacant,
  onOpenNonCommercial,
}) => {
  // Extract last 6 months (July to December)
  const last6MonthsData = monthlyRevenueData.slice(-6);

  // Calculate 6-month executive metrics
  const total6MonthsRevenue = last6MonthsData.reduce((acc, curr) => acc + curr.revenue, 0);
  const avgMonthlyRevenue = Math.round(total6MonthsRevenue / last6MonthsData.length);
  const peakMonth = last6MonthsData.reduce(
    (max, item) => (item.revenue > max.revenue ? item : max),
    last6MonthsData[0]
  );

  return (
    <section
      id="executive-summary-row"
      aria-label="Executive Strategic Overview"
      className="grid grid-cols-1 lg:grid-cols-2 gap-4 xl:gap-5 items-stretch"
    >
      {/* =================================================================== */}
      {/* SECTION 1 (LEFT): CATEGORY TREE VISUAL (COMPACT FOR NO SCROLLING)   */}
      {/* =================================================================== */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-3.5 sm:p-4 flex flex-col justify-between">
        {/* Tree Visual Container: Full Overview At A Glance */}
        <div className="p-3 bg-slate-50/90 rounded-lg border border-slate-200 flex-1 flex flex-col justify-between">
          {/* LEVEL 1: ROOT NODE (Total Land : 3,056 Acre) */}
          <div className="flex items-center justify-center px-4 py-2 rounded-lg bg-linear-to-r from-[#162744] via-[#1e3a6a] to-[#162744] text-white shadow-xs border border-blue-900/40 text-center">
            <span className="text-sm font-bold tracking-wide">
              Total Land : 3,056 Acre
            </span>
          </div>

          {/* TREE TRUNK & BRANCHES */}
          <div className="relative pl-3.5 sm:pl-4 my-2.5 space-y-2.5 border-l-2 border-slate-300 ml-2.5 sm:ml-3">
            {/* ======================================================== */}
            {/* BRANCH 1: COMMERCIAL LAND (285 Acre · 9.3%)             */}
            {/* ======================================================== */}
            <div className="relative">
              {/* Branch Node Connector Dot */}
              <div className="absolute -left-[18px] sm:-left-[20px] top-3 w-2 h-2 rounded-full bg-slate-700 border-2 border-white shadow-xs"></div>
              {/* Branch horizontal line */}
              <div className="absolute -left-3.5 sm:-left-4 top-3.5 w-3.5 sm:w-4 h-0.5 bg-slate-300"></div>

              {/* Commercial Parent Header */}
              <div className="flex items-center justify-between py-1 px-2.5 rounded-lg bg-[#F1F5F9] border border-slate-300 shadow-2xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded-md bg-slate-700 text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Store className="w-3 h-3" />
                  </div>
                  <span className="text-xs font-bold text-slate-950 whitespace-nowrap">
                    Commercial Land
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold text-slate-900 bg-white border border-slate-300 px-1.5 py-0.5 rounded shadow-2xs">
                    285 Acre
                  </span>
                  <span className="text-[11px] font-medium text-slate-700">
                    9.3%
                  </span>
                </div>
              </div>

              {/* Sub-categories under Commercial */}
              <div className="relative pl-3 mt-1.5 space-y-1.5 border-l-2 border-slate-300 ml-2">
                {/* Leaf 1: Already Rented */}
                <div className="relative">
                  <div className="absolute -left-3 top-1/2 w-3 h-0.5 bg-slate-300"></div>
                  <button
                    type="button"
                    onClick={onOpenAlreadyRented}
                    className="w-full flex items-center justify-between py-1 px-2 rounded-lg bg-white hover:bg-emerald-50/80 border border-slate-200/90 hover:border-emerald-300 transition-all text-left shadow-2xs group cursor-pointer"
                    title="Click to view full GIS records for Already Rented plots"
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <div className="w-4.5 h-4.5 rounded bg-emerald-100 flex items-center justify-center shrink-0 text-emerald-800">
                        <KeyRound className="w-2.5 h-2.5" />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-800 group-hover:text-emerald-950 whitespace-nowrap">
                        Already Rented
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: '66.7%' }}></div>
                      </div>
                      <span className="text-[11px] font-bold text-slate-800 bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded">
                        190 Acre
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-700 w-9 text-right">
                        66.7%
                      </span>
                    </div>
                  </button>
                </div>

                {/* Leaf 2: Available / Vacant */}
                <div className="relative">
                  <div className="absolute -left-3 top-1/2 w-3 h-0.5 bg-slate-300"></div>
                  <button
                    type="button"
                    onClick={onOpenAvailableVacant}
                    className="w-full flex items-center justify-between py-1 px-2 rounded-lg bg-white hover:bg-amber-50/80 border border-slate-200/90 hover:border-amber-300 transition-all text-left shadow-2xs group cursor-pointer"
                    title="Click to view full GIS records for Available / Vacant plots"
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <div className="w-4.5 h-4.5 rounded bg-amber-100 flex items-center justify-center shrink-0 text-amber-800">
                        <Maximize2 className="w-2.5 h-2.5" />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-800 group-hover:text-amber-950 whitespace-nowrap">
                        Available / Vacant
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                        <div className="h-full bg-amber-500 rounded-full" style={{ width: '28.1%' }}></div>
                      </div>
                      <span className="text-[11px] font-bold text-slate-800 bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded">
                        80 Acre
                      </span>
                      <span className="text-[11px] font-semibold text-amber-700 w-9 text-right">
                        28.1%
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* ======================================================== */}
            {/* BRANCH 2: NON-COMMERCIAL LAND (2,750 Acre · 90.7%)       */}
            {/* ======================================================== */}
            <div className="relative pt-0.5">
              {/* Branch Node Connector Dot */}
              <div className="absolute -left-[18px] sm:-left-[20px] top-3 w-2 h-2 rounded-full bg-slate-700 border-2 border-white shadow-xs"></div>
              {/* Branch horizontal line */}
              <div className="absolute -left-3.5 sm:-left-4 top-3.5 w-3.5 sm:w-4 h-0.5 bg-slate-300"></div>

              {/* Non-Commercial Parent Header */}
              <div className="flex items-center justify-between py-1 px-2.5 rounded-lg bg-[#F1F5F9] border border-slate-300 shadow-2xs">
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded-md bg-slate-700 text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Landmark className="w-3 h-3" />
                  </div>
                  <span className="text-xs font-bold text-slate-950 whitespace-nowrap">
                    Non-Commercial Land
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold text-slate-900 bg-white border border-slate-300 px-1.5 py-0.5 rounded shadow-2xs">
                    2,750 Acre
                  </span>
                  <span className="text-[11px] font-medium text-slate-700">
                    90.7%
                  </span>
                </div>
              </div>

              {/* Sub-categories under Non-Commercial */}
              <div className="relative pl-3 mt-1.5 space-y-1.5 border-l-2 border-slate-300 ml-2">
                {/* Leaf 1: CPA-Occupied Land */}
                <div className="relative">
                  <div className="absolute -left-3 top-1/2 w-3 h-0.5 bg-slate-300"></div>
                  <button
                    type="button"
                    onClick={() => onOpenNonCommercial('CPA-Occupied Land')}
                    className="w-full flex items-center justify-between py-1 px-2 rounded-lg bg-white hover:bg-blue-50/80 border border-slate-200/90 hover:border-blue-300 transition-all text-left shadow-2xs group cursor-pointer"
                    title="Click to view CPA-Occupied Land"
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <div className="w-4.5 h-4.5 rounded bg-blue-100 flex items-center justify-center shrink-0 text-blue-700">
                        <Anchor className="w-2.5 h-2.5" />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-800 group-hover:text-blue-950 whitespace-nowrap">
                        CPA-Occupied Land
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                        <div className="h-full bg-blue-500 rounded-full" style={{ width: '29.8%' }}></div>
                      </div>
                      <span className="text-[11px] font-bold text-slate-800 bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded">
                        820 Acre
                      </span>
                      <span className="text-[11px] font-semibold text-blue-700 w-9 text-right">
                        29.8%
                      </span>
                    </div>
                  </button>
                </div>

                {/* Leaf 2: Govt. / Organizational Land */}
                <div className="relative">
                  <div className="absolute -left-3 top-1/2 w-3 h-0.5 bg-slate-300"></div>
                  <button
                    type="button"
                    onClick={() => onOpenNonCommercial('Govt. / Organizational Land')}
                    className="w-full flex items-center justify-between py-1 px-2 rounded-lg bg-white hover:bg-emerald-50/80 border border-slate-200/90 hover:border-emerald-300 transition-all text-left shadow-2xs group cursor-pointer"
                    title="Click to view Govt. / Organizational Land"
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <div className="w-4.5 h-4.5 rounded bg-emerald-100 flex items-center justify-center shrink-0 text-emerald-700">
                        <Building className="w-2.5 h-2.5" />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-800 group-hover:text-emerald-950 whitespace-nowrap">
                        Govt. / Organizational Land
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: '23.3%' }}></div>
                      </div>
                      <span className="text-[11px] font-bold text-slate-800 bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded">
                        640 Acre
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-700 w-9 text-right">
                        23.3%
                      </span>
                    </div>
                  </button>
                </div>

                {/* Leaf 3: Illegally Occupied / Disputed */}
                <div className="relative">
                  <div className="absolute -left-3 top-1/2 w-3 h-0.5 bg-slate-300"></div>
                  <button
                    type="button"
                    onClick={() => onOpenNonCommercial('Occupied Land')}
                    className="w-full flex items-center justify-between py-1 px-2 rounded-lg bg-white hover:bg-amber-50/80 border border-slate-200/90 hover:border-amber-300 transition-all text-left shadow-2xs group cursor-pointer"
                    title="Click to view Illegally Occupied / Disputed Land"
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <div className="w-4.5 h-4.5 rounded bg-amber-100 flex items-center justify-center shrink-0 text-amber-800">
                        <ShieldAlert className="w-2.5 h-2.5" />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-800 group-hover:text-amber-950 whitespace-nowrap">
                        Illegally Occupied / Disputed
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                        <div className="h-full bg-amber-500 rounded-full" style={{ width: '19.6%' }}></div>
                      </div>
                      <span className="text-[11px] font-bold text-slate-800 bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded">
                        540 Acre
                      </span>
                      <span className="text-[11px] font-semibold text-amber-700 w-9 text-right">
                        19.6%
                      </span>
                    </div>
                  </button>
                </div>

                {/* Leaf 4: Waterways & Riverbanks */}
                <div className="relative">
                  <div className="absolute -left-3 top-1/2 w-3 h-0.5 bg-slate-300"></div>
                  <button
                    type="button"
                    onClick={() => onOpenNonCommercial('Infrastructure & Waterways')}
                    className="w-full flex items-center justify-between py-1 px-2 rounded-lg bg-white hover:bg-cyan-50/80 border border-slate-200/90 hover:border-cyan-300 transition-all text-left shadow-2xs group cursor-pointer"
                    title="Click to view Waterways & Riverbanks"
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <div className="w-4.5 h-4.5 rounded bg-cyan-100 flex items-center justify-center shrink-0 text-cyan-800">
                        <Waves className="w-2.5 h-2.5" />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-800 group-hover:text-cyan-950 whitespace-nowrap">
                        Waterways & Riverbanks
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                        <div className="h-full bg-cyan-500 rounded-full" style={{ width: '16.0%' }}></div>
                      </div>
                      <span className="text-[11px] font-bold text-slate-800 bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded">
                        440 Acre
                      </span>
                      <span className="text-[11px] font-semibold text-cyan-700 w-9 text-right">
                        16.0%
                      </span>
                    </div>
                  </button>
                </div>

                {/* Leaf 5: Topographically Unusable Land */}
                <div className="relative">
                  <div className="absolute -left-3 top-1/2 w-3 h-0.5 bg-slate-300"></div>
                  <button
                    type="button"
                    onClick={() => onOpenNonCommercial('Unusable Land')}
                    className="w-full flex items-center justify-between py-1 px-2 rounded-lg bg-white hover:bg-rose-50/80 border border-slate-200/90 hover:border-rose-300 transition-all text-left shadow-2xs group cursor-pointer"
                    title="Click to view Topographically Unusable Land"
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <div className="w-4.5 h-4.5 rounded bg-rose-100 flex items-center justify-center shrink-0 text-rose-800">
                        <Mountain className="w-2.5 h-2.5" />
                      </div>
                      <span className="text-[11px] font-semibold text-slate-800 group-hover:text-rose-950 whitespace-nowrap">
                        Topographically Unusable Land
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                        <div className="h-full bg-rose-500 rounded-full" style={{ width: '11.3%' }}></div>
                      </div>
                      <span className="text-[11px] font-bold text-slate-800 bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded">
                        310 Acre
                      </span>
                      <span className="text-[11px] font-semibold text-rose-700 w-9 text-right">
                        11.3%
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* SECTION 2 (RIGHT): REVENUE FOR LAST 6 MONTHS                       */}
      {/* =================================================================== */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-3.5 sm:p-4 flex flex-col justify-between">
        {/* Revenue Visual Container: Mirrors Left Section Layout */}
        <div className="p-3 bg-slate-50/90 rounded-lg border border-slate-200 flex-1 flex flex-col justify-between">
          {/* LEVEL 1: ROOT NODE (Last 6 Months Revenue: 4.32M BDT) */}
          <div className="flex items-center justify-center px-4 py-2 rounded-lg bg-linear-to-r from-[#162744] via-[#1e3a6a] to-[#162744] text-white shadow-xs border border-blue-900/40 text-center">
            <span className="text-sm font-bold tracking-wide">
              Last 6 Months Revenue: {(total6MonthsRevenue / 1000000).toFixed(2)}M BDT
            </span>
          </div>

          {/* KPI CARDS: AVERAGE REVENUE & PEAK REVENUE */}
          <div className="grid grid-cols-2 gap-2 mt-2.5">
            {/* Average Revenue Card */}
            <div className="flex items-center justify-between py-1.5 px-2.5 rounded-lg bg-[#F1F5F9] border border-slate-300 shadow-2xs">
              <div className="flex items-center gap-1.5 min-w-0">
                <div className="w-5 h-5 rounded-md bg-teal-700 text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <TrendingUp className="w-3 h-3" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider truncate">
                    Average Revenue
                  </span>
                  <span className="text-xs font-bold text-slate-900">
                    {(avgMonthlyRevenue / 1000).toFixed(0)}k <span className="text-[10px] font-medium text-slate-600">BDT/mo</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Peak Revenue Card */}
            <div className="flex items-center justify-between py-1.5 px-2.5 rounded-lg bg-[#F1F5F9] border border-slate-300 shadow-2xs">
              <div className="flex items-center gap-1.5 min-w-0">
                <div className="w-5 h-5 rounded-md bg-emerald-700 text-white flex items-center justify-center shrink-0 shadow-2xs">
                  <Sparkles className="w-3 h-3" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider truncate">
                    Peak Revenue
                  </span>
                  <span className="text-xs font-bold text-emerald-900">
                    {(peakMonth.revenue / 1000).toFixed(0)}k <span className="text-[10px] font-semibold text-emerald-700">({peakMonth.month.slice(0, 3)})</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 6-Month Revenue Visual Chart */}
          <div className="w-full flex-1 flex flex-col justify-center pt-2 min-h-0">
            <div className="w-full h-52 sm:h-56 lg:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={last6MonthsData}
                  margin={{ top: 20, right: 12, left: -10, bottom: 0 }}
                  barCategoryGap="16%"
                >
                  <defs>
                    <linearGradient id="execRevenueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0D9488" stopOpacity={0.95} />
                      <stop offset="100%" stopColor="#14B8A6" stopOpacity={0.7} />
                    </linearGradient>
                    <linearGradient id="peakRevenueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#059669" stopOpacity={1} />
                      <stop offset="100%" stopColor="#10B981" stopOpacity={0.8} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11, fill: "#334155", fontWeight: 600 }}
                    tickFormatter={(val: string) => val.slice(0, 3)}
                    tickLine={false}
                    axisLine={{ stroke: "#CBD5E1" }}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: "#64748B" }}
                    tickLine={false}
                    axisLine={false}
                    domain={[0, 920000]}
                    tickFormatter={(val: number) => `${(val / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(226, 232, 240, 0.4)" }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-slate-900/95 backdrop-blur-xs text-white p-2 rounded-lg shadow-xl border border-slate-700 text-xs min-w-[150px]">
                            <div className="font-bold text-slate-200 border-b border-slate-700 pb-1 mb-1.5 flex items-center justify-between">
                              <span className="text-xs font-bold">{data.month}</span>
                              <span className="text-[9px] text-teal-400 font-semibold">Revenue</span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-slate-400 text-[11px]">Total Billed:</span>
                              <span className="font-bold text-white text-xs">
                                {formatBDT(data.revenue)}
                              </span>
                            </div>
                            <div className="text-[9px] text-slate-400 mt-1 pt-1 border-t border-slate-800">
                              Share of Period: {((data.revenue / total6MonthsRevenue) * 100).toFixed(1)}%
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  {/* Revenue Bars with Value Label on Top for Immediate Visibility */}
                  <Bar
                    dataKey="revenue"
                    name="Monthly Revenue"
                    radius={[4, 4, 0, 0]}
                    barSize={32}
                    label={{
                      position: "top",
                      formatter: (val: any) =>
                        typeof val === "number"
                          ? `${(val / 1000).toFixed(0)}k`
                          : val ? `${val}` : "",
                      fill: "#0F172A",
                      fontSize: 10,
                      fontWeight: 700,
                      offset: 4,
                    }}
                  >
                    {last6MonthsData.map((entry, index) => {
                      const isPeak = entry.month === peakMonth.month;
                      return (
                        <Cell
                          key={`cell-${index}`}
                          fill={isPeak ? "url(#peakRevenueGrad)" : "url(#execRevenueGrad)"}
                          stroke={isPeak ? "#047857" : "#0F766E"}
                          strokeWidth={1}
                        />
                      );
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
