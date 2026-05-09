import React from "react";

export default function StatsBar({ stats, resultCount, loading }) {
  if (!stats) return null;
  return (
    <div className="flex flex-wrap gap-3">
      <div className="card flex-1 min-w-[120px] text-center">
        <p className="text-3xl font-bold text-orange-500">{stats.total}</p>
        <p className="text-xs text-gray-500 mt-1">Total Pincodes</p>
      </div>
      <div className="card flex-1 min-w-[120px] text-center">
        <p className="text-3xl font-bold text-orange-500">{stats.zones.length}</p>
        <p className="text-xs text-gray-500 mt-1">Zones</p>
      </div>
      <div className="card flex-1 min-w-[120px] text-center">
        <p className={`text-3xl font-bold ${loading ? "text-gray-300" : "text-orange-500"}`}>
          {loading ? "…" : resultCount}
        </p>
        <p className="text-xs text-gray-500 mt-1">Matches</p>
      </div>
    </div>
  );
}