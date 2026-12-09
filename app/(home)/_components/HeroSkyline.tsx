import type { CSSProperties, ReactNode } from "react";

/** Evenly spaced rows of small rectangles: the windows or slots of a block. */
function grid(x: number, y: number, cols: number, rows: number, w: number, h: number, gapX: number, gapY: number) {
  const cells: ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      cells.push(<rect key={`${r}-${c}`} x={x + c * (w + gapX)} y={y + r * (h + gapY)} width={w} height={h} rx={1.5} />);
    }
  }
  return cells;
}

/** One piece of the skyline, rising into place after the ones before it. */
function Piece({ n, children }: { n: number; children: ReactNode }) {
  return (
    <g className="skyline__piece" style={{ "--n": n } as CSSProperties}>
      {children}
    </g>
  );
}

/**
 * A faint line drawing along the bottom of the hero: a skyline made of the
 * things StratEdge builds (server racks, a data centre, the cloud, a code
 * editor, a signal tower, a laptop, a dashboard, a phone), standing on a
 * circuit trace a signal runs along. Each piece rises in turn, as if being
 * built. Decorative.
 */
export function HeroSkyline() {
  return (
    <svg className="skyline" viewBox="0 0 1600 430" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {/* Server rack */}
      <Piece n={0}>
        <rect x={40} y={170} width={110} height={230} rx={4} />
        {grid(52, 184, 1, 8, 86, 18, 0, 8)}
        {Array.from({ length: 8 }, (_, i) => (
          <circle key={i} className="skyline__led" cx={128} cy={193 + i * 26} r={2.5} style={{ "--d": i } as CSSProperties} />
        ))}
      </Piece>

      {/* Data centre */}
      <Piece n={1}>
        <rect x={175} y={120} width={150} height={280} rx={3} />
        <path d="M250 120 V 80 M238 92 H 262" />
        {grid(190, 140, 5, 9, 18, 16, 8, 12)}
        <rect x={232} y={360} width={36} height={40} />
      </Piece>

      {/* Cloud, deploying down */}
      <Piece n={2}>
        <path d="M375 150 h150 a32 32 0 0 0 -8 -63 a46 46 0 0 0 -88 -16 a36 36 0 0 0 -54 79 z" />
        <path className="skyline__dash" d="M420 150 V 400 M470 150 V 190 M520 150 V 400" />
      </Piece>

      {/* Monitor with code */}
      <Piece n={3}>
        <rect x={445} y={195} width={260} height={165} rx={6} />
        <path d="M445 222 H 705 M560 360 L 552 400 M590 360 L 598 400 M530 400 H 620" />
        <circle cx={460} cy={209} r={3} />
        <circle cx={472} cy={209} r={3} />
        <circle cx={484} cy={209} r={3} />
        <path d="M465 242 H 545 M485 260 H 620 M485 278 H 585 M505 296 H 660 M505 314 H 600 M485 332 H 560 M465 348 H 520" />
      </Piece>

      {/* Signal tower */}
      <Piece n={4}>
        <path d="M745 400 L 770 120 L 795 400 M752 320 H 788 M758 240 H 782 M764 170 H 776 M752 320 L 782 240 M758 240 L 776 170" />
        <circle cx={770} cy={112} r={6} />
        <path className="skyline__wave" d="M748 96 a30 30 0 0 1 44 0 M736 82 a48 48 0 0 1 68 0" />
      </Piece>

      {/* Laptop */}
      <Piece n={5}>
        <rect x={845} y={262} width={190} height={124} rx={6} />
        <path d="M820 386 H 1060 L 1050 400 H 830 Z" />
        <rect x={865} y={282} width={70} height={46} rx={3} />
        <path d="M950 288 H 1015 M950 304 H 1000 M950 320 H 1010 M865 346 H 1015 M865 362 H 980" />
      </Piece>

      {/* Tall office */}
      <Piece n={6}>
        <rect x={1085} y={70} width={120} height={330} rx={3} />
        <path d="M1085 110 H 1205 M1145 70 V 40" />
        {grid(1100, 126, 4, 11, 16, 14, 10, 10)}
      </Piece>

      {/* Dashboard tablet */}
      <Piece n={7}>
        <rect x={1235} y={205} width={150} height={185} rx={8} />
        <path d="M1255 360 V 330 M1285 360 V 300 M1315 360 V 315 M1345 360 V 270 M1250 372 H 1370" />
        <path className="skyline__chart" d="M1252 290 L 1285 262 L 1315 274 L 1348 236 L 1368 244" />
      </Piece>

      {/* Phone */}
      <Piece n={8}>
        <rect x={1405} y={255} width={70} height={135} rx={10} />
        <path d="M1428 266 H 1452 M1418 290 H 1462 M1418 304 H 1450 M1418 318 H 1458" />
        <rect x={1418} y={334} width={44} height={36} rx={3} />
      </Piece>

      {/* Server rack */}
      <Piece n={9}>
        <rect x={1500} y={150} width={80} height={250} rx={4} />
        {grid(1510, 164, 1, 9, 60, 16, 0, 9)}
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} className="skyline__led" cx={1562} cy={172 + i * 25} r={2.5} style={{ "--d": i + 3 } as CSSProperties} />
        ))}
      </Piece>

      {/* The ground: a circuit trace with a signal running along it. */}
      <path d="M0 400 H 1600" />
      <path d="M0 414 H 300 L 312 402 H 360 M520 400 L 534 414 H 980 L 994 402 M1205 400 L 1219 414 H 1600" />
      <path className="skyline__signal" d="M0 414 H 300 L 312 402 H 360 M520 400 L 534 414 H 980 L 994 402 M1205 400 L 1219 414 H 1600" pathLength={1} />
    </svg>
  );
}
