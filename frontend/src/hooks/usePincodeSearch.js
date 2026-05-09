import { useState, useEffect, useCallback } from "react";

const API_BASE = "/api";

export function usePincodeSearch() {
  const [query, setQuery] = useState("");
  const [zone, setZone] = useState("");
  const [results, setResults] = useState([]);
  const [stats, setStats] = useState(null);
  const [zones, setZones] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch zones on mount
  useEffect(() => {
    fetch(`${API_BASE}/zones`)
      .then((r) => r.json())
      .then(setZones)
      .catch(() => {});
  }, []);

  // Fetch stats on mount
  useEffect(() => {
    fetch(`${API_BASE}/stats`)
      .then((r) => r.json())
      .then(setStats)
      .catch(() => {});
  }, []);

  const search = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (query) params.set("q", query);
      if (zone) params.set("zone", zone);
      const res = await fetch(`${API_BASE}/pincodes?${params}`);
      if (!res.ok) throw new Error("API error");
      const data = await res.json();
      setResults(data.data);
    } catch (e) {
      setError("Could not reach the server. Is the backend running?");
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [query, zone]);

  // Auto-search on query/zone change
  useEffect(() => {
    const t = setTimeout(search, 300);
    return () => clearTimeout(t);
  }, [search]);

  return { query, setQuery, zone, setZone, results, stats, zones, loading, error };
}