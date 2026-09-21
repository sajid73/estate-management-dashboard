import React from 'react';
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
import { BarChart3 } from 'lucide-react';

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
      <div className="bg-slate-900 text-white p-3 rounded-lg shadow-xl border border-slate-700 text-xs min-w-[170px]">
        <div className="font-bold text-slate-200 border-b border-slate-700 pb-1.5 mb-2">
          {label}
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
              <span className="font-bold text-white">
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
  return (
    <div
      id="section-revenue-due-chart"
      className="bg-white rounded-lg border border-slate-200 shadow-xs p-4 sm:p-6"
    >
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-2 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-md bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shrink-0">
            <BarChart3 className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#0F172A]">
              Monthly Revenue & Due
            </h2>
            <p className="text-xs text-slate-500">
              Comparative analysis of monthly collection vs outstanding due (BDT)
            </p>
          </div>
        </div>

        {/* Legend pills */}
        <div className="flex items-center gap-3 text-xs font-semibold">
          <div className="flex items-center gap-1.5 text-teal-800 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-200 text-xs">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#0D9488]" />
            <span>Revenue</span>
          </div>
          <div className="flex items-center gap-1.5 text-orange-800 bg-orange-50 px-2.5 py-1 rounded-md border border-orange-200 text-xs">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#EA580C]" />
            <span>Due</span>
          </div>
        </div>
      </div>

      {/* Persistent Bar Chart */}
      <div className="w-full h-72 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={monthlyRevenueData}
            margin={{ top: 10, right: 10, left: 10, bottom: 20 }}
            barGap={4}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: '#64748B' }}
              tickLine={false}
              axisLine={{ stroke: '#CBD5E1' }}
              interval={0}
              angle={-25}
              textAnchor="end"
              height={40}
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
              wrapperStyle={{ paddingBottom: 10, fontSize: 12 }}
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
    </div>
  );
};
