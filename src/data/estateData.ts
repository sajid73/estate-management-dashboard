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
    },
  },
};
