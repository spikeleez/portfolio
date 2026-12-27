import { randomBetween } from "~/lib/random";
import { BANNER_COLORS, loopOffset, travelAlong, type MotifProps } from "../motif";

const TILE = 32;
const GROUND_Y = 296;
const JUMP_PATH =
  "M80,280 Q135,130 190,216 Q250,90 330,152 Q400,40 480,216 Q530,130 600,280 Q340,280 80,280";

const PLATFORMS = [
  { x: 158, y: 232, tiles: 2 },
  { x: 282, y: 168, tiles: 3 },
  { x: 448, y: 232, tiles: 2 },
];

const COINS = [
  { x: 135, y: 150 },
  { x: 254, y: 108 },
  { x: 402, y: 84 },
  { x: 534, y: 150 },
];

export default function PlatformerMotif({ random }: MotifProps) {
  const { ink, base, bright, dim, ground, spark } = BANNER_COLORS;
  const hills = Array.from({ length: 6 }, (_, index) => ({
    x: index * 130 - 20,
    r: randomBetween(random, 70, 130),
  }));

  const renderTile = (x: number, y: number) => (
    <g key={`${x}:${y}`} transform={`translate(${x} ${y})`}>
      <rect width={TILE - 2} height={TILE - 2} rx={3} fill={base} />
      <rect width={TILE - 2} height={8} rx={3} fill={bright} />
    </g>
  );

  return (
    <>
      <circle cx={520} cy={78} r={38} fill={ink} fillOpacity={0.14} />
      {hills.map(({ x, r }) => (
        <circle key={x} cx={x} cy={GROUND_Y + 30} r={r} fill={dim} />
      ))}
      {Array.from({ length: 20 }, (_, index) => renderTile(index * TILE, GROUND_Y))}
      <rect y={GROUND_Y + TILE - 2} width={640} height={60} fill={base} fillOpacity={0.6} />
      {PLATFORMS.map(({ x, y, tiles }) =>
        Array.from({ length: tiles }, (_, index) => renderTile(x + index * TILE, y)),
      )}
      <path
        d={JUMP_PATH.slice(0, JUMP_PATH.lastIndexOf("Q"))}
        fill="none"
        stroke={ink}
        strokeOpacity={0.5}
        strokeWidth={2.5}
        strokeDasharray="2 10"
        strokeLinecap="round"
      />
      {COINS.map(({ x, y }, index) => (
        <g key={x} className="banner-float" style={loopOffset(index * 0.8)}>
          <circle cx={x} cy={y - 26} r={11} fill={spark} />
          <rect x={x - 2} y={y - 32} width={4} height={12} rx={2} fill={ground} fillOpacity={0.5} />
        </g>
      ))}
      <g className="banner-travel banner-upright" style={travelAlong(JUMP_PATH, 0.36, 9)}>
        <rect x={-15} y={-18} width={30} height={32} rx={6} fill={ink} />
        <rect x={0} y={-9} width={4} height={9} rx={2} fill={ground} />
        <rect x={8} y={-9} width={4} height={9} rx={2} fill={ground} />
      </g>
    </>
  );
}
