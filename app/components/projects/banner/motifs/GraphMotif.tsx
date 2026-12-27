import { randomBetween } from "~/lib/random";
import { BANNER_COLORS, travelAlong, type MotifProps } from "../motif";

interface GraphNode {
  x: number;
  y: number;
  width: number;
  pins: number;
}

const HEADER_HEIGHT = 24;
const PIN_STEP = 20;

/** Rows of a node graph from left to right; the seed moves and resizes them. */
const SLOTS = [
  { x: 30, y: 50 },
  { x: 46, y: 210 },
  { x: 250, y: 110 },
  { x: 460, y: 36 },
  { x: 470, y: 206 },
];

const LINKS = [
  [0, 2],
  [1, 2],
  [2, 3],
  [2, 4],
];

const pinY = (node: GraphNode, pin: number) => node.y + HEADER_HEIGHT + 18 + pin * PIN_STEP;

export default function GraphMotif({ random }: MotifProps) {
  const { ink, base, bright, dim, spark } = BANNER_COLORS;
  const nodes: GraphNode[] = SLOTS.map(({ x, y }) => ({
    x: x + randomBetween(random, -16, 16),
    y: y + randomBetween(random, -18, 18),
    width: randomBetween(random, 126, 154),
    pins: 2 + Math.floor(random() * 3),
  }));

  const wires = LINKS.map(([from, to], index) => {
    const source = nodes[from];
    const target = nodes[to];
    const x1 = source.x + source.width - 14;
    const y1 = pinY(source, index % 2);
    const x2 = target.x + 14;
    const y2 = pinY(target, index % 2);
    return `M${x1},${y1} C${x1 + 90},${y1} ${x2 - 90},${y2} ${x2},${y2}`;
  });

  return (
    <>
      <g fill={ink} fillOpacity={0.14}>
        {Array.from({ length: 16 * 9 }, (_, index) => (
          <circle key={index} cx={20 + (index % 16) * 40} cy={20 + Math.floor(index / 16) * 40} r={1.8} />
        ))}
      </g>
      {nodes.map((node, index) => (
        <g key={index} transform={`translate(${node.x} ${node.y})`}>
          <rect width={node.width} height={HEADER_HEIGHT + 20 + node.pins * PIN_STEP} rx={12} fill={dim} stroke={bright} strokeOpacity={0.5} strokeWidth={2} />
          <path d={`M0,${HEADER_HEIGHT} V12 a12,12 0 0 1 12,-12 H${node.width - 12} a12,12 0 0 1 12,12 V${HEADER_HEIGHT} Z`} fill={base} />
          <rect x={12} y={9} width={node.width * 0.45} height={7} rx={3.5} fill={ink} />
          {Array.from({ length: node.pins }, (_, pin) => (
            <g key={pin} transform={`translate(0 ${HEADER_HEIGHT + 18 + pin * PIN_STEP})`} fill={bright}>
              <circle cx={14} r={5} />
              <circle cx={node.width - 14} r={5} />
              <rect x={26} y={-3} width={node.width * 0.26} height={6} rx={3} fill={ink} fillOpacity={0.4} />
            </g>
          ))}
        </g>
      ))}
      {wires.map((wire, index) => (
        <g key={wire}>
          <path d={wire} fill="none" stroke={index % 2 ? spark : ink} strokeWidth={4} strokeLinecap="round" />
          <circle
            r={7}
            fill={index % 2 ? ink : spark}
            className="banner-travel"
            style={travelAlong(wire, randomBetween(random, 0.2, 0.8), 3.5)}
          />
        </g>
      ))}
    </>
  );
}
