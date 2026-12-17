import type { TransmissionLine, Zone } from '../../engine/types';

interface GridMapProps {
  readonly zones: readonly Zone[];
  readonly lines: readonly TransmissionLine[];
}

const VIEW_WIDTH = 800;
const VIEW_HEIGHT = 500;
const NODE_RADIUS = 44;

export function GridMap({ zones, lines }: GridMapProps) {
  const zonesById = new Map(zones.map((zone) => [zone.id, zone]));

  return (
    <svg
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      className="h-full max-h-full w-full max-w-4xl"
      role="img"
      aria-label="Grid map of zones and transmission lines"
    >
      <g>
        {lines.map((line) => {
          const from = zonesById.get(line.from);
          const to = zonesById.get(line.to);
          if (!from || !to) return null;
          const midX = (from.position.x + to.position.x) / 2;
          const midY = (from.position.y + to.position.y) / 2;
          return (
            <g key={line.id}>
              <line
                x1={from.position.x}
                y1={from.position.y}
                x2={to.position.x}
                y2={to.position.y}
                className="stroke-slate-500"
                strokeWidth={3}
              />
              <text
                x={midX}
                y={midY - 8}
                textAnchor="middle"
                className="fill-slate-400 text-xs"
              >
                {line.capacityMW} MW
              </text>
            </g>
          );
        })}
      </g>

      <g>
        {zones.map((zone) => (
          <g key={zone.id} transform={`translate(${zone.position.x} ${zone.position.y})`}>
            <circle r={NODE_RADIUS} className="fill-slate-800 stroke-sky-400" strokeWidth={3} />
            <text textAnchor="middle" dominantBaseline="central" className="fill-slate-100 text-sm font-semibold">
              {zone.name}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
