import { pickRandom, type Random } from "~/lib/random";
import { BANNER_COLORS, loopOffset, type MotifProps } from "../motif";

interface Item {
  column: number;
  row: number;
  width: number;
  height: number;
}

const COLUMNS = 13;
const ROWS = 9;
const CELL = 58;
const GAP = 6;
const ITEM_ATTEMPTS = 60;
const SHAPES = [
  [1, 1],
  [2, 1],
  [1, 2],
  [2, 2],
  [3, 1],
] as const;

function packItems(random: Random): Item[] {
  const taken = new Set<string>();
  const items: Item[] = [];

  for (let attempt = 0; attempt < ITEM_ATTEMPTS; attempt++) {
    const [width, height] = pickRandom(random, SHAPES);
    const column = Math.floor(random() * (COLUMNS - width + 1));
    const row = Math.floor(random() * (ROWS - height + 1));
    const cells = Array.from(
      { length: width * height },
      (_, index) => `${column + (index % width)}:${row + Math.floor(index / width)}`,
    );

    if (cells.some((cell) => taken.has(cell))) continue;
    cells.forEach((cell) => taken.add(cell));
    items.push({ column, row, width, height });
  }

  return items;
}

const toPixels = (cells: number) => cells * CELL + (cells - 1) * GAP;

export default function InventoryMotif({ random }: MotifProps) {
  const { ink, base, bright, ground, spark } = BANNER_COLORS;
  const items = packItems(random);
  const fills = [base, bright, base, spark, base, ink];

  return (
    <g transform="translate(-95 -60) rotate(-9 415 240)">
      {Array.from({ length: COLUMNS * ROWS }, (_, index) => (
        <rect
          key={index}
          x={(index % COLUMNS) * (CELL + GAP)}
          y={Math.floor(index / COLUMNS) * (CELL + GAP)}
          width={CELL}
          height={CELL}
          rx={8}
          fill={ink}
          fillOpacity={0.05}
          stroke={ink}
          strokeOpacity={0.14}
        />
      ))}
      {items.map(({ column, row, width, height }, index) => {
        const w = toPixels(width);
        const h = toPixels(height);
        const fill = fills[index % fills.length];
        const glyph = fill === base ? ink : ground;
        const size = Math.min(w, h, CELL * 1.5) * 0.24;

        return (
          <g key={index} transform={`translate(${column * (CELL + GAP)} ${row * (CELL + GAP)})`}>
            <g className={index % 3 === 0 ? "banner-float" : undefined} style={loopOffset(index % 6)}>
              <rect width={w} height={h} rx={8} fill={fill} />
              <g transform={`translate(${w / 2} ${h / 2})`} fill={glyph} fillOpacity={0.85}>
                {width > height && <rect x={-w * 0.32} y={-size * 0.35} width={w * 0.64} height={size * 0.7} rx={size * 0.35} />}
                {width < height && <rect x={-size * 0.35} y={-h * 0.32} width={size * 0.7} height={h * 0.64} rx={size * 0.35} />}
                {width === height && <rect x={-size} y={-size} width={size * 2} height={size * 2} rx={4} transform="rotate(45)" />}
              </g>
            </g>
          </g>
        );
      })}
    </g>
  );
}
