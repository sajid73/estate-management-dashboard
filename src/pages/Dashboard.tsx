import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { LandHierarchy } from '../components/LandHierarchy';
import { RevenueDueChart } from '../components/RevenueDueChart';
import { RentedLandModal } from '../components/RentedLandModal';

export const Dashboard: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-5">
      {/* Breadcrumb Navigation */}
      <Breadcrumb />

      {/* Page Title & Subtitle */}
      <div id="page-header" className="pb-1 border-b border-slate-200/80">
        <h1
          id="page-title"
          className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight"
        >
          Estate Management Dashboard
        </h1>
        <p
          id="page-subtitle"
          className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5"
        >
          Overview of estate land and rental status
        </p>
      </div>

      {/* 1. Main Land Hierarchy Section (Collapsed/Hierarchical format) */}
      <LandHierarchy onOpenAlreadyRented={() => setIsModalOpen(true)} />

      {/* 2. Monthly Revenue & Due Chart Section */}
      <RevenueDueChart />

      {/* 3. Modal: Already Rented - Land & Asset Details (85-90% width, 60/40 table & map) */}
      <RentedLandModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
