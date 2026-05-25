type Props = {
  isInitialLoading: boolean;
  isRefreshing: boolean;
  isStale: boolean;
  hasInitialError: boolean;
  error: string | null;
  lastUpdated: Date | null;
  onRetry: () => void;
};

export default function StatusBanner(props: Props) {
  if (props.hasInitialError) {
    return (
      <div className="banner banner--error" role="alert">
        <p>Failed to load flights. {props.error}</p>
        <button type="button" onClick={props.onRetry}>Retry</button>
      </div>
    );
  }

  if (props.isInitialLoading) {
    return (
      <div className="banner banner--info">
        <p>Loading flights...</p>
      </div>
    );
  }

  if (props.isStale) {
    const updatedAt = props.lastUpdated ? props.lastUpdated.toLocaleTimeString() : 'unknown';
    return (
      <div className="banner banner--stale" role="alert">
        <p>
          Couldn't refresh — showing data from {updatedAt}. ({props.error})
        </p>
      </div>
    );
  }

  if (props.isRefreshing) {
    return (
      <div className="banner banner--info">
        <p>Refreshing...</p>
      </div>
    );
  }

  return null;
}
