"use client";

export interface ChartSeries {
  label: string;
  color: string;
  points: { x: number; y: number }[];
}

/**
 * Minimal dependency-free SVG line chart. X values are months; Y values are
 * currency amounts. All series share one scale.
 */
export function LineChart({
  series,
  height = 200,
  formatY,
  formatX,
}: {
  series: ChartSeries[];
  height?: number;
  formatY: (v: number) => string;
  formatX: (v: number) => string;
}) {
  const width = 720;
  const pad = { top: 12, right: 40, bottom: 24, left: 64 };

  const allPoints = series.flatMap((s) => s.points);
  if (allPoints.length === 0) return null;

  const xMin = Math.min(...allPoints.map((p) => p.x));
  const xMax = Math.max(...allPoints.map((p) => p.x));
  let yMin = Math.min(...allPoints.map((p) => p.y), 0);
  let yMax = Math.max(...allPoints.map((p) => p.y));
  if (yMin === yMax) {
    yMin -= 1;
    yMax += 1;
  }
  const ySpan = yMax - yMin;
  yMax += ySpan * 0.06;
  yMin -= ySpan * 0.06;

  const toX = (x: number) =>
    pad.left + ((x - xMin) / Math.max(xMax - xMin, 1)) * (width - pad.left - pad.right);
  const toY = (y: number) =>
    pad.top + (1 - (y - yMin) / (yMax - yMin)) * (height - pad.top - pad.bottom);

  const yTicks = [yMin + (yMax - yMin) * 0.1, (yMin + yMax) / 2, yMax - (yMax - yMin) * 0.1];
  const xTickCount = Math.min(6, xMax - xMin);
  const xTicks = Array.from({ length: xTickCount + 1 }, (_, i) =>
    Math.round(xMin + ((xMax - xMin) * i) / Math.max(xTickCount, 1)),
  );

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full"
      role="img"
      aria-label="Line chart"
    >
      {yTicks.map((t) => (
        <g key={t}>
          <line
            x1={pad.left}
            x2={width - pad.right}
            y1={toY(t)}
            y2={toY(t)}
            stroke="#27272a"
            strokeDasharray="3 4"
          />
          <text
            x={pad.left - 8}
            y={toY(t) + 3.5}
            textAnchor="end"
            fontSize="10"
            fill="#71717a"
          >
            {formatY(t)}
          </text>
        </g>
      ))}
      {yMin < 0 && yMax > 0 && (
        <line
          x1={pad.left}
          x2={width - pad.right}
          y1={toY(0)}
          y2={toY(0)}
          stroke="#52525b"
        />
      )}
      {xTicks.map((t) => (
        <text
          key={t}
          x={toX(t)}
          y={height - 6}
          textAnchor="middle"
          fontSize="10"
          fill="#71717a"
        >
          {formatX(t)}
        </text>
      ))}
      {series.map((s) => (
        <polyline
          key={s.label}
          fill="none"
          stroke={s.color}
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          points={s.points.map((p) => `${toX(p.x)},${toY(p.y)}`).join(" ")}
        />
      ))}
    </svg>
  );
}
