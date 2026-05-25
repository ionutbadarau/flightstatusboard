import { Flight } from "../utils/types";

type Props = {
  flight: Flight;
};

function formatTime(iso: string): string {
  const d = new Date(iso);
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return hh + ":" + mm;
}

export default function FlightRow({ flight }: Props) {
  return (
    <tr className="flight-row">
      <td>{flight.flightNumber}</td>
      <td className="flight-row__destination">{flight.destination}</td>
      <td>{flight.status}</td>
      <td>{flight.gate}</td>
      <td>{flight.terminal}</td>
      <td>{formatTime(flight.departureTime)}</td>
    </tr>
  );
}
