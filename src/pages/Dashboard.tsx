import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { LandHierarchy } from '../components/LandHierarchy';
import { RevenueDueChart } from '../components/RevenueDueChart';
import { RentedLandModal } from '../components/RentedLandModal';
import { VacantLandModal } from '../components/VacantLandModal';
import { NonCommercialModal } from '../components/NonCommercialModal';
import { NonCommercialCategoryName } from '../types';

export const Dashboard: React.FC = () => {
  const [isCommercialModalOpen, setIsCommercialModalOpen] = useState(false);
  const [isVacantModalOpen, setIsVacantModalOpen] = useState(false);
  const [isNonCommercialModalOpen, setIsNonCommercialModalOpen] = useState(false);
  const [selectedNonCommercialCat, setSelectedNonCommercialCat] = useState<NonCommercialCategoryName | 'All'>('All');

  const handleOpenNonCommercial = (category: NonCommercialCategoryName) => {
    setSelectedNonCommercialCat(category);
    setIsNonCommercialModalOpen(true);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Breadcrumb Navigation */}
      <Breadcrumb />

      {/* 1. Main Land Hierarchy Section */}
      <LandHierarchy
        onOpenAlreadyRented={() => setIsCommercialModalOpen(true)}
        onOpenAvailableVacant={() => setIsVacantModalOpen(true)}
        onOpenNonCommercial={handleOpenNonCommercial}
      />

      {/* 2. Monthly Revenue & Due Chart Section */}
      <RevenueDueChart />

      {/* 3. Modal: Commercial - Already Rented (Land & Asset Details) */}
      <RentedLandModal
        isOpen={isCommercialModalOpen}
        onClose={() => setIsCommercialModalOpen(false)}
      />

      {/* 4. Modal: Commercial - Available / Vacant (Land & Tender Details) */}
      <VacantLandModal
        isOpen={isVacantModalOpen}
        onClose={() => setIsVacantModalOpen(false)}
      />

      {/* 5. Modal: Non-Commercial (CPA, Govt., Occupied, Waterways, Unusable) */}
      <NonCommercialModal
        isOpen={isNonCommercialModalOpen}
        onClose={() => setIsNonCommercialModalOpen(false)}
        initialCategory={selectedNonCommercialCat}
      />
    </div>
  );
};
