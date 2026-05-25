import { useMemo, useState } from "react";
import { useFlights } from "../hooks/useFlights";
import { groupFlights } from "../utils/grouping";
import { Flight, GroupBy, FlightsFilter } from "../utils/types";
import Toolbar from "./Toolbar";
import StatusBanner from "./StatusBanner";
import FlightGroup from "./FlightGroup";

export default function FlightBoard() {
  const {
    data,
    lastUpdated,
    error,
    isInitialLoading,
    isRefreshing,
    isStale,
    hasInitialError,
    forceFail,
    setForceFail,
    refresh,
  } = useFlights();

  const [filter, setFilter] = useState<FlightsFilter>({
    status: null,
    gate: null,
  });

  const gates = data ? data.map((d) => d.gate) : [];
  const uniqGates = [...new Set(gates)].sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true }),
  );

  function updateFilter<K extends keyof FlightsFilter>(
    key: K,
    value: FlightsFilter[K],
  ) {
    setFilter((prev) => ({ ...prev, [key]: value }));
  }

  function filterFlights(flights: Flight[], filter: FlightsFilter): Flight[] {
    let filtered = flights;
    filtered =
      filter.status !== null
        ? filtered.filter((f) => f.status === filter.status)
        : filtered;
    filtered =
      filter.gate !== null
        ? filtered.filter((f) => f.gate === filter.gate)
        : filtered;

    return filtered;
  }

  const filtered = useMemo(
    () => filterFlights(data ?? [], filter),
    [data, filter],
  );

  const [groupBy, setGroupBy] = useState<GroupBy>("terminal");
  const groups = useMemo(
    () => groupFlights(filtered, groupBy),
    [filtered, groupBy],
  );

  return (
    <section className="board">
      <Toolbar
        filter={filter}
        onFilterChange={updateFilter}
        groupBy={groupBy}
        onGroupByChange={setGroupBy}
        onRefresh={refresh}
        forceFail={forceFail}
        onForceFailChange={setForceFail}
        isRefreshing={isRefreshing}
        gates={uniqGates}
      />

      <StatusBanner
        isInitialLoading={isInitialLoading}
        isRefreshing={isRefreshing}
        isStale={isStale}
        hasInitialError={hasInitialError}
        error={error}
        lastUpdated={lastUpdated}
        onRetry={refresh}
      />

      {lastUpdated && (
        <p className="last-updated">
          Last updated: {lastUpdated.toLocaleTimeString()}
        </p>
      )}

      {data && filtered.length === 0 && (
        <p className="board__empty">No flights match the current filter.</p>
      )}

      {groups.map((group) => (
        <FlightGroup
          key={group.key}
          groupBy={groupBy}
          groupKey={group.key}
          flights={group.flights}
        />
      ))}
    </section>
  );
}
