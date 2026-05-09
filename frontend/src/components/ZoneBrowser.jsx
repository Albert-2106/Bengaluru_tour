import React from "react";

const ZONE_EMOJI = {
  Central: "🏙️",
  North:   "🧭",
  South:   "🌳",
  East:    "☀️",
  West:    "🌇",
};

export default function ZoneBrowser({ zones, activeZone, onZoneClick }) {
  return (
    <div className="flex flex-wrap gap-2">
      {zones.map((z) => (
        <button
          key={z}
          onClick={() => onZoneClick(activeZone === z ? "" : z)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
            activeZone === z
              ? "bg-orange-500 text-white border-orange-500 shadow-md scale-105"
              : "bg-white text-gray-600 border-orange-200 hover:border-orange-400"
          }`}
        >
          <span>{ZONE_EMOJI[z] || "📍"}</span>
          {z}
        </button>
      ))}
    </div>
  );
}