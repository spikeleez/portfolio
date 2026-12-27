import { BANNER_COLORS, type MotifProps } from "../motif";

const ROWS = 12;
const BYTES_PER_ROW = 24;
const BOLTS = [0, 60, 120, 180, 240, 300];

export default function VaultMotif({ random }: MotifProps) {
  const { ink, base, bright, dim, ground, spark } = BANNER_COLORS;
  const rows = Array.from({ length: ROWS }, () =>
    Array.from({ length: BYTES_PER_ROW }, () =>
      Math.floor(random() * 256)
        .toString(16)
        .padStart(2, "0")
        .toUpperCase(),
    ).join(" "),
  );

  return (
    <>
      <g fill={bright} fillOpacity={0.4} fontFamily="var(--font-mono)" fontSize={16}>
        {rows.map((row, index) => (
          <text key={index} x={index % 2 ? -14 : -30} y={24 + index * 30}>
            {row}
          </text>
        ))}
      </g>
      <g transform="translate(320 180)">
        <circle r={146} fill={ground} />
        <circle r={134} fill={dim} stroke={base} strokeWidth={14} />
        {BOLTS.map((angle) => (
          <circle key={angle} cy={-134} r={5} fill={ink} transform={`rotate(${angle})`} />
        ))}
        <circle r={108} fill="none" stroke={bright} strokeWidth={12} strokeDasharray="3 11.14" className="banner-spin" />
        <g className="banner-spin-reverse">
          <circle r={84} fill={base} />
          <path d="M0,-84 V-60 M72.7,42 L52,30 M-72.7,42 L-52,30" stroke={spark} strokeWidth={9} strokeLinecap="round" />
        </g>
        <circle r={50} fill={ground} />
        <path d="M0,-24 a13,13 0 0 1 7,24 L12,26 H-12 L-7,0 A13,13 0 0 1 0,-24 Z" fill={ink} />
      </g>
    </>
  );
}
