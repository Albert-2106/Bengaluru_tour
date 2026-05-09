import React from "react";
import { usePincodeSearch } from "./hooks/usePincodeSearch";
import SearchBar from "./components/SearchBar";
import ResultCard from "./components/ResultCard";
import ZoneBrowser from "./components/ZoneBrowser";
import StatsBar from "./components/StatsBar";

export default function App() {
  const { query, setQuery, zone, setZone, results, stats, zones, loading, error } =
    usePincodeSearch();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
      {/* Header */}
      <header className="bg-white border-b border-orange-100 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-5">
          <div className="flex items-center gap-3">
            <span className="text-4xl">📮</span>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Bangalore Pincode Explorer</h1>
              <p className="text-sm text-gray-500">Search pincodes across all zones of Namma Bengaluru</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-5">
        {/* Stats */}
        <StatsBar stats={stats} resultCount={results.length} loading={loading} />

        {/* Zone Browser */}
        {zones.length > 0 && (
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Browse by Zone</p>
            <ZoneBrowser zones={zones} activeZone={zone} onZoneClick={setZone} />
          </div>
        )}

        {/* Search */}
        <SearchBar query={query} setQuery={setQuery} zone={zone} setZone={setZone} zones={zones} />

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 text-sm">
            ⚠️ {error}
          </div>
        )}

        {/* Results */}
        <div>
          {!loading && results.length === 0 && !error && (
            <div className="text-center py-16 text-gray-400">
              <p className="text-4xl mb-3">🔎</p>
              <p>No pincodes found. Try a different search.</p>
            </div>
          )}
          <div className="grid sm:grid-cols-2 gap-3">
            {results.map((item) => (
              <ResultCard key={item.pincode} item={item} />
            ))}
          </div>
        </div>
      </main>

      <footer className="text-center py-6 text-xs text-gray-400">
        Built with ❤️ for Bengaluru · {new Date().getFullYear()}
      </footer>
    </div>
  );
}