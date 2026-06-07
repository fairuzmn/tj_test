import { apiClient } from '@/core/api/apiClient';
import { ENDPOINTS } from '@/core/api/endpoints';
import { VehiclesResponse } from '@/features/vehicles/types/vehicle';

interface GetVehiclesParams {
  limit?: number;
  offset?: number;
  routes?: string[];
  trips?: string[];
}

export const vehicleApi = {
  getVehicles: async ({
    limit = 10,
    offset = 0,
    routes,
    trips,
  }: GetVehiclesParams): Promise<VehiclesResponse> => {
    const params: Record<string, string | number> = {
      'page[limit]': limit,
      'page[offset]': offset,
    };

    if (routes?.length) {
      params['filter[route]'] = routes.join(',');
    }

    if (trips?.length) {
      params['filter[trip]'] = trips.join(',');
    }

    const { data } = await apiClient.get<VehiclesResponse>(ENDPOINTS.VEHICLES, {
      params,
    });

    return data;
  },
};
