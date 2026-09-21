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
    };
  };
}

export type AssetType = 'Leased' | 'Rented';
export type AssetTypeFilter = 'All' | 'Leased' | 'Rented';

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
}

export interface MonthlyRevenueDue {
  month: string;
  revenue: number;
  due: number;
}
