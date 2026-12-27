import { randomBetween } from "~/lib/random";
import { BANNER_COLORS, loopOffset, travelAlong, type MotifProps } from "../motif";

const LINE_Y = 136;
const LINE_PATH = `M-20,${LINE_Y} H660`;
const PACKETS = 5;

const STAGES = [
  { x: 104, glyph: "M-16,-10 L-4,0 L-16,10 M2,12 H16" },
  { x: 248, glyph: "M0,-18 L16,-9 V9 L0,18 L-16,9 V-9 Z M-16,-9 L0,0 L16,-9 M0,0 V18" },
  { x: 392, glyph: "M-15,1 L-4,12 L16,-11" },
  { x: 536, glyph: "M0,16 V-14 M-13,-2 L0,-15 L13,-2" },
];

export default function PipelineMotif({ random }: MotifProps) {
  const { ink, base, bright, dim, spark, ground } = BANNER_COLORS;
  const logLines = Array.from({ length: 6 }, () => ({
    indent: random() > 0.6 ? 24 : 0,
    width: randomBetween(random, 120, 420),
    isWarm: random() > 0.75,
  }));

  return (
    <>
      <path d={LINE_PATH} stroke={dim} strokeWidth={26} />
      <path d={LINE_PATH} stroke={bright} strokeWidth={3} strokeDasharray="10 12" className="banner-flow" />
      {Array.from({ length: PACKETS }, (_, index) => (
        <rect
          key={index}
          x={-9}
          y={-9}
          width={18}
          height={18}
          rx={4}
          fill={spark}
          className="banner-travel"
          style={travelAlong(LINE_PATH, (index + 0.5) / PACKETS, 12)}
        />
      ))}
      {STAGES.map(({ x, glyph }, index) => (
        <g key={x} transform={`translate(${x} ${LINE_Y})`}>
          <rect x={-46} y={-46} width={92} height={92} rx={18} fill={ground} />
          <rect x={-40} y={-40} width={80} height={80} rx={14} fill={base} />
          <rect x={-40} y={-40} width={80} height={80} rx={14} fill={bright} className="banner-glint" style={loopOffset(6 - index * 1.5)} />
          <path d={glyph} fill="none" stroke={ink} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <g transform="translate(64 226)">
        <rect width={512} height={170} rx={12} fill={ground} fillOpacity={0.75} />
        {logLines.map(({ indent, width, isWarm }, index) => (
          <rect
            key={index}
            x={24 + indent}
            y={22 + index * 21}
            width={width}
            height={8}
            rx={4}
            fill={isWarm ? spark : bright}
            fillOpacity={0.75}
          />
        ))}
      </g>
    </>
  );
}
