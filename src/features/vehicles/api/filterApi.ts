import { apiClient } from '@/core/api/apiClient';
import { ENDPOINTS } from '@/core/api/endpoints';
import { RoutesResponse } from '@/features/vehicles/types/Route';
import { TripsResponse } from '../types/Trip';

export const filterApi = {
  getRoutes: async (): Promise<RoutesResponse> => {
    const { data } = await apiClient.get<RoutesResponse>(ENDPOINTS.ROUTES, {
      params: {
        sort: 'sort_order',
        'page[limit]': 10,
      },
    });

    return data;
  },

  getTrips: async (routeIds: string[]): Promise<TripsResponse> => {
    if (!routeIds.length) {
      return {
        data: [],
        jsonapi: {
          version: '1.0',
        },
        links: {},
      };
    }

    const { data } = await apiClient.get<TripsResponse>(ENDPOINTS.TRIPS, {
      params: {
        'filter[route]': routeIds.join(','),
        'page[limit]': 30,
      },
    });

    return data;
  },
};
