import { randomBetween } from "~/lib/random";
import { BANNER_COLORS, loopOffset, travelAlong, type MotifProps } from "../motif";

const CLIENT_COUNT = 7;
const CENTER = { x: 320, y: 180 };

export default function NetworkMotif({ random }: MotifProps) {
  const { ink, base, bright, dim, spark } = BANNER_COLORS;
  const rotation = random() * Math.PI;
  const clients = Array.from({ length: CLIENT_COUNT }, (_, index) => {
    const angle = rotation + (index / CLIENT_COUNT) * Math.PI * 2;
    const distance = randomBetween(random, 0.85, 1.1);
    return {
      x: Math.round(CENTER.x + Math.cos(angle) * 240 * distance),
      y: Math.round(CENTER.y + Math.sin(angle) * 125 * distance),
    };
  });

  return (
    <>
      {[70, 120, 180, 250].map((r) => (
        <circle key={r} cx={CENTER.x} cy={CENTER.y} r={r} fill={base} fillOpacity={0.12} />
      ))}
      {clients.map(({ x, y }, index) => {
        const link = `M${CENTER.x},${CENTER.y} L${x},${y}`;
        return (
          <g key={index}>
            <path d={link} stroke={bright} strokeWidth={3} strokeDasharray="8 10" className="banner-flow" />
            <circle
              r={7}
              fill={spark}
              className="banner-travel"
              style={travelAlong(link, randomBetween(random, 0.2, 0.9), 4)}
            />
            <circle cx={x} cy={y} r={26} fill={dim} stroke={bright} strokeWidth={4} />
            <circle cx={x} cy={y} r={9} fill={ink} className="banner-pulse" style={loopOffset(index * 0.6)} />
          </g>
        );
      })}
      <g transform={`translate(${CENTER.x} ${CENTER.y})`}>
        <rect x={-46} y={-52} width={92} height={104} rx={14} fill={base} stroke={bright} strokeWidth={4} />
        {[-32, -4, 24].map((y) => (
          <g key={y}>
            <rect x={-32} y={y - 6} width={44} height={12} rx={6} fill={ink} fillOpacity={0.85} />
            <circle cx={26} cy={y} r={6} fill={spark} className="banner-pulse" style={loopOffset(y / 10 + 4)} />
          </g>
        ))}
      </g>
    </>
  );
}
