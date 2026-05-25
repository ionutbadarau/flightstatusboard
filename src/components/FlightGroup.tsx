import { Flight, GroupBy } from "../utils/types";
import FlightRow from "./FlightRow";

type Props = {
  groupBy: GroupBy;
  groupKey: string;
  flights: Flight[];
};

const GROUP_LABEL: Record<GroupBy, string> = {
  terminal: "Terminal",
  gate: "Gate",
};

export default function FlightGroup({ groupBy, groupKey, flights }: Props) {
  return (
    <div className="group">
      <h2 className="group__header">
        {GROUP_LABEL[groupBy]} {groupKey}
      </h2>
      <table className="flight-table">
        <thead>
          <tr>
            <th>Flight</th>
            <th>Destination</th>
            <th>Status</th>
            <th>Gate</th>
            <th>Terminal</th>
            <th>Departure</th>
          </tr>
        </thead>
        <tbody>
          {flights.map((f) => (
            <FlightRow key={f.flightNumber} flight={f} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
