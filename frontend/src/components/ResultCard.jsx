import React from "react";

const ZONE_COLORS = {
  Central: "bg-purple-100 text-purple-700",
  North:   "bg-blue-100 text-blue-700",
  South:   "bg-green-100 text-green-700",
  East:    "bg-yellow-100 text-yellow-700",
  West:    "bg-red-100 text-red-700",
};

export default function ResultCard({ item }) {
  const color = ZONE_COLORS[item.zone] || "bg-gray-100 text-gray-700";
  return (
    <div className="card hover:shadow-md transition-shadow group">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl font-bold text-orange-600 tracking-wide font-mono">
              {item.pincode}
            </span>
            <span className={`badge ${color}`}>{item.zone}</span>
          </div>
          <p className="text-gray-800 font-semibold text-sm">{item.area}</p>
          <p className="text-gray-500 text-xs mt-0.5">{item.locality}</p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-xs text-gray-400">{item.district}</p>
          <p className="text-xs text-gray-400 mt-0.5">Taluk: {item.taluk}</p>
        </div>
      </div>
    </div>
  );
}