import React from "react";

export default function SearchBar({ query, setQuery, zone, setZone, zones }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <div className="relative flex-1">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-400 text-lg">🔍</span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by pincode, area, or locality…"
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-orange-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 text-gray-700 placeholder-gray-400 transition"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        )}
      </div>
      <select
        value={zone}
        onChange={(e) => setZone(e.target.value)}
        className="py-3 px-4 rounded-xl border border-orange-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-400 text-gray-700 transition"
      >
        <option value="">All Zones</option>
        {zones.map((z) => (
          <option key={z} value={z}>{z}</option>
        ))}
      </select>
    </div>
  );
}