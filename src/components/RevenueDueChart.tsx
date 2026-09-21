import React, { useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { monthlyRevenueData } from '../data/revenueData';
import { BarChart3, TrendingUp, AlertTriangle } from 'lucide-react';

const formatBDT = (value: number): string => {
  return `${value.toLocaleString()} BDT`;
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  label?: string;
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({
  active,
  payload,
  label,
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/95 backdrop-blur-xs text-white p-3 rounded-lg shadow-xl border border-slate-700 text-xs min-w-[190px]">
        <div className="font-bold text-slate-100 border-b border-slate-700/80 pb-1.5 mb-2 flex items-center justify-between">
          <span>{label}</span>
          <span className="text-[10px] text-slate-400 font-normal">Fiscal Report</span>
        </div>
        <div className="space-y-1.5">
          {payload.map((entry, index) => (
            <div key={`tooltip-${index}`} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-xs shrink-0"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-slate-300 font-medium">{entry.name}:</span>
              </div>
              <span className="font-bold text-white tracking-tight">
                {formatBDT(entry.value)}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

export const RevenueDueChart: React.FC = () => {
  // Top Management Summary Calculations
  const totals = useMemo(() => {
    const rev = monthlyRevenueData.reduce((acc, curr) => acc + curr.revenue, 0);
    const due = monthlyRevenueData.reduce((acc, curr) => acc + curr.due, 0);
    const rate = ((rev / (rev + due)) * 100).toFixed(1);
    return { rev, due, rate };
  }, []);

  return (
    <section
      id="executive-revenue-due-section"
      aria-label="Financial Revenue and Due Analytics"
      className="bg-white rounded-xl border border-slate-200/90 shadow-sm p-4 sm:p-6"
    >
      {/* Header Row with Executive Summary KPIs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-5 border-b border-slate-100 gap-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shrink-0">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] sm:text-[11px] font-bold text-teal-700 uppercase tracking-widest">
              Financial Overview
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
              Monthly Revenue & Due
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Chittagong Port Authority monthly estate billing vs outstanding collections
            </p>
          </div>
        </div>

        {/* Executive KPI Micro-Cards for Top Management */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {/* Total Revenue KPI */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-teal-50 border border-teal-200 shadow-2xs">
            <TrendingUp className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <div>
              <div className="text-[10px] uppercase font-semibold text-teal-700">Total Billed YTD</div>
              <div className="text-xs sm:text-sm font-extrabold text-teal-950">
                {(totals.rev / 1000000).toFixed(2)}M BDT
              </div>
            </div>
          </div>

          {/* Total Due KPI */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-orange-50 border border-orange-200 shadow-2xs">
            <AlertTriangle className="w-3.5 h-3.5 text-orange-600 shrink-0" />
            <div>
              <div className="text-[10px] uppercase font-semibold text-orange-700">Total Outstanding Due</div>
              <div className="text-xs sm:text-sm font-extrabold text-orange-950">
                {(totals.due / 1000).toFixed(0)}k BDT
              </div>
            </div>
          </div>

          {/* Collection Rate Pill */}
          <div className="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 shadow-2xs">
            <div className="text-[10px] uppercase font-semibold text-slate-500">Realization Rate</div>
            <div className="text-xs sm:text-sm font-extrabold text-slate-900">
              {totals.rate}%
            </div>
          </div>
        </div>
      </div>

      {/* Chart Legend */}
      <div className="flex items-center justify-between pb-2 text-xs">
        <span className="text-[11px] text-slate-500 font-medium">
          Calendar Breakdown (Jan - Dec)
        </span>
        <div className="flex items-center gap-3 font-semibold text-xs">
          <div className="flex items-center gap-1.5 text-teal-800">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#0D9488]" />
            <span>Revenue</span>
          </div>
          <div className="flex items-center gap-1.5 text-orange-800">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#EA580C]" />
            <span>Due</span>
          </div>
        </div>
      </div>

      {/* Persistent Bar Chart */}
      <div className="w-full h-72 sm:h-80 pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={monthlyRevenueData}
            margin={{ top: 10, right: 10, left: 10, bottom: 20 }}
            barGap={4}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: '#64748B', fontWeight: 500 }}
              tickLine={false}
              axisLine={{ stroke: '#CBD5E1' }}
              interval={0}
              angle={-25}
              textAnchor="end"
              height={42}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#64748B' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val: number) =>
                val >= 1000000
                  ? `${(val / 1000000).toFixed(1)}M`
                  : `${(val / 1000).toFixed(0)}k`
              }
              width={45}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              align="right"
              wrapperStyle={{ display: 'none' }}
            />
            <Bar
              name="Revenue"
              dataKey="revenue"
              fill="#0D9488"
              radius={[4, 4, 0, 0]}
              maxBarSize={28}
            />
            <Bar
              name="Due"
              dataKey="due"
              fill="#EA580C"
              radius={[4, 4, 0, 0]}
              maxBarSize={28}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};
