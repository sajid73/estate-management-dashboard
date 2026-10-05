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
  Landmark,
  Store,
  KeyRound,
  Maximize2,
  Anchor,
  ShieldAlert,
  Waves,
  Mountain,
  Building,
  Sparkles,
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
  // Extract only the last 4 months (September, October, November, December)
  const last4MonthsData = monthlyRevenueData.slice(-4);

  // Calculate 4-month executive metrics
  const total4MonthsRevenue = last4MonthsData.reduce((acc, curr) => acc + curr.revenue, 0);
  const avgMonthlyRevenue = Math.round(total4MonthsRevenue / last4MonthsData.length);

  return (
    <section
      id="executive-summary-row"
      aria-label="Executive Strategic Overview"
      className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch"
    >
      {/* =================================================================== */}
      {/* SECTION 1 (LEFT): JUST THE CATEGORY TREE VISUAL                     */}
      {/* =================================================================== */}
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs p-3 sm:p-3.5 flex flex-col justify-between">
        {/* Tree Visual Container: Complete Overview Without Clicking */}
        <div className="p-2.5 sm:p-3 bg-slate-50/90 rounded-xl border border-slate-200 flex-1 flex flex-col justify-between">
          {/* LEVEL 1: ROOT NODE (Total Land: 3,056 Acre) */}
          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-linear-to-r from-[#162744] via-[#1e3a6a] to-[#162744] text-white shadow-xs border border-blue-900/40">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-white/20 border border-white/30 flex items-center justify-center text-white shrink-0">
                <Landmark className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="text-[9px] text-blue-200 uppercase font-bold tracking-wider leading-none">
                  Total Port Estate Base
                </div>
                <div className="text-xs sm:text-sm font-black tracking-wide leading-tight">
                  Chittagong Port Land
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs sm:text-sm font-black text-amber-300">
                3,056 Acre
              </div>
              <div className="text-[9px] text-blue-200 font-semibold leading-none">100% Allocation</div>
            </div>
          </div>

          {/* TREE TRUNK & BRANCHES */}
          <div className="relative pl-3.5 sm:pl-5 my-2 space-y-2.5 border-l-2 border-slate-300 ml-3 sm:ml-4">
            {/* ======================================================== */}
            {/* BRANCH 1: COMMERCIAL LAND (285 Acre · 9.3%)             */}
            {/* ======================================================== */}
            <div className="relative">
              {/* Branch Node Connector Dot */}
              <div className="absolute -left-[19px] sm:-left-[25px] top-3 w-2.5 h-2.5 rounded-full bg-teal-600 border-2 border-white shadow-xs"></div>
              {/* Branch horizontal line */}
              <div className="absolute -left-3.5 sm:-left-5 top-4 w-3.5 sm:w-5 h-0.5 bg-slate-300"></div>

              {/* Commercial Parent Header */}
              <div className="flex items-center justify-between p-1.5 px-2.5 rounded-lg bg-[#E6F7F3] border border-teal-300/80 shadow-2xs">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-md bg-teal-600 text-white flex items-center justify-center shrink-0">
                    <Store className="w-3 h-3" />
                  </div>
                  <span className="text-xs font-black text-teal-950 whitespace-nowrap">
                    Commercial Land
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-teal-950 bg-white border border-teal-300 px-2 py-0.5 rounded shadow-2xs">
                    285 Acre
                  </span>
                  <span className="text-[10px] font-bold text-teal-800">
                    9.3% of Total
                  </span>
                </div>
              </div>

              {/* Sub-categories under Commercial */}
              <div className="relative pl-3.5 sm:pl-4 mt-1.5 space-y-1 border-l-2 border-teal-300/80 ml-2.5">
                {/* Leaf 1: Already Rented */}
                <div className="relative">
                  <div className="absolute -left-3.5 sm:-left-4 top-1/2 w-3.5 sm:w-4 h-0.5 bg-teal-300/80"></div>
                  <button
                    type="button"
                    onClick={onOpenAlreadyRented}
                    className="w-full flex items-center justify-between p-1 sm:p-1.5 rounded-md bg-white hover:bg-emerald-50/80 border border-slate-200/90 hover:border-emerald-300 transition-all text-left shadow-2xs group cursor-pointer"
                    title="Click to view full GIS records for Already Rented plots"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-4.5 h-4.5 rounded bg-emerald-100 flex items-center justify-center shrink-0 text-emerald-800">
                        <KeyRound className="w-3 h-3" />
                      </div>
                      <span className="text-[11px] sm:text-xs font-bold text-slate-800 group-hover:text-emerald-950 whitespace-nowrap">
                        Already Rented
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-14 sm:w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: '66.7%' }}></div>
                      </div>
                      <span className="text-[11px] sm:text-xs font-black text-slate-900 bg-slate-50 border border-slate-200 px-1.5 py-0.2 rounded">
                        190 Acre
                      </span>
                      <span className="text-[10px] font-bold text-emerald-700 w-8 text-right">
                        66.7%
                      </span>
                    </div>
                  </button>
                </div>

                {/* Leaf 2: Available / Vacant */}
                <div className="relative">
                  <div className="absolute -left-3.5 sm:-left-4 top-1/2 w-3.5 sm:w-4 h-0.5 bg-teal-300/80"></div>
                  <button
                    type="button"
                    onClick={onOpenAvailableVacant}
                    className="w-full flex items-center justify-between p-1 sm:p-1.5 rounded-md bg-white hover:bg-amber-50/80 border border-slate-200/90 hover:border-amber-300 transition-all text-left shadow-2xs group cursor-pointer"
                    title="Click to view full GIS records for Available / Vacant plots"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-4.5 h-4.5 rounded bg-amber-100 flex items-center justify-center shrink-0 text-amber-800">
                        <Maximize2 className="w-3 h-3" />
                      </div>
                      <span className="text-[11px] sm:text-xs font-bold text-slate-800 group-hover:text-amber-950 whitespace-nowrap">
                        Available / Vacant
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-14 sm:w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                        <div className="h-full bg-amber-500 rounded-full" style={{ width: '28.1%' }}></div>
                      </div>
                      <span className="text-[11px] sm:text-xs font-black text-slate-900 bg-slate-50 border border-slate-200 px-1.5 py-0.2 rounded">
                        80 Acre
                      </span>
                      <span className="text-[10px] font-bold text-amber-700 w-8 text-right">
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
              <div className="absolute -left-[19px] sm:-left-[25px] top-3.5 w-2.5 h-2.5 rounded-full bg-slate-700 border-2 border-white shadow-xs"></div>
              {/* Branch horizontal line */}
              <div className="absolute -left-3.5 sm:-left-5 top-4.5 w-3.5 sm:w-5 h-0.5 bg-slate-300"></div>

              {/* Non-Commercial Parent Header */}
              <div className="flex items-center justify-between p-1.5 px-2.5 rounded-lg bg-[#F1F5F9] border border-slate-300 shadow-2xs">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-md bg-slate-700 text-white flex items-center justify-center shrink-0">
                    <Landmark className="w-3 h-3" />
                  </div>
                  <span className="text-xs font-black text-slate-950 whitespace-nowrap">
                    Non-Commercial Land
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-slate-900 bg-white border border-slate-300 px-2 py-0.5 rounded shadow-2xs">
                    2,750 Acre
                  </span>
                  <span className="text-[10px] font-bold text-slate-700">
                    90.7% of Total
                  </span>
                </div>
              </div>

              {/* Sub-categories under Non-Commercial */}
              <div className="relative pl-3.5 sm:pl-4 mt-1.5 space-y-1 border-l-2 border-slate-300 ml-2.5">
                {/* Leaf 1: CPA-Occupied Land */}
                <div className="relative">
                  <div className="absolute -left-3.5 sm:-left-4 top-1/2 w-3.5 sm:w-4 h-0.5 bg-slate-300"></div>
                  <button
                    type="button"
                    onClick={() => onOpenNonCommercial('CPA-Occupied Land')}
                    className="w-full flex items-center justify-between p-1 sm:p-1.5 rounded-md bg-white hover:bg-blue-50/80 border border-slate-200/90 hover:border-blue-300 transition-all text-left shadow-2xs group cursor-pointer"
                    title="Click to view CPA-Occupied Land"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-4.5 h-4.5 rounded bg-blue-100 flex items-center justify-center shrink-0 text-blue-700">
                        <Anchor className="w-3 h-3" />
                      </div>
                      <span className="text-[11px] sm:text-xs font-bold text-slate-800 group-hover:text-blue-950 whitespace-nowrap">
                        CPA-Occupied Land
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-14 sm:w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                        <div className="h-full bg-blue-500 rounded-full" style={{ width: '29.8%' }}></div>
                      </div>
                      <span className="text-[11px] sm:text-xs font-black text-slate-900 bg-slate-50 border border-slate-200 px-1.5 py-0.2 rounded">
                        820 Acre
                      </span>
                      <span className="text-[10px] font-bold text-blue-700 w-8 text-right">
                        29.8%
                      </span>
                    </div>
                  </button>
                </div>

                {/* Leaf 2: Govt. / Organizational Land */}
                <div className="relative">
                  <div className="absolute -left-3.5 sm:-left-4 top-1/2 w-3.5 sm:w-4 h-0.5 bg-slate-300"></div>
                  <button
                    type="button"
                    onClick={() => onOpenNonCommercial('Govt. / Organizational Land')}
                    className="w-full flex items-center justify-between p-1 sm:p-1.5 rounded-md bg-white hover:bg-emerald-50/80 border border-slate-200/90 hover:border-emerald-300 transition-all text-left shadow-2xs group cursor-pointer"
                    title="Click to view Govt. / Organizational Land"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-4.5 h-4.5 rounded bg-emerald-100 flex items-center justify-center shrink-0 text-emerald-700">
                        <Building className="w-3 h-3" />
                      </div>
                      <span className="text-[11px] sm:text-xs font-bold text-slate-800 group-hover:text-emerald-950 whitespace-nowrap">
                        Govt. / Organizational Land
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-14 sm:w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: '23.3%' }}></div>
                      </div>
                      <span className="text-[11px] sm:text-xs font-black text-slate-900 bg-slate-50 border border-slate-200 px-1.5 py-0.2 rounded">
                        640 Acre
                      </span>
                      <span className="text-[10px] font-bold text-emerald-700 w-8 text-right">
                        23.3%
                      </span>
                    </div>
                  </button>
                </div>

                {/* Leaf 3: Infrastructure & Waterways */}
                <div className="relative">
                  <div className="absolute -left-3.5 sm:-left-4 top-1/2 w-3.5 sm:w-4 h-0.5 bg-slate-300"></div>
                  <button
                    type="button"
                    onClick={() => onOpenNonCommercial('Infrastructure & Waterways')}
                    className="w-full flex items-center justify-between p-1 sm:p-1.5 rounded-md bg-white hover:bg-cyan-50/80 border border-slate-200/90 hover:border-cyan-300 transition-all text-left shadow-2xs group cursor-pointer"
                    title="Click to view Infrastructure & Waterways"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-4.5 h-4.5 rounded bg-cyan-100 flex items-center justify-center shrink-0 text-cyan-700">
                        <Waves className="w-3 h-3" />
                      </div>
                      <span className="text-[11px] sm:text-xs font-bold text-slate-800 group-hover:text-cyan-950 whitespace-nowrap">
                        Infrastructure & Waterways
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-14 sm:w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                        <div className="h-full bg-cyan-500 rounded-full" style={{ width: '20.4%' }}></div>
                      </div>
                      <span className="text-[11px] sm:text-xs font-black text-slate-900 bg-slate-50 border border-slate-200 px-1.5 py-0.2 rounded">
                        560 Acre
                      </span>
                      <span className="text-[10px] font-bold text-cyan-700 w-8 text-right">
                        20.4%
                      </span>
                    </div>
                  </button>
                </div>

                {/* Leaf 4: Unusable Land */}
                <div className="relative">
                  <div className="absolute -left-3.5 sm:-left-4 top-1/2 w-3.5 sm:w-4 h-0.5 bg-slate-300"></div>
                  <button
                    type="button"
                    onClick={() => onOpenNonCommercial('Unusable Land')}
                    className="w-full flex items-center justify-between p-1 sm:p-1.5 rounded-md bg-white hover:bg-slate-100 border border-slate-200/90 hover:border-slate-300 transition-all text-left shadow-2xs group cursor-pointer"
                    title="Click to view Unusable Land"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-4.5 h-4.5 rounded bg-slate-200 flex items-center justify-center shrink-0 text-slate-600">
                        <Mountain className="w-3 h-3" />
                      </div>
                      <span className="text-[11px] sm:text-xs font-bold text-slate-800 group-hover:text-slate-950 whitespace-nowrap">
                        Unusable Land
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-14 sm:w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                        <div className="h-full bg-slate-500 rounded-full" style={{ width: '15.3%' }}></div>
                      </div>
                      <span className="text-[11px] sm:text-xs font-black text-slate-900 bg-slate-50 border border-slate-200 px-1.5 py-0.2 rounded">
                        420 Acre
                      </span>
                      <span className="text-[10px] font-bold text-slate-600 w-8 text-right">
                        15.3%
                      </span>
                    </div>
                  </button>
                </div>

                {/* Leaf 5: Occupied Land */}
                <div className="relative">
                  <div className="absolute -left-3.5 sm:-left-4 top-1/2 w-3.5 sm:w-4 h-0.5 bg-slate-300"></div>
                  <button
                    type="button"
                    onClick={() => onOpenNonCommercial('Occupied Land')}
                    className="w-full flex items-center justify-between p-1 sm:p-1.5 rounded-md bg-white hover:bg-rose-50/80 border border-slate-200/90 hover:border-rose-300 transition-all text-left shadow-2xs group cursor-pointer"
                    title="Click to view Occupied Land"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-4.5 h-4.5 rounded bg-rose-100 flex items-center justify-center shrink-0 text-rose-700">
                        <ShieldAlert className="w-3 h-3" />
                      </div>
                      <span className="text-[11px] sm:text-xs font-bold text-slate-800 group-hover:text-rose-950 whitespace-nowrap">
                        Occupied Land (Encroached)
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-14 sm:w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden hidden sm:block">
                        <div className="h-full bg-rose-500 rounded-full" style={{ width: '11.3%' }}></div>
                      </div>
                      <span className="text-[11px] sm:text-xs font-black text-slate-900 bg-slate-50 border border-slate-200 px-1.5 py-0.2 rounded">
                        310 Acre
                      </span>
                      <span className="text-[10px] font-bold text-rose-700 w-8 text-right">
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
      {/* SECTION 2 (RIGHT): REVENUE FOR LAST 4 MONTHS ONLY (FROM 3RD ROW)    */}
      {/* =================================================================== */}
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs p-3 sm:p-3.5 flex flex-col justify-between">
        {/* Header with Executive KPI Metrics */}
        <div>
          <div className="flex items-center gap-2 pb-2.5 border-b border-slate-100">
            <div className="w-7 h-7 rounded-md bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shrink-0">
              <TrendingUp className="w-3.5 h-3.5" />
            </div>
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 tracking-tight leading-tight">
              Last 4 Months Revenue
            </h3>
          </div>

          {/* Micro KPI Row for Executive Leadership */}
          <div className="grid grid-cols-3 gap-2 mt-2">
            <div className="p-1.5 sm:p-2 rounded-lg bg-slate-50 border border-slate-200/80">
              <div className="text-[9px] font-bold uppercase text-slate-500">4-Mo Total</div>
              <div className="text-xs sm:text-sm font-black text-slate-900 mt-0.5">
                {(total4MonthsRevenue / 1000000).toFixed(2)}M BDT
              </div>
            </div>

            <div className="p-1.5 sm:p-2 rounded-lg bg-teal-50/80 border border-teal-200/80">
              <div className="text-[9px] font-bold uppercase text-teal-700">Monthly Avg</div>
              <div className="text-xs sm:text-sm font-black text-teal-950 mt-0.5">
                {(avgMonthlyRevenue / 1000).toFixed(0)}k BDT
              </div>
            </div>

            <div className="p-1.5 sm:p-2 rounded-lg bg-emerald-50/80 border border-emerald-200/80">
              <div className="text-[9px] font-bold uppercase text-emerald-700">Peak Month</div>
              <div className="text-xs sm:text-sm font-black text-emerald-950 mt-0.5 flex items-center justify-between">
                <span>Dec: 810k</span>
                <Sparkles className="w-3 h-3 text-emerald-600 shrink-0" />
              </div>
            </div>
          </div>
        </div>

        {/* 4-Month Revenue Visual Chart (Exclusively Revenue in matching container) */}
        <div className="mt-2 p-2 sm:p-2.5 bg-slate-50/90 rounded-xl border border-slate-200 flex-1 flex flex-col justify-center">
          <div className="w-full h-52 sm:h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={last4MonthsData}
                margin={{ top: 20, right: 10, left: -12, bottom: 0 }}
                barCategoryGap="18%"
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
                  tick={{ fontSize: 11, fill: '#334155', fontWeight: 600 }}
                  tickLine={false}
                  axisLine={{ stroke: '#CBD5E1' }}
                />

                <YAxis
                  tick={{ fontSize: 10, fill: '#64748B' }}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 920000]}
                  tickFormatter={(val: number) => `${(val / 1000).toFixed(0)}k`}
                />

                <Tooltip
                  cursor={{ fill: 'rgba(226, 232, 240, 0.4)' }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-slate-900/95 backdrop-blur-xs text-white p-2.5 rounded-lg shadow-xl border border-slate-700 text-xs min-w-[170px]">
                          <div className="font-bold text-slate-200 border-b border-slate-700 pb-1 mb-1.5 flex items-center justify-between">
                            <span>{data.month}</span>
                            <span className="text-[10px] text-teal-400 font-semibold">Q4 Revenue</span>
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-slate-400">Total Billed:</span>
                            <span className="font-extrabold text-white text-sm">
                              {formatBDT(data.revenue)}
                            </span>
                          </div>
                          <div className="text-[10px] text-slate-400 mt-1">
                            Share of Q4: {((data.revenue / total4MonthsRevenue) * 100).toFixed(1)}%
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
                  radius={[6, 6, 0, 0]}
                  barSize={56}
                  label={{
                    position: 'top',
                    formatter: (val: any) =>
                      typeof val === 'number'
                        ? `${(val / 1000).toFixed(0)}k BDT`
                        : val ? `${val}` : '',
                    fill: '#0F172A',
                    fontSize: 11,
                    fontWeight: 800,
                    offset: 6,
                  }}
                >
                  {last4MonthsData.map((entry, index) => {
                    const isPeak = entry.month === 'December';
                    return (
                      <Cell
                        key={`cell-${index}`}
                        fill={isPeak ? 'url(#peakRevenueGrad)' : 'url(#execRevenueGrad)'}
                        stroke={isPeak ? '#047857' : '#0F766E'}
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
    </section>
  );
};
