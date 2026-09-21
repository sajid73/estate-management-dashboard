import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { LandHierarchy } from '../components/LandHierarchy';
import { RevenueDueChart } from '../components/RevenueDueChart';
import { RentedLandModal } from '../components/RentedLandModal';
import { ShieldCheck, Layers } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6 pb-12">
      {/* Breadcrumb Navigation */}
      <Breadcrumb />

      {/* Top Management Page Header */}
      <div
        id="executive-page-header"
        className="bg-white rounded-xl border border-slate-200/90 p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-blue-800 text-[10px] sm:text-[11px] font-bold tracking-wider uppercase flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-blue-600" />
              <span>Official Estate Portal</span>
            </span>
            <span className="text-[11px] text-slate-400 font-medium hidden sm:inline">
              Chittagong Port Authority
            </span>
          </div>

          <h1
            id="page-title"
            className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight"
          >
            Estate Management Dashboard
          </h1>
          <p
            id="page-subtitle"
            className="text-xs sm:text-sm text-slate-500 font-medium mt-1 max-w-2xl leading-relaxed"
          >
            Strategic land inventory, commercial lease allocation, vacant asset reserves, and revenue collection.
          </p>
        </div>

        {/* Executive Quick Indicator Badge */}
        <div className="flex items-center gap-3 self-start md:self-auto bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-xs">
          <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              Estate Jurisdiction
            </div>
            <div className="font-extrabold text-slate-800 text-xs sm:text-sm">
              3,056 Acres Master Territory
            </div>
          </div>
        </div>
      </div>

      {/* 1. Main Land Hierarchy Section (Collapsed/Hierarchical format with highlighted Total Land) */}
      <LandHierarchy onOpenAlreadyRented={() => setIsModalOpen(true)} />

      {/* 2. Monthly Revenue & Due Chart Section (Permanent display) */}
      <RevenueDueChart />

      {/* 3. Modal: Already Rented - Land & Asset Details (85-90% width, 60/40 table & map) */}
      <RentedLandModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
