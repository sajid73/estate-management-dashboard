export interface NonCommercialCategorySummary {
  acre: string;
  plots: number;
  description: string;
}

export interface EstateHierarchy {
  totalLand: {
    acre: string;
    commercial: {
      acre: string;
      alreadyRented: {
        acre: string;
        assets: number;
        revenueBDT: string;
      };
      availableVacant: {
        acre: string;
        assets: number;
      };
    };
    nonCommercial: {
      acre: string;
      categories: {
        cpaOccupied: NonCommercialCategorySummary;
        govtOrganizational: NonCommercialCategorySummary;
        occupiedLand: NonCommercialCategorySummary;
        infrastructureWaterways: NonCommercialCategorySummary;
        unusableLand: NonCommercialCategorySummary;
      };
    };
  };
}

export type AssetType = 'Leased' | 'Licensed' | 'Allocations' | 'Allocation' | 'Rented';
export type AssetTypeFilter = 'All' | 'Leased' | 'Licensed' | 'Allocations';
export type InstallmentStatus = 'Paid' | 'Unpaid';

export type AssetCategory =
  | 'Shop'
  | 'Open Space'
  | 'Office'
  | 'Warehouse'
  | 'Market'
  | 'Commercial Space'
  | 'Industrial Space'
  | 'Other';

export type MouzaLocation =
  | 'Patenga'
  | 'Halishahar'
  | 'Agrabad'
  | 'Bandar'
  | 'North Halishahar'
  | 'South Halishahar'
  | 'Chattogram Port'
  | 'Faujdarhat';

export interface RentedAsset {
  id: string;
  assetType: AssetType;
  clientName: string;
  landAmount: string;
  mouza: MouzaLocation;
  category: AssetCategory;
  agreementDate: string;
  renewableDate: string;
  latitude: number;
  longitude: number;
  installmentAmount: number;
  installmentStatus: InstallmentStatus;
  paidAmount: number;
  dueAmount: number;
  dueMonths: number;
  allocationDuration?: string;
}

export type VacantStatus = 'Ready for Tender' | 'Under Survey' | 'Tender Scheduled' | 'Available for Lease';

export interface VacantAsset {
  id: string;
  plotName: string;
  plotCode: string;
  landAmount: string;
  mouza: MouzaLocation;
  category: AssetCategory;
  zoning: string;
  status: VacantStatus;
  latitude: number;
  longitude: number;
}

export type NonCommercialCategoryName =
  | 'CPA-Occupied Land'
  | 'Govt. / Organizational Land'
  | 'Occupied Land'
  | 'Infrastructure & Waterways'
  | 'Unusable Land';

export interface NonCommercialAsset {
  id: string;
  category: NonCommercialCategoryName;
  plotName: string;
  departmentOrOccupant: string;
  landAmount: string;
  mouza: MouzaLocation;
  currentUsage: string;
  latitude: number;
  longitude: number;
}

export interface MonthlyRevenueDue {
  month: string;
  revenue: number;
  due: number;
}
