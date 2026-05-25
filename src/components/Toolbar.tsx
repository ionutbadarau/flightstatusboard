import {
  ALL_STATUSES,
  GroupBy,
  FlightsFilter,
  FlightStatus,
} from "../utils/types";

type Props = {
  filter: FlightsFilter;
  onFilterChange: <K extends keyof FlightsFilter>(
    filterKey: K,
    value: FlightsFilter[K],
  ) => void;
  groupBy: GroupBy;
  onGroupByChange: (value: GroupBy) => void;
  onRefresh: () => void;
  forceFail: boolean;
  onForceFailChange: (value: boolean) => void;
  isRefreshing: boolean;
  gates?: string[];
};

export default function Toolbar(props: Props) {
  return (
    <div>
      <div className="toolbar">
        <label className="toolbar__field">
          <span>Status</span>
          <select
            value={props.filter.status ?? "all"}
            onChange={(e) => {
              const v = e.target.value;
              props.onFilterChange(
                "status",
                v === "all" ? null : (v as FlightStatus),
              );
            }}
          >
            <option value="all">All</option>
            {ALL_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>

        <label className="toolbar__field">
          <span>Gate</span>
          <select
            value={props.filter.gate ?? "all"}
            onChange={(e) => {
              const v = e.target.value;
              props.onFilterChange("gate", v === "all" ? null : v);
            }}
          >
            <option value="all">All</option>
            {props.gates?.map((gate) => (
              <option key={gate} value={gate}>
                {gate}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          className="toolbar__refresh"
          onClick={props.onRefresh}
        >
          {props.isRefreshing ? "Refreshing..." : "Refresh"}
        </button>

        <label className="toolbar__chaos">
          <input
            type="checkbox"
            checked={props.forceFail}
            onChange={(e) => props.onForceFailChange(e.target.checked)}
          />
          <span>Force next refresh to fail</span>
        </label>
      </div>

      <div className="toolbar">
        <label className="toolbar__field">
          <span>Group by</span>
          <select
            value={props.groupBy}
            onChange={(e) => props.onGroupByChange(e.target.value as GroupBy)}
          >
            <option value="terminal">Terminal</option>
            <option value="gate">gate</option>
          </select>
        </label>
      </div>
    </div>
  );
}
