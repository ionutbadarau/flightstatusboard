import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import { useFlights } from "../hooks/useFlights";

const mockData = [
  { id: 1, userId: 1, title: "alpha" },
  { id: 2, userId: 2, title: "beta" },
];

describe("useFlights", () => {
  let fetchSpy: any;

  beforeEach(() => {
    fetchSpy = vi.fn();
    globalThis.fetch = fetchSpy;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("loads data on mount", async () => {
    fetchSpy.mockResolvedValue({ ok: true, json: async () => mockData });

    const { result } = renderHook(() => useFlights());

    await waitFor(() => {
      expect(result.current.data).not.toBeNull();
    });

    expect(result.current.data?.length).toBe(2);
    expect(result.current.error).toBeNull();
    expect(result.current.lastUpdated).not.toBeNull();
    expect(result.current.isStale).toBe(false);
  });

  it("keeps last successful data and reports stale state when a refresh fails", async () => {
    fetchSpy.mockResolvedValueOnce({ ok: true, json: async () => mockData });

    const { result } = renderHook(() => useFlights());

    await waitFor(() => {
      expect(result.current.data).not.toBeNull();
    });

    const firstSnapshot = result.current.data;

    fetchSpy.mockRejectedValueOnce(new Error("network down"));

    await act(async () => {
      await result.current.refresh();
    });

    expect(result.current.error).toBe("network down");
    expect(result.current.data).toBe(firstSnapshot);
    expect(result.current.isStale).toBe(true);
    expect(result.current.hasInitialError).toBe(false);
  });
});
