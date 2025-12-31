"use client";

import React, { useState } from "react";

interface FunnelStage {
  id: string;
  label: string;
  count?: string;
  capacity: string;
}

interface FunnelChartProps {
  data: FunnelStage[];
  height?: number;
  width?: number | string;
}

export default function FunnelChart({
  data,
  height = 400,
  width = "100%",
}: FunnelChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // 1. Process Data & Calculate Max Value
  const processedData = data.map((d) => ({
    ...d,
    val: parseInt(d.capacity.replace(/,/g, "").replace(" MT", ""), 10),
  }));

  const maxValue = Math.max(...processedData.map((d) => d.val));
  const totalStages = processedData.length;

  // 2. Constants for Layout
  const CHART_HEIGHT = typeof height === "number" ? height : 400; // Fixed internal height for SVG coordinate system
  const GAP = 4;
  const BAR_HEIGHT = (CHART_HEIGHT - GAP * (totalStages - 1)) / totalStages;

  // Colors (Modern Blue Gradient)
  const COLORS = [
    "#1e40af", // blue-800
    "#1d4ed8", // blue-700
    "#2563eb", // blue-600
    "#3b82f6", // blue-500
    "#60a5fa", // blue-400
    "#93c5fd", // blue-300
    "#bfdbfe", // blue-200
  ];

  return (
    <div
      className="w-full flex justify-center items-center py-4"
      style={{ height }}
    >
      {/* Container for SVG to handle responsiveness */}
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 800 ${CHART_HEIGHT}`}
        preserveAspectRatio="xMidYMid meet"
        className="overflow-visible"
      >
        <defs>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.15" />
          </filter>
        </defs>

        {processedData.map((stage, i) => {
          const isHovered = hoveredIndex === i;

          // 3. Calculate trapezoid points
          // Current width based on value relative to max
          const currentWidthPercent = stage.val / maxValue;
          const nextStage = processedData[i + 1];
          const nextWidthPercent = nextStage
            ? nextStage.val / maxValue
            : currentWidthPercent * 0.8; // Taper off last one or maintain

          const MAX_WIDTH = 600; // Max width in SVG units
          const CENTER_X = 400;

          const topWidth = MAX_WIDTH * currentWidthPercent;
          const bottomWidth = MAX_WIDTH * nextWidthPercent;

          const x1 = CENTER_X - topWidth / 2;
          const x2 = CENTER_X + topWidth / 2;
          const x3 = CENTER_X + bottomWidth / 2;
          const x4 = CENTER_X - bottomWidth / 2;

          const y1 = i * (BAR_HEIGHT + GAP);
          const y2 = y1 + BAR_HEIGHT;

          const points = `${x1},${y1} ${x2},${y1} ${x3},${y2} ${x4},${y2}`;

          // Dynamic text color based on bar brightness (lighter bars needs dark text)
          const textColor = i > 4 ? "#1e293b" : "#ffffff"; // Switch to dark slate for the last few lighter bars

          return (
            <g
              key={stage.id}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="transition-all duration-300 cursor-pointer group"
              style={{
                transform: isHovered ? "scale(1.02)" : "scale(1)",
                transformOrigin: "center",
              }}
            >
              {/* Trapezoid Shape */}
              <polygon
                points={points}
                fill={COLORS[i % COLORS.length]}
                opacity={isHovered ? 1 : 0.9}
                filter="url(#shadow)"
                className="transition-all duration-300"
              />

              {/* Label (Left Side or Center) */}
              <text
                x={x1 - 15}
                y={y1 + BAR_HEIGHT / 1.5}
                textAnchor="end"
                className="text-[12px] font-bold fill-slate-500 uppercase tracking-wide"
                dominantBaseline="middle"
              >
                {stage.label}
              </text>

              {/* Value (Inside or Right) */}
              <text
                x={CENTER_X}
                y={y1 + BAR_HEIGHT / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-[14px] font-bold pointer-events-none drop-shadow-sm"
                fill={textColor}
              >
                {stage.capacity}
              </text>

              {/* Optional: Count Bubble if exists */}
              {stage.count && (
                <text
                  x={x2 + 15}
                  y={y1 + BAR_HEIGHT / 2}
                  textAnchor="start"
                  dominantBaseline="middle"
                  className="text-[11px] font-medium fill-slate-400"
                >
                  ({stage.count})
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
