import { useCallback, useEffect, useState } from 'react';
import { fetchData } from '../api/fetchData';
import { Flight } from '../utils/types';
import { mapDataToFlights } from '../utils/mapDataToFlights';

export function useFlights() {
  const [data, setData] = useState<Flight[] | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [forceFail, setForceFail] = useState(false);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    // having just the fail toggle makes us unable to test the case where the data initially fails to load
    // this 'failChance' allows us to do that.
    const failChance = Math.random() > 0.9;
    try {
      const data = await fetchData(forceFail ? forceFail : failChance);

      setData(mapDataToFlights(data));
      setLastUpdated(new Date());
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error');
    } finally {
      setIsLoading(false);
    }
  }, [forceFail]);

  useEffect(() => {
    refresh();
    const id = window.setInterval(refresh, 30_000);
    return () => {
      window.clearInterval(id);
    };
  }, [refresh]);

  return {
    data,
    lastUpdated,
    error,
    isLoading,
    isInitialLoading: isLoading && data === null,
    isRefreshing: isLoading && data !== null,
    isStale: error !== null && data !== null,
    hasInitialError: error !== null && data === null,
    forceFail,
    setForceFail,
    refresh,
  };
}
