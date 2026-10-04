import { EstateHierarchy } from '../types';

export const estateData: EstateHierarchy = {
  totalLand: {
    acre: '3,056 acre',
    commercial: {
      acre: '285 acre',
      alreadyRented: {
        acre: '190 acre',
        assets: 695,
        revenueBDT: '500,000 BDT',
      },
      availableVacant: {
        acre: '80 acre',
        assets: 25,
      },
    },
    nonCommercial: {
      acre: '2,750 acre',
      categories: {
        cpaOccupied: {
          acre: '820 acre',
          plots: 42,
          description: 'Port administration, officer & staff quarters, hospital, workshops & marine dock facilities',
        },
        govtOrganizational: {
          acre: '640 acre',
          plots: 28,
          description: 'Customs house, Bangladesh Navy bases, Coast Guard station, Port police & railway yards',
        },
        occupiedLand: {
          acre: '310 acre',
          plots: 18,
          description: 'Encroached settlements, unauthorized occupancy & land recovery monitoring plots',
        },
        infrastructureWaterways: {
          acre: '560 acre',
          plots: 32,
          description: 'Port perimeter flood bunds, navigation access channels, drain canals & road corridors',
        },
        unusableLand: {
          acre: '420 acre',
          plots: 15,
          description: 'Riverbank erosion buffers, low saline mudflats, marshland & rocky tidal zones',
        },
      },
    },
  },
};
