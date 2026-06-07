import { useCallback, useEffect, useState } from 'react';
import { filterApi } from '../api/filterApi';
import { Route } from '../types/Route';
import { Trip } from '../types/Trip';

export const useFilters = () => {
  const [routes, setRoutes] = useState<Route[]>([]);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [selectedRoutes, setSelectedRoutes] = useState<string[]>([]);
  const [selectedTrips, setSelectedTrips] = useState<string[]>([]);

  useEffect(() => {
    const fetchAllFilters = async () => {
      try {
        setIsLoading(true);

        const routeResponse = await filterApi.getRoutes();
        const fetchedRoutes = routeResponse.data;
        setRoutes(fetchedRoutes);

        const routeIds = fetchedRoutes.map((r: Route) => r.id);
        const tripResponse = await filterApi.getTrips(routeIds);
        setTrips(tripResponse.data);
      } catch (error) {
        console.error('Failed to load filters', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllFilters();
  }, []);

  const toggleRoute = useCallback((id: string) => {
    setSelectedRoutes((prev) =>
      prev.includes(id) ? prev.filter((rId) => rId !== id) : [...prev, id],
    );
  }, []);

  const toggleTrip = useCallback((id: string) => {
    setSelectedTrips((prev) =>
      prev.includes(id) ? prev.filter((tId) => tId !== id) : [...prev, id],
    );
  }, []);

  const clearFilters = useCallback(() => {
    setSelectedRoutes([]);
    setSelectedTrips([]);
  }, []);

  return {
    routes,
    trips,
    isLoading,
    selectedRoutes,
    selectedTrips,
    toggleRoute,
    toggleTrip,
    clearFilters,
  };
};
