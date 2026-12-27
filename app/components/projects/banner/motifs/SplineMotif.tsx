import { randomBetween } from "~/lib/random";
import { BANNER_COLORS, travelAlong, type MotifProps } from "../motif";

const CAR_COUNT = 5;
const CAR_SPACING = 0.062;
const LAP_SECONDS = 16;

export default function SplineMotif({ random }: MotifProps) {
  const { ink, base, bright, dim, spark } = BANNER_COLORS;
  const rise = randomBetween(random, 50, 90);
  const start = { x: 120, y: 236 };
  const middle = { x: 330, y: 190 };
  const end = { x: 545, y: 150 };
  const track = `M-60,320 C20,340 ${start.x - 35},${start.y + rise} ${start.x},${start.y} C190,${start.y - rise * 2} 260,${rise} ${middle.x},${middle.y} C400,320 470,320 ${end.x},${end.y} C580,70 640,40 720,40`;
  const handles = [
    { point: start, x: 35, y: -rise },
    { point: middle, x: 40, y: 72 },
    { point: end, x: 24, y: -54 },
  ];

  return (
    <>
      <g stroke={ink} strokeOpacity={0.08}>
        {Array.from({ length: 17 }, (_, index) => (
          <path key={index} d={`M${index * 40},0 V360 M0,${index * 40} H640`} />
        ))}
      </g>
      <g fill="none">
        <path d={track} stroke={dim} strokeWidth={46} />
        <path d={track} stroke={base} strokeWidth={34} strokeDasharray="5 13" />
        <path d={track} stroke={bright} strokeWidth={4} />
      </g>
      {Array.from({ length: CAR_COUNT }, (_, index) => {
        const isEngine = index === CAR_COUNT - 1;
        return (
          <g
            key={index}
            className="banner-travel"
            style={travelAlong(track, 0.34 + index * CAR_SPACING, LAP_SECONDS)}
          >
            <rect x={-22} y={-17} width={44} height={34} rx={7} fill={isEngine ? spark : ink} />
            <rect x={isEngine ? 2 : -13} y={-10} width={isEngine ? 12 : 26} height={20} rx={4} fill={base} />
          </g>
        );
      })}
      {handles.map(({ point, x, y }) => (
        <g key={point.x} transform={`translate(${point.x} ${point.y})`} stroke={spark} strokeWidth={2}>
          <path d={`M${-x},${-y} L${x},${y}`} />
          <circle cx={x} cy={y} r={6} fill={spark} />
          <circle cx={-x} cy={-y} r={6} fill={spark} />
          <rect x={-8} y={-8} width={16} height={16} fill="var(--color-ground-deep)" transform="rotate(45)" />
        </g>
      ))}
    </>
  );
}
