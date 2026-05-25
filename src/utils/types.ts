export type FlightStatus = 'On Time' | 'Delayed' | 'Cancelled';

export const ALL_STATUSES: FlightStatus[] = ['On Time', 'Delayed', 'Cancelled'];

export type Flight = {
  flightNumber: string;
  destination: string;
  status: FlightStatus;
  gate: string;
  terminal: number;
  departureTime: string;
};

export type GroupBy = 'terminal' | 'gate';

export type FlightsFilter = {
  status: FlightStatus | null;
  gate: string | null;
}

export type TypiRecord = {
  id: number;
  userId: number;
  title: string;
}
