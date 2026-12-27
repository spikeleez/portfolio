import { BANNER_COLORS, loopOffset, type MotifProps } from "../motif";

const STROKES = [
  "M54,150 C80,70 120,70 132,120 S178,190 214,112 S268,60 300,104",
  "M70,206 C120,186 200,222 292,184",
];
const PARTICIPANTS = 4;

export default function ScreenShareMotif({ random }: MotifProps) {
  const { ink, base, bright, dim, ground, spark } = BANNER_COLORS;
  const speaker = Math.floor(random() * PARTICIPANTS);

  return (
    <>
      {[120, 190, 260, 330].map((r, index) => (
        <circle
          key={r}
          cx={250}
          cy={180}
          r={r}
          fill="none"
          stroke={bright}
          strokeWidth={2}
          strokeOpacity={0.3}
          className="banner-pulse"
          style={loopOffset(4 - index)}
        />
      ))}
      <g transform="translate(72 46)">
        <rect width={356} height={264} rx={14} fill={base} />
        <rect x={6} y={34} width={344} height={224} rx={9} fill={ground} />
        {[20, 38, 56].map((x) => (
          <circle key={x} cx={x} cy={18} r={5} fill={ink} fillOpacity={0.8} />
        ))}
        <g fill="none" strokeWidth={7} strokeLinecap="round">
          <path d={STROKES[0]} pathLength={1} stroke={spark} className="banner-draw" />
          <path d={STROKES[1]} pathLength={1} stroke={bright} className="banner-draw" style={loopOffset(3)} />
        </g>
        <path d="M300,104 l4,30 l8,-9 l12,1 Z" fill={ink} stroke={ground} strokeWidth={2} />
      </g>
      {Array.from({ length: PARTICIPANTS }, (_, index) => (
        <g key={index} transform={`translate(452 ${46 + index * 68})`}>
          <rect width={116} height={60} rx={10} fill={dim} />
          <circle cx={58} cy={24} r={10} fill={bright} />
          <path d="M38,54 a20,16 0 0 1 40,0 Z" fill={bright} />
          {index === speaker && (
            <rect width={116} height={60} rx={10} fill="none" stroke={spark} strokeWidth={4} className="banner-pulse" />
          )}
        </g>
      ))}
    </>
  );
}
