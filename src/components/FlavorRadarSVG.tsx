import React from 'react';

export interface RadarAxis {
  label: string;
  value: number; // 0 to 10
}

interface FlavorRadarSVGProps {
  axes: RadarAxis[];
  size?: number;
  accentColor?: string;
}

export const FlavorRadarSVG: React.FC<FlavorRadarSVGProps> = ({
  axes,
  size = 220,
  accentColor = '#D97706',
}) => {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.34;
  const total = axes.length;

  const getPoint = (index: number, val: number) => {
    const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
    const r = (Math.max(0, Math.min(10, val)) / 10) * radius;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const levels = [2.5, 5, 7.5, 10];

  const dataPoints = axes.map((axis, i) => getPoint(i, axis.value));
  const polygonStr = dataPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="mx-auto select-none overflow-visible"
      role="img"
      aria-label="風味感官分析圖"
    >
      {/* Concentric web rings */}
      {levels.map((lvl) => {
        const ringPts = axes
          .map((_, i) => {
            const p = getPoint(i, lvl);
            return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          })
          .join(' ');
        return (
          <polygon
            key={lvl}
            points={ringPts}
            fill="none"
            stroke="#E7E5E4"
            strokeWidth="1"
          />
        );
      })}

      {/* Radial axis spokes */}
      {axes.map((_, i) => {
        const outer = getPoint(i, 10);
        return (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={outer.x}
            y2={outer.y}
            stroke="#E7E5E4"
            strokeWidth="1"
          />
        );
      })}

      {/* Filled sensory polygon */}
      <polygon
        points={polygonStr}
        fill={accentColor}
        fillOpacity="0.22"
        stroke={accentColor}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Data vertices */}
      {dataPoints.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="3.5"
          fill="#FFFFFF"
          stroke={accentColor}
          strokeWidth="2"
        />
      ))}

      {/* Axis labels */}
      {axes.map((axis, i) => {
        const angle = (Math.PI * 2 * i) / total - Math.PI / 2;
        const labelR = radius + 22;
        const lx = cx + labelR * Math.cos(angle);
        const ly = cy + labelR * Math.sin(angle);
        return (
          <g key={axis.label}>
            <text
              x={lx}
              y={ly}
              textAnchor="middle"
              dominantBaseline="central"
              className="fill-stone-600 text-[11px] font-semibold"
            >
              {axis.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
