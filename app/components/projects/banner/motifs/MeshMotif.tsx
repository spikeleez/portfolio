import { randomBetween } from "~/lib/random";
import { BANNER_COLORS, loopOffset, type MotifProps } from "../motif";

interface Vertex {
  x: number;
  y: number;
  height: number;
}

const COLUMNS = 10;
const ROWS = 6;
const CELL = 80;
const JITTER = 24;

export default function MeshMotif({ random }: MotifProps) {
  const { ink, base, bright, spark } = BANNER_COLORS;
  const vertices: Vertex[] = Array.from({ length: (COLUMNS + 1) * (ROWS + 1) }, (_, index) => ({
    x: (index % (COLUMNS + 1)) * CELL - CELL + randomBetween(random, -JITTER, JITTER),
    y: Math.floor(index / (COLUMNS + 1)) * CELL - CELL / 2 + randomBetween(random, -JITTER, JITTER),
    height: random(),
  }));

  const triangles = Array.from({ length: COLUMNS * ROWS }, (_, index) => {
    const topLeft = Math.floor(index / COLUMNS) * (COLUMNS + 1) + (index % COLUMNS);
    const bottomLeft = topLeft + COLUMNS + 1;
    return [
      [topLeft, topLeft + 1, bottomLeft],
      [topLeft + 1, bottomLeft + 1, bottomLeft],
    ];
  }).flat();

  return (
    <>
      {triangles.map((corners, index) => {
        const [a, b, c] = corners.map((corner) => vertices[corner]);
        const light = Math.round(((a.height + b.height + c.height) / 3) * 100) / 100;
        const isLit = index % 6 === 0;

        return (
          <g key={index}>
            <polygon
              points={`${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y}`}
              fill={base}
              fillOpacity={0.15 + light * 0.85}
              stroke={bright}
              strokeOpacity={0.55}
              strokeLinejoin="round"
            />
            {isLit && (
              <polygon
                points={`${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y}`}
                fill={bright}
                className="banner-glint"
                style={loopOffset(index * 0.37)}
              />
            )}
          </g>
        );
      })}
      {vertices.map(({ x, y, height }, index) => (
        <circle key={index} cx={x} cy={y} r={height > 0.8 ? 5 : 2.5} fill={height > 0.8 ? spark : ink} />
      ))}
    </>
  );
}
