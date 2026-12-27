import { randomBetween } from "~/lib/random";
import { BANNER_COLORS, loopOffset, type MotifProps } from "../motif";

const BAR_COUNT = 12;
const BAR_STEP = 54;
const BASELINE = 360;

export default function ChartMotif({ random }: MotifProps) {
  const { ink, base, bright, ground, spark } = BANNER_COLORS;
  const bars = Array.from({ length: BAR_COUNT }, (_, index) => ({
    x: index * BAR_STEP + 4,
    height: Math.round(60 + index * 13 + randomBetween(random, -28, 34)),
  }));
  const points = bars.map(({ x, height }) => ({ x: x + 21, y: BASELINE - height - 52 }));
  const line = points.map(({ x, y }, index) => `${index ? "L" : "M"}${x},${y}`).join(" ");
  const last = points[points.length - 1];

  return (
    <>
      <g stroke={ink} strokeOpacity={0.12} strokeDasharray="4 8">
        {[72, 144, 216, 288].map((y) => (
          <path key={y} d={`M0,${y} H640`} />
        ))}
      </g>
      <path d={`${line} V${BASELINE} H${points[0].x} Z`} fill={bright} fillOpacity={0.12} />
      {bars.map(({ x, height }, index) => (
        <rect
          key={x}
          x={x}
          y={BASELINE - height}
          width={42}
          height={height + 12}
          rx={6}
          fill={index % 4 === 3 ? bright : base}
          className="banner-rise"
          style={loopOffset(index * 0.45)}
        />
      ))}
      <path d={line} fill="none" stroke={spark} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
      {points.map(({ x, y }) => (
        <circle key={x} cx={x} cy={y} r={6} fill={ground} stroke={spark} strokeWidth={4} />
      ))}
      <circle cx={last.x} cy={last.y} r={18} fill="none" stroke={spark} strokeWidth={3} className="banner-ping" />
    </>
  );
}
