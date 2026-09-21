import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { LandHierarchy } from '../components/LandHierarchy';
import { RevenueDueChart } from '../components/RevenueDueChart';
import { RentedLandModal } from '../components/RentedLandModal';

export const Dashboard: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6 pb-12">
      {/* Breadcrumb Navigation */}
      <Breadcrumb />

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
