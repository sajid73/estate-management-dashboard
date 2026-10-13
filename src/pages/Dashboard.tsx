import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { LandHierarchy } from '../components/LandHierarchy';
import { ExecutiveSummaryRow } from '../components/ExecutiveSummaryRow';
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

      {/* Row 1: Main Land Hierarchy Section (Temporarily hidden - preserved for future restoration) */}
      {/* <LandHierarchy
        onOpenAlreadyRented={() => setIsCommercialModalOpen(true)}
        onOpenAvailableVacant={() => setIsVacantModalOpen(true)}
        onOpenNonCommercial={handleOpenNonCommercial}
      /> */}

      {/* Row 2: Executive 2-Section Visuals (Left: Category Tree, Right: Last 4 Months Revenue) */}
      <ExecutiveSummaryRow
        onOpenAlreadyRented={() => setIsCommercialModalOpen(true)}
        onOpenAvailableVacant={() => setIsVacantModalOpen(true)}
        onOpenNonCommercial={handleOpenNonCommercial}
      />

      {/* Row 3: Monthly Revenue & Due Chart Section (Temporarily hidden - preserved for future restoration) */}
      {/* <RevenueDueChart /> */}

      {/* Modal: Commercial - Already Rented (Land & Asset Details) */}
      <RentedLandModal
        isOpen={isCommercialModalOpen}
        onClose={() => setIsCommercialModalOpen(false)}
      />

      {/* Modal: Commercial - Available / Vacant (Land & Tender Details) */}
      <VacantLandModal
        isOpen={isVacantModalOpen}
        onClose={() => setIsVacantModalOpen(false)}
      />

      {/* Modal: Non-Commercial (CPA, Govt., Occupied, Waterways, Unusable) */}
      <NonCommercialModal
        isOpen={isNonCommercialModalOpen}
        onClose={() => setIsNonCommercialModalOpen(false)}
        initialCategory={selectedNonCommercialCat}
      />
    </div>
  );
};
