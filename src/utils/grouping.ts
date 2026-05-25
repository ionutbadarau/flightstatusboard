import { Flight, GroupBy } from './types';

export type FlightGroup = {
  key: string;
  flights: Flight[];
};

export function groupFlights(flights: Flight[], groupBy: GroupBy): FlightGroup[] {
  const buckets: Record<string, Flight[]> = {};

  for (const flight of flights) {
    const key = flight[groupBy];
    if (!buckets[key]) buckets[key] = [];
    buckets[key].push(flight);
  }

  const keys = Object.keys(buckets)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  return keys.map(key => ({ key, flights: buckets[key] }));
}
