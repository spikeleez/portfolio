import { randomBetween } from "~/lib/random";
import { BANNER_COLORS, BANNER_HEIGHT, BANNER_WIDTH, loopOffset, travelAlong, type MotifProps } from "../motif";

const ORBITS = [
  { rx: 122, ry: 62, planet: 7, duration: 14 },
  { rx: 196, ry: 98, planet: 12, duration: 24 },
  { rx: 286, ry: 142, planet: 9, duration: 38 },
];

const RAY_COUNT = 18;
const STAR_COLOR = "#f7b84b";

function ellipsePath(rx: number, ry: number): string {
  return `M${-rx},0 A${rx},${ry} 0 1,1 ${rx},0 A${rx},${ry} 0 1,1 ${-rx},0`;
}

export default function StarMotif({ random }: MotifProps) {
  const { ink, base, bright, spark } = BANNER_COLORS;
  const backdrop = Array.from({ length: 56 }, (_, index) => ({
    x: randomBetween(random, 0, BANNER_WIDTH),
    y: randomBetween(random, 0, BANNER_HEIGHT),
    r: randomBetween(random, 0.8, 2.2),
    isTwinkling: index % 4 === 0,
  }));
  const planetColors = [ink, bright, spark];

  return (
    <>
      {backdrop.map(({ x, y, r, isTwinkling }, index) => (
        <circle
          key={index}
          cx={x}
          cy={y}
          r={r}
          fill={ink}
          opacity={0.6}
          className={isTwinkling ? "banner-pulse" : undefined}
          style={isTwinkling ? loopOffset(index % 5) : undefined}
        />
      ))}
      <g transform="translate(326 182) rotate(-14) scale(1.12)">
        {ORBITS.map(({ rx, ry }) => (
          <ellipse key={rx} rx={rx} ry={ry} fill="none" stroke={bright} strokeOpacity={0.4} strokeWidth={1.5} />
        ))}
        <g className="banner-spin">
          <circle r={58} fill="none" />
          {Array.from({ length: RAY_COUNT }, (_, index) => (
            <path
              key={index}
              d={index % 2 ? "M-4,-40 L0,-52 L4,-40 Z" : "M-5,-40 L0,-58 L5,-40 Z"}
              fill={STAR_COLOR}
              transform={`rotate(${(360 / RAY_COUNT) * index})`}
            />
          ))}
        </g>
        <circle r={43} fill={base} />
        <circle r={33} fill={STAR_COLOR} />
        <circle r={20} fill={ink} className="banner-pulse" />
        {ORBITS.map(({ rx, ry, planet, duration }, index) => (
          <circle
            key={rx}
            r={planet}
            fill={planetColors[index]}
            className="banner-travel"
            style={travelAlong(ellipsePath(rx, ry), randomBetween(random, 0.1, 0.9), duration)}
          />
        ))}
      </g>
    </>
  );
}
