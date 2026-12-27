import { randomBetween, type Random } from "~/lib/random";
import { BANNER_COLORS, loopOffset, type MotifProps } from "../motif";

const SIZE = 62;
const HALF_HEIGHT = SIZE / 2;

const SIDE = 3;
const SPACING = 1.3;
const MODULE_COUNT = 6;

/** Isometric grid cells, listed back to front. */
function placeModules(random: Random) {
  const cells = Array.from({ length: SIDE * SIDE }, (_, index) => ({
    column: (index % SIDE) * SPACING,
    row: Math.floor(index / SIDE) * SPACING,
    lift: randomBetween(random, 0, 22),
    rank: random(),
  }));

  return cells
    .sort((a, b) => a.rank - b.rank)
    .slice(0, MODULE_COUNT)
    .sort((a, b) => a.column + a.row - (b.column + b.row));
}

function toScreen(column: number, row: number) {
  return { x: 320 + (column - row) * SIZE, y: 84 + (column + row) * HALF_HEIGHT };
}

export default function ModulesMotif({ random }: MotifProps) {
  const { ink, base, bright, dim, spark } = BANNER_COLORS;
  const modules = placeModules(random);
  const highlighted = Math.floor(random() * MODULE_COUNT);
  const topFace = `M0,${-HALF_HEIGHT} L${SIZE},0 L0,${HALF_HEIGHT} L${-SIZE},0 Z`;

  return (
    <>
      <g stroke={bright} strokeOpacity={0.16} strokeWidth={1.5}>
        {Array.from({ length: 22 }, (_, index) => {
          const offset = (index - 9) * SIZE;
          return <path key={index} d={`M${offset},360 l720,-360 M${offset},0 l720,360`} />;
        })}
      </g>
      {modules.map(({ column, row }) => {
        const { x, y } = toScreen(column, row);
        return <path key={`${column}:${row}`} d={topFace} transform={`translate(${x} ${y + 86})`} fill={dim} />;
      })}
      {modules.map(({ column, row, lift }, index) => {
        const { x, y } = toScreen(column, row);
        const isHighlighted = index === highlighted;
        return (
          <g key={`${column}:${row}`} transform={`translate(${x} ${y - lift})`}>
            <g className="banner-float" style={loopOffset(index * 1.1)}>
              <path d={`M${-SIZE},0 L0,${HALF_HEIGHT} V${HALF_HEIGHT + 56} L${-SIZE},56 Z`} fill={base} />
              <path d={`M${SIZE},0 L0,${HALF_HEIGHT} V${HALF_HEIGHT + 56} L${SIZE},56 Z`} fill={base} />
              <path d={`M${SIZE},0 L0,${HALF_HEIGHT} V${HALF_HEIGHT + 56} L${SIZE},56 Z`} fill="#000" fillOpacity={0.35} />
              <path d={topFace} fill={isHighlighted ? spark : bright} />
              <ellipse rx={20} ry={10} fill={isHighlighted ? ink : base} />
              <ellipse cy={-7} rx={20} ry={10} fill={ink} />
            </g>
          </g>
        );
      })}
    </>
  );
}
