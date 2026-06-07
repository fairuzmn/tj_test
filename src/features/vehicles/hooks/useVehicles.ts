import { useCallback, useEffect, useRef, useState } from 'react';
import { vehicleApi } from '../api/vehicleApi';
import { Vehicle } from '../types/Vehicle';

const FETCH_LIMIT = 10;

export const useVehicles = (selectedRoutes: string[] = [], selectedTrips: string[] = []) => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const offsetRef = useRef(0);
  const hasMoreRef = useRef(true);
  const isFetchingRef = useRef(false);

  const routeKey = selectedRoutes.join(',');
  const tripKey = selectedTrips.join(',');

  const fetchVehicles = useCallback(
    async (targetOffset: number, isRefresh = false) => {
      if (isFetchingRef.current) {
        return;
      }

      try {
        isFetchingRef.current = true;

        if (isRefresh) {
          setIsRefreshing(true);
        } else if (targetOffset === 0) {
          setIsLoading(true);
        } else {
          setIsFetchingMore(true);
        }

        setError(null);

        const response = await vehicleApi.getVehicles({
          limit: FETCH_LIMIT,
          offset: targetOffset,
          routes: selectedRoutes,
          trips: selectedTrips,
        });

        const newData = response.data;

        if (targetOffset === 0 || isRefresh) {
          setVehicles(newData);
        } else {
          setVehicles((prev) => {
            const existingIds = new Set(prev.map((v) => v.id));

            return [...prev, ...newData.filter((v) => !existingIds.has(v.id))];
          });
        }

        offsetRef.current = targetOffset;
        hasMoreRef.current = !!response.links?.next;
      } catch (err) {
        setError('Failed to fetch vehicle data. Please check your connection.');
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
        setIsFetchingMore(false);
        isFetchingRef.current = false;
      }
    },
    [routeKey, tripKey],
  );

  useEffect(() => {
    offsetRef.current = 0;
    hasMoreRef.current = true;

    fetchVehicles(0);
  }, [routeKey, tripKey]);

  const onRefresh = useCallback(() => {
    offsetRef.current = 0;
    hasMoreRef.current = true;

    fetchVehicles(0, true);
  }, [fetchVehicles]);

  const loadMore = useCallback(() => {
    if (
      isLoading ||
      isRefreshing ||
      isFetchingMore ||
      isFetchingRef.current ||
      !hasMoreRef.current
    ) {
      return;
    }

    fetchVehicles(offsetRef.current + FETCH_LIMIT);
  }, [fetchVehicles, isLoading, isRefreshing, isFetchingMore]);

  return {
    vehicles,
    isLoading,
    isRefreshing,
    isFetchingMore,
    error,
    onRefresh,
    loadMore,
  };
};
