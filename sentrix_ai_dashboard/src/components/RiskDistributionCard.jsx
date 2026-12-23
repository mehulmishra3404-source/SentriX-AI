import React, { useState } from 'react';

export default function RiskDistributionCard({ data, totalRequests = 128 }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // SVG Donut calculation
  // Radius = 60, Stroke = 18, Center = 80, 80
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  
  // Calculate stroke-dasharray and stroke-dashoffset for each slice
  let accumulatedPercent = 0;
  const slices = data.map((item) => {
    // parse percentage e.g. "53.1%"
    const numericPercent = parseFloat(item.percentage) / 100;
    const strokeDasharray = `${numericPercent * circumference} ${circumference}`;
    const strokeDashoffset = -accumulatedPercent * circumference;
    accumulatedPercent += numericPercent;
    return {
      ...item,
      strokeDasharray,
      strokeDashoffset,
    };
  });

  return (
    <div className="bg-[#0c1322] border border-[#172642] rounded-xl p-4 sm:p-5 flex flex-col justify-between hover:border-slate-600 transition duration-200">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-white tracking-wide">
          Risk Distribution
        </h3>
        {hoveredIndex !== null && (
          <span className="text-[11px] font-mono text-cyan-400">
            {data[hoveredIndex].label}: {data[hoveredIndex].count} ({data[hoveredIndex].percentage})
          </span>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 my-auto">
        {/* SVG Donut Chart */}
        <div className="relative w-36 h-36 flex items-center justify-center shrink-0">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
            {/* Background circle track */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="#142038"
              strokeWidth="18"
              fill="transparent"
            />
            {/* Slices */}
            {slices.map((slice, idx) => (
              <circle
                key={slice.label}
                cx="80"
                cy="80"
                r={radius}
                stroke={slice.color}
                strokeWidth={hoveredIndex === idx ? "22" : "18"}
                strokeDasharray={slice.strokeDasharray}
                strokeDashoffset={slice.strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-300 cursor-pointer"
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              />
            ))}
          </svg>

          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-xl font-bold text-white font-mono leading-none">
              {hoveredIndex !== null ? data[hoveredIndex].count : totalRequests}
            </span>
            <span className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider font-medium">
              {hoveredIndex !== null ? data[hoveredIndex].label : 'Total Requests'}
            </span>
          </div>
        </div>

        {/* Legend list matching screenshot */}
        <div className="w-full sm:w-auto flex flex-col space-y-2.5 text-xs font-mono">
          {data.map((item, idx) => (
            <div
              key={item.label}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`flex items-center justify-between sm:justify-start gap-4 p-1 rounded-md cursor-pointer transition ${
                hoveredIndex === idx ? 'bg-slate-800/60' : ''
              }`}
            >
              <div className="flex items-center space-x-2">
                <span
                  className="w-2.5 h-2.5 rounded-full shadow-sm"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-slate-300">{item.label}</span>
              </div>
              <span className="text-slate-400">
                {item.count} <span className="text-slate-500">({item.percentage})</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
