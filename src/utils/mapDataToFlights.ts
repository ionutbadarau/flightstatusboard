import { ALL_STATUSES, Flight, TypiRecord } from './types';

export function mapRecordToFlight(typiRecord: TypiRecord): Flight {
  const id = typiRecord.id;

  const status = ALL_STATUSES[id % ALL_STATUSES.length];
  const gate = 'G' + ((id * 7) % 30 + 1);
  const terminal = typiRecord.userId;

  // Today at 00:00 + (id * 17) minutes mod 24h.
  const base = new Date();
  base.setHours(0, 0, 0, 0);
  const minutes = (id * 17) % (24 * 60);
  const departure = new Date(base.getTime() + minutes * 60 * 1000);

  return {
    flightNumber: 'FL-' + id,
    destination: typiRecord.title,
    status,
    gate,
    terminal,
    departureTime: departure.toISOString(),
  };
}

export function mapDataToFlights(typiRecords: TypiRecord[]): Flight[] {
  return typiRecords.map(mapRecordToFlight);
}
