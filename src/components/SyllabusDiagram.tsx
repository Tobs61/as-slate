import { ReactNode } from 'react';

interface DiagramSpec {
  title: string;
  caption: string;
  render: () => ReactNode;
}

function plotPath(
  fn: (x: number) => number | null,
  xMin: number,
  xMax: number,
  toSvgX: (x: number) => number,
  toSvgY: (y: number) => number,
  steps = 120
): string {
  const segments: string[] = [];
  let open = false;
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    const y = fn(x);
    if (y === null || !Number.isFinite(y)) {
      open = false;
      continue;
    }
    const sx = toSvgX(x).toFixed(2);
    const sy = toSvgY(y).toFixed(2);
    if (!open) {
      segments.push(`M ${sx} ${sy}`);
      open = true;
    } else {
      segments.push(`L ${sx} ${sy}`);
    }
  }
  return segments.join(' ');
}

function SvgGrid({
  w = 560,
  h = 240,
  xAxisY,
  yAxisX,
  step = 32,
}: {
  w?: number;
  h?: number;
  xAxisY?: number;
  yAxisX?: number;
  step?: number;
}) {
  const vx: number[] = [];
  const hy: number[] = [];
  const originX = yAxisX ?? w / 2;
  const originY = xAxisY ?? h / 2;
  for (let x = originX % step; x < w; x += step) vx.push(x);
  for (let y = originY % step; y < h; y += step) hy.push(y);

  return (
    <g>
      {vx.map((x) => (
        <line
          key={`vx-${x}`}
          x1={x}
          y1={12}
          x2={x}
          y2={h - 12}
          stroke="#1f1f1f"
          strokeWidth={1}
        />
      ))}
      {hy.map((y) => (
        <line
          key={`hy-${y}`}
          x1={16}
          y1={y}
          x2={w - 16}
          y2={y}
          stroke="#1f1f1f"
          strokeWidth={1}
        />
      ))}
      {xAxisY !== undefined && (
        <g>
          <line
            x1={20}
            y1={xAxisY}
            x2={w - 20}
            y2={xAxisY}
            stroke="#525252"
            strokeWidth={1.25}
          />
          <polygon
            points={`${w - 18},${xAxisY} ${w - 25},${xAxisY - 3.5} ${w - 25},${xAxisY + 3.5}`}
            fill="#525252"
          />
        </g>
      )}
      {yAxisX !== undefined && (
        <g>
          <line
            x1={yAxisX}
            y1={16}
            x2={yAxisX}
            y2={h - 14}
            stroke="#525252"
            strokeWidth={1.25}
          />
          <polygon
            points={`${yAxisX},14 ${yAxisX - 3.5},21 ${yAxisX + 3.5},21`}
            fill="#525252"
          />
        </g>
      )}
    </g>
  );
}

const PROJECTILE_DIAGRAM: DiagramSpec = {
  title: 'Projectile Motion Components & Symmetry',
  caption:
    'Horizontal velocity ux remains constant while vertical velocity uy decreases linearly under gravity g until vy = 0 at maximum height H.',
  render: () => {
    const startX = 68;
    const groundY = 196;
    const endX = 480;
    const apexX = (startX + endX) / 2;
    const apexY = 56;
    const path = `M ${startX} ${groundY} Q ${apexX} ${2 * apexY - groundY} ${endX} ${groundY}`;

    return (
      <svg
        viewBox="0 0 560 240"
        className="w-full h-auto"
        role="img"
        aria-label="Parabolic projectile motion trajectory diagram"
      >
        <SvgGrid xAxisY={groundY} yAxisX={startX} />
        <line
          x1={apexX}
          y1={apexY}
          x2={apexX}
          y2={groundY}
          stroke="#525252"
          strokeDasharray="4 4"
          strokeWidth={1.2}
        />
        <path d={path} fill="none" stroke="#ffffff" strokeWidth={2.2} />

        {/* Launch velocity vector & components */}
        <line
          x1={startX}
          y1={groundY}
          x2={startX + 76}
          y2={groundY - 76}
          stroke="#38bdf8"
          strokeWidth={2}
        />
        <polygon
          points={`${startX + 78},${groundY - 78} ${startX + 68},${groundY - 75} ${startX + 75},${groundY - 68}`}
          fill="#38bdf8"
        />
        <line
          x1={startX}
          y1={groundY}
          x2={startX + 76}
          y2={groundY}
          stroke="#34d399"
          strokeWidth={2}
        />
        <line
          x1={startX + 76}
          y1={groundY}
          x2={startX + 76}
          y2={groundY - 76}
          stroke="#f59e0b"
          strokeDasharray="3 3"
          strokeWidth={1.6}
        />

        {/* Apex velocity vector */}
        <circle cx={apexX} cy={apexY} r={4} fill="#ffffff" />
        <line
          x1={apexX}
          y1={apexY}
          x2={apexX + 58}
          y2={apexY}
          stroke="#34d399"
          strokeWidth={2}
        />
        <polygon
          points={`${apexX + 61},${apexY} ${apexX + 53},${apexY - 3.5} ${apexX + 53},${apexY + 3.5}`}
          fill="#34d399"
        />

        {/* Labels */}
        <text x={startX + 26} y={groundY - 12} fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono, monospace">
          u (launch)
        </text>
        <text x={startX + 24} y={groundY + 18} fill="#34d399" fontSize="11" fontFamily="JetBrains Mono, monospace">
          ux = u cos θ
        </text>
        <text x={startX + 82} y={groundY - 40} fill="#f59e0b" fontSize="11" fontFamily="JetBrains Mono, monospace">
          uy = u sin θ
        </text>
        <text x={apexX + 8} y={apexY - 10} fill="#34d399" fontSize="11" fontFamily="JetBrains Mono, monospace">
          vy = 0, vx = ux
        </text>
        <text x={apexX + 6} y={136} fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">
          H max
        </text>
        <text x={endX - 58} y={groundY + 18} fill="#d4d4d4" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Range R
        </text>
        <text x={startX - 18} y={30} fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">
          y
        </text>
        <text x={528} y={groundY - 8} fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">
          x
        </text>
      </svg>
    );
  },
};

const BANKED_TRACK_DIAGRAM: DiagramSpec = {
  title: 'Banked Track Free-Body Force Resolution',
  caption:
    'The horizontal component of the normal force N sin θ supplies the inward centripetal force mv^2/r without relying on friction.',
  render: () => (
    <svg
      viewBox="0 0 560 240"
      className="w-full h-auto"
      role="img"
      aria-label="Free-body diagram of a vehicle on a banked circular track"
    >
      <SvgGrid />
      {/* Horizontal base & banked ramp */}
      <line x1={120} y1={188} x2={440} y2={188} stroke="#525252" strokeWidth={1.5} />
      <line x1={120} y1={188} x2={410} y2={88} stroke="#d4d4d4" strokeWidth={2.2} />
      <path d="M 185 188 A 65 65 0 0 0 181 167" fill="none" stroke="#f59e0b" strokeWidth={1.5} />
      <text x={194} y={180} fill="#f59e0b" fontSize="11" fontFamily="JetBrains Mono, monospace">
        θ
      </text>

      {/* Mass block on slope */}
      <g transform="translate(268, 137) rotate(-19.03)">
        <rect x={-18} y={-22} width={36} height={22} rx={3} fill="#242424" stroke="#ffffff" strokeWidth={1.6} />
      </g>

      {/* Weight mg */}
      <line x1={264} y1={126} x2={264} y2={208} stroke="#f59e0b" strokeWidth={2} />
      <polygon points="264,212 260,203 268,203" fill="#f59e0b" />
      <text x={272} y={208} fill="#f59e0b" fontSize="11" fontFamily="JetBrains Mono, monospace">
        mg
      </text>

      {/* Normal force N */}
      <line x1={264} y1={126} x2={236} y2={46} stroke="#38bdf8" strokeWidth={2} />
      <polygon points="235,42 234,51 241,49" fill="#38bdf8" />
      <text x={212} y={54} fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono, monospace">
        N
      </text>

      {/* Components: N cos theta (vertical) & N sin theta (horizontal inward) */}
      <line x1={264} y1={126} x2={264} y2={46} stroke="#a3a3a3" strokeDasharray="3 3" strokeWidth={1.4} />
      <line x1={264} y1={46} x2={236} y2={46} stroke="#34d399" strokeDasharray="3 3" strokeWidth={1.6} />
      <line x1={264} y1={126} x2={192} y2={126} stroke="#34d399" strokeWidth={2} />
      <polygon points="188,126 196,122.5 196,129.5" fill="#34d399" />

      <text x={272} y={64} fill="#d4d4d4" fontSize="11" fontFamily="JetBrains Mono, monospace">
        N cos θ = mg
      </text>
      <text x={110} y={118} fill="#34d399" fontSize="11" fontFamily="JetBrains Mono, monospace">
        Fc = N sin θ = mv²/r
      </text>
    </svg>
  ),
};

const ORBITAL_POTENTIAL_DIAGRAM: DiagramSpec = {
  title: 'Orbital Mechanics & Gravitational Potential Energy U(r)',
  caption:
    'Gravitational force provides centripetal acceleration in orbit while potential energy U = -GMm/r rises asymptotically toward zero at infinity.',
  render: () => {
    const toX = (r: number) => 270 + (r - 1) * 52;
    const toY = (u: number) => 52 - u * 34;
    const curve = plotPath((r) => -3.6 / r, 1.05, 5.4, toX, toY, 90);

    return (
      <svg
        viewBox="0 0 560 240"
        className="w-full h-auto"
        role="img"
        aria-label="Orbital radius and gravitational potential energy curve"
      >
        {/* Left: Circular orbit */}
        <circle cx={125} cy={122} r={74} fill="none" stroke="#404040" strokeDasharray="4 4" strokeWidth={1.5} />
        <circle cx={125} cy={122} r={20} fill="#1f1f1f" stroke="#38bdf8" strokeWidth={1.8} />
        <text x={119} y={126} fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono, monospace">
          M
        </text>
        <circle cx={199} cy={122} r={5} fill="#ffffff" />
        <line x1={199} y1={122} x2={150} y2={122} stroke="#f59e0b" strokeWidth={1.8} />
        <polygon points="146,122 154,118.5 154,125.5" fill="#f59e0b" />
        <line x1={199} y1={122} x2={199} y2={68} stroke="#34d399" strokeWidth={1.8} />
        <polygon points="199,64 195.5,72 202.5,72" fill="#34d399" />
        <text x={156} y={114} fill="#f59e0b" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Fg
        </text>
        <text x={205} y={76} fill="#34d399" fontSize="10" fontFamily="JetBrains Mono, monospace">
          v orb
        </text>

        {/* Right: U = -GMm/r */}
        <line x1={270} y1={52} x2={526} y2={52} stroke="#525252" strokeWidth={1.3} />
        <line x1={270} y1={22} x2={270} y2={212} stroke="#525252" strokeWidth={1.3} />
        <line x1={322} y1={52} x2={322} y2={195} stroke="#404040" strokeDasharray="3 3" strokeWidth={1.2} />
        <path d={curve} fill="none" stroke="#ffffff" strokeWidth={2.2} />
        <text x={508} y={44} fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">
          r
        </text>
        <text x={246} y={56} fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">
          0
        </text>
        <text x={314} y={44} fill="#a3a3a3" fontSize="10" fontFamily="JetBrains Mono, monospace">
          R
        </text>
        <text x={278} y={32} fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">
          U(r)
        </text>
        <text x={360} y={136} fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono, monospace">
          U = -GMm / r
        </text>
      </svg>
    );
  },
};

const VERTICAL_LINE_TEST_DIAGRAM: DiagramSpec = {
  title: 'Vertical Line Test: Function vs Relation',
  caption:
    'A vertical line x = c cuts a function graph at most once (left), whereas a circle x^2 + y^2 = r^2 is cut twice (right).',
  render: () => {
    const fnPath = plotPath(
      (x) => 0.45 * (x * x) - 0.8,
      -2.2,
      2.2,
      (x) => 145 + x * 36,
      (y) => 138 - y * 36
    );
    return (
      <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Vertical line test comparing a parabola and a circle">
        {/* Left axes */}
        <line x1={40} y1={138} x2={250} y2={138} stroke="#525252" strokeWidth={1.25} />
        <line x1={145} y1={24} x2={145} y2={212} stroke="#525252" strokeWidth={1.25} />
        <path d={fnPath} fill="none" stroke="#ffffff" strokeWidth={2.2} />
        <line x1={188} y1={28} x2={188} y2={208} stroke="#34d399" strokeDasharray="4 3" strokeWidth={1.6} />
        <circle cx={188} cy={138 - (0.45 * (43 / 36) ** 2 - 0.8) * 36} r={4} fill="#34d399" />
        <text x={52} y={38} fill="#34d399" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Function (1 intersection)
        </text>

        {/* Right axes */}
        <line x1={310} y1={120} x2={520} y2={120} stroke="#525252" strokeWidth={1.25} />
        <line x1={415} y1={24} x2={415} y2={212} stroke="#525252" strokeWidth={1.25} />
        <circle cx={415} cy={120} r={54} fill="none" stroke="#ffffff" strokeWidth={2.2} />
        <line x1={445} y1={28} x2={445} y2={208} stroke="#f59e0b" strokeDasharray="4 3" strokeWidth={1.6} />
        <circle cx={445} cy={120 - Math.sqrt(54 * 54 - 30 * 30)} r={4} fill="#f59e0b" />
        <circle cx={445} cy={120 + Math.sqrt(54 * 54 - 30 * 30)} r={4} fill="#f59e0b" />
        <text x={318} y={38} fill="#f59e0b" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Non-function (2 intersections)
        </text>
      </svg>
    );
  },
};

const HYPERBOLA_DIAGRAM: DiagramSpec = {
  title: 'Rectangular Hyperbola y = k/x & Asymptotes',
  caption:
    'Both branches approach the vertical asymptote x = 0 and horizontal asymptote y = 0 without touching either axis.',
  render: () => {
    const toX = (x: number) => 280 + x * 46;
    const toY = (y: number) => 120 - y * 36;
    const pos = plotPath((x) => 1.5 / x, 0.56, 4.6, toX, toY);
    const neg = plotPath((x) => 1.5 / x, -4.6, -0.56, toX, toY);
    return (
      <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Rectangular hyperbola with asymptotes">
        <SvgGrid xAxisY={120} yAxisX={280} />
        <line x1={280} y1={20} x2={280} y2={220} stroke="#f59e0b" strokeDasharray="4 4" strokeWidth={1.4} />
        <line x1={30} y1={120} x2={530} y2={120} stroke="#f59e0b" strokeDasharray="4 4" strokeWidth={1.4} />
        <path d={pos} fill="none" stroke="#ffffff" strokeWidth={2.2} />
        <path d={neg} fill="none" stroke="#ffffff" strokeWidth={2.2} />
        <circle cx={toX(1.225)} cy={toY(1.225)} r={3.5} fill="#38bdf8" />
        <text x={352} y={70} fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono, monospace">
          y = k/x (k &gt; 0)
        </text>
        <text x={288} y={34} fill="#f59e0b" fontSize="10" fontFamily="JetBrains Mono, monospace">
          VA: x = 0
        </text>
        <text x={452} y={110} fill="#f59e0b" fontSize="10" fontFamily="JetBrains Mono, monospace">
          HA: y = 0
        </text>
      </svg>
    );
  },
};

const ABS_VALUE_DIAGRAM: DiagramSpec = {
  title: 'Absolute Value Reflection y = |f(x)|',
  caption:
    'Values of y = f(x) below the x-axis reflect across y = 0, creating a sharp corner (non-differentiable vertex) at the x-intercept.',
  render: () => {
    const toX = (x: number) => 280 + x * 46;
    const toY = (y: number) => 140 - y * 28;
    const dashed = plotPath((x) => x - 1, -1.8, 1, toX, toY, 20);
    const leftBranch = plotPath((x) => Math.abs(x - 1), -2.4, 1, toX, toY, 30);
    const rightBranch = plotPath((x) => Math.abs(x - 1), 1, 3.8, toX, toY, 30);
    return (
      <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Absolute value function vertex and reflected branch">
        <SvgGrid xAxisY={140} yAxisX={280} />
        <path d={dashed} fill="none" stroke="#737373" strokeDasharray="4 4" strokeWidth={1.6} />
        <path d={leftBranch} fill="none" stroke="#38bdf8" strokeWidth={2.2} />
        <path d={rightBranch} fill="none" stroke="#ffffff" strokeWidth={2.2} />
        <circle cx={toX(1)} cy={toY(0)} r={4} fill="#f59e0b" />
        <text x={toX(1) - 18} y={toY(0) + 18} fill="#f59e0b" fontSize="11" fontFamily="JetBrains Mono, monospace">
          (h, 0)
        </text>
        <text x={toX(2.1)} y={toY(2.2)} fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono, monospace">
          y = |x - h|
        </text>
        <text x={toX(-2.2)} y={toY(2.2)} fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Reflected branch
        </text>
      </svg>
    );
  },
};

const TRANSFORMATIONS_DIAGRAM: DiagramSpec = {
  title: 'Combined Graph Transformations y = a f(b(x - h)) + k',
  caption:
    'Dilations and reflections apply about the axes before translations shift the reference vertex from (0, 0) to (h, k).',
  render: () => {
    const toX = (x: number) => 240 + x * 42;
    const toY = (y: number) => 152 - y * 28;
    const base = plotPath((x) => 0.45 * x * x, -2.5, 2.5, toX, toY);
    const transformed = plotPath(
      (x) => 0.7 * (x - 2.2) * (x - 2.2) + 1.2,
      0.1,
      4.3,
      toX,
      toY
    );
    return (
      <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Base parabola shifted and dilated to (h, k)">
        <SvgGrid xAxisY={152} yAxisX={240} />
        <path d={base} fill="none" stroke="#737373" strokeDasharray="4 4" strokeWidth={1.8} />
        <path d={transformed} fill="none" stroke="#ffffff" strokeWidth={2.2} />
        <circle cx={toX(0)} cy={toY(0)} r={3.5} fill="#a3a3a3" />
        <circle cx={toX(2.2)} cy={toY(1.2)} r={4} fill="#38bdf8" />
        <line x1={toX(0)} y1={toY(0)} x2={toX(2.2)} y2={toY(0)} stroke="#34d399" strokeDasharray="3 3" strokeWidth={1.4} />
        <line x1={toX(2.2)} y1={toY(0)} x2={toX(2.2)} y2={toY(1.2)} stroke="#f59e0b" strokeDasharray="3 3" strokeWidth={1.4} />
        <text x={toX(-2.4)} y={toY(2.6)} fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">
          y = f(x)
        </text>
        <text x={toX(3.3)} y={toY(2.7)} fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono, monospace">
          a f(x - h) + k
        </text>
        <text x={toX(0.8)} y={toY(0) + 16} fill="#34d399" fontSize="11" fontFamily="JetBrains Mono, monospace">
          +h
        </text>
        <text x={toX(2.35)} y={toY(0.6)} fill="#f59e0b" fontSize="11" fontFamily="JetBrains Mono, monospace">
          +k
        </text>
      </svg>
    );
  },
};

const RECIPROCAL_GRAPH_DIAGRAM: DiagramSpec = {
  title: 'Reciprocal Transformation y = 1 / f(x)',
  caption:
    'Zeros of f(x) become vertical asymptotes of 1/f(x), invariant points occur where y = +/-1, and local extrema invert.',
  render: () => {
    const toX = (x: number) => 280 + x * 52;
    const toY = (y: number) => 126 - y * 28;
    const fx = plotPath((x) => x * x - 1, -2.1, 2.1, toX, toY);
    const invLeft = plotPath((x) => 1 / (x * x - 1), -2.8, -1.16, toX, toY, 50);
    const invMid = plotPath((x) => 1 / (x * x - 1), -0.82, 0.82, toX, toY, 50);
    const invRight = plotPath((x) => 1 / (x * x - 1), 1.16, 2.8, toX, toY, 50);
    return (
      <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Function f(x) and its reciprocal 1/f(x) with vertical asymptotes">
        <SvgGrid xAxisY={126} yAxisX={280} />
        <line x1={toX(-1)} y1={20} x2={toX(-1)} y2={220} stroke="#f59e0b" strokeDasharray="4 4" strokeWidth={1.4} />
        <line x1={toX(1)} y1={20} x2={toX(1)} y2={220} stroke="#f59e0b" strokeDasharray="4 4" strokeWidth={1.4} />
        <path d={fx} fill="none" stroke="#737373" strokeDasharray="4 3" strokeWidth={1.8} />
        <path d={invLeft} fill="none" stroke="#38bdf8" strokeWidth={2.1} />
        <path d={invMid} fill="none" stroke="#38bdf8" strokeWidth={2.1} />
        <path d={invRight} fill="none" stroke="#38bdf8" strokeWidth={2.1} />
        <circle cx={toX(0)} cy={toY(-1)} r={3.5} fill="#34d399" />
        <circle cx={toX(-1.414)} cy={toY(1)} r={3.5} fill="#34d399" />
        <circle cx={toX(1.414)} cy={toY(1)} r={3.5} fill="#34d399" />
        <text x={358} y={40} fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">
          y = f(x)
        </text>
        <text x={358} y={60} fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono, monospace">
          y = 1/f(x)
        </text>
        <text x={290} y={208} fill="#34d399" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Invariant (0, -1)
        </text>
      </svg>
    );
  },
};

const EXACT_TRIANGLES_DIAGRAM: DiagramSpec = {
  title: 'Exact-Value Reference Triangles',
  caption:
    'Standard right triangles for exact trigonometric ratios at pi/6 (30 deg), pi/3 (60 deg), and pi/4 (45 deg).',
  render: () => (
    <svg viewBox="0 0 560 220" className="w-full h-auto" role="img" aria-label="30-60-90 and 45-45-90 exact value triangles">
      {/* 30-60-90 triangle */}
      <polygon points="80,180 230,180 80,68" fill="#181818" stroke="#ffffff" strokeWidth={2} />
      <rect x="80" y="166" width="14" height="14" fill="none" stroke="#525252" strokeWidth={1.3} />
      <text x={54} y={128} fill="#38bdf8" fontSize="12" fontFamily="JetBrains Mono, monospace">
        √3
      </text>
      <text x={150} y={198} fill="#34d399" fontSize="12" fontFamily="JetBrains Mono, monospace">
        1
      </text>
      <text x={162} y={118} fill="#ffffff" fontSize="12" fontFamily="JetBrains Mono, monospace">
        2
      </text>
      <text x={88} y={96} fill="#f59e0b" fontSize="11" fontFamily="JetBrains Mono, monospace">
        π/6
      </text>
      <text x={190} y={172} fill="#f59e0b" fontSize="11" fontFamily="JetBrains Mono, monospace">
        π/3
      </text>

      {/* 45-45-90 triangle */}
      <polygon points="340,180 460,180 340,60" fill="#181818" stroke="#ffffff" strokeWidth={2} />
      <rect x="340" y="166" width="14" height="14" fill="none" stroke="#525252" strokeWidth={1.3} />
      <text x={320} y={124} fill="#38bdf8" fontSize="12" fontFamily="JetBrains Mono, monospace">
        1
      </text>
      <text x={396} y={198} fill="#34d399" fontSize="12" fontFamily="JetBrains Mono, monospace">
        1
      </text>
      <text x={408} y={114} fill="#ffffff" fontSize="12" fontFamily="JetBrains Mono, monospace">
        √2
      </text>
      <text x={348} y={92} fill="#f59e0b" fontSize="11" fontFamily="JetBrains Mono, monospace">
        π/4
      </text>
      <text x={422} y={172} fill="#f59e0b" fontSize="11" fontFamily="JetBrains Mono, monospace">
        π/4
      </text>
    </svg>
  ),
};

const UNIT_CIRCLE_DIAGRAM: DiagramSpec = {
  title: 'Unit Circle & ASTC Quadrant Signs',
  caption:
    'Point P(cos θ, sin θ) lies on the unit circle x^2 + y^2 = 1; ASTC indicates which primary ratios are positive in each quadrant.',
  render: () => {
    const cx = 280;
    const cy = 122;
    const r = 78;
    const angle = (-38 * Math.PI) / 180;
    const px = cx + r * Math.cos(angle);
    const py = cy + r * Math.sin(angle);
    return (
      <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Unit circle with ASTC quadrant labels">
        <SvgGrid xAxisY={cy} yAxisX={cx} />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#ffffff" strokeWidth={2} />
        <line x1={cx} y1={cy} x2={px} y2={py} stroke="#38bdf8" strokeWidth={2} />
        <line x1={px} y1={cy} x2={px} y2={py} stroke="#f59e0b" strokeDasharray="3 3" strokeWidth={1.5} />
        <line x1={cx} y1={cy} x2={px} y2={cy} stroke="#34d399" strokeWidth={1.8} />
        <circle cx={px} cy={py} r={4} fill="#38bdf8" />

        <text x={px + 8} y={py - 6} fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono, monospace">
          P(cos θ, sin θ)
        </text>
        <text x={cx + 22} y={cy - 8} fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">
          θ
        </text>
        <text x={cx + 88} y={56} fill="#34d399" fontSize="12" fontFamily="JetBrains Mono, monospace">
          A: All +
        </text>
        <text x={cx - 148} y={56} fill="#d4d4d4" fontSize="12" fontFamily="JetBrains Mono, monospace">
          S: sin +
        </text>
        <text x={cx - 148} y={196} fill="#d4d4d4" fontSize="12" fontFamily="JetBrains Mono, monospace">
          T: tan +
        </text>
        <text x={cx + 88} y={196} fill="#d4d4d4" fontSize="12" fontFamily="JetBrains Mono, monospace">
          C: cos +
        </text>
      </svg>
    );
  },
};

const TRIG_WAVE_DIAGRAM: DiagramSpec = {
  title: 'Transformed Sine Wave y = a sin(bx) + c',
  caption:
    'Amplitude |a| sets vertical peak displacement from the equilibrium line y = c, while period T = 2π/b sets one full cycle.',
  render: () => {
    const toX = (x: number) => 64 + x * 64;
    const toY = (y: number) => 130 - y * 36;
    const wave = plotPath((x) => Math.sin(x) + 0.35, 0, 2 * Math.PI + 0.6, toX, toY);
    return (
      <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Transformed sine wave showing amplitude, period, and equilibrium shift">
        <SvgGrid xAxisY={toY(0)} yAxisX={64} />
        <line x1={64} y1={toY(0.35)} x2={520} y2={toY(0.35)} stroke="#34d399" strokeDasharray="4 4" strokeWidth={1.4} />
        <line x1={toX(Math.PI / 2)} y1={toY(0.35)} x2={toX(Math.PI / 2)} y2={toY(1.35)} stroke="#f59e0b" strokeWidth={1.8} />
        <line x1={toX(0)} y1={toY(1.65)} x2={toX(2 * Math.PI)} y2={toY(1.65)} stroke="#38bdf8" strokeWidth={1.5} />
        <line x1={toX(2 * Math.PI)} y1={toY(0)} x2={toX(2 * Math.PI)} y2={toY(1.75)} stroke="#38bdf8" strokeDasharray="3 3" strokeWidth={1.2} />
        <path d={wave} fill="none" stroke="#ffffff" strokeWidth={2.2} />
        <text x={toX(Math.PI / 2) + 6} y={toY(0.85)} fill="#f59e0b" fontSize="11" fontFamily="JetBrains Mono, monospace">
          |a|
        </text>
        <text x={toX(Math.PI) - 24} y={toY(1.82)} fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono, monospace">
          T = 2π/b
        </text>
        <text x={450} y={toY(0.35) - 6} fill="#34d399" fontSize="11" fontFamily="JetBrains Mono, monospace">
          y = c
        </text>
      </svg>
    );
  },
};

const TAN_GRAPH_DIAGRAM: DiagramSpec = {
  title: 'Tangent Curve y = tan x with Vertical Asymptotes',
  caption:
    'The tangent curve repeats with period π and breaks at odd multiples of π/2 where cos x = 0.',
  render: () => {
    const toX = (x: number) => 280 + x * 62;
    const toY = (y: number) => 122 - y * 24;
    const b1 = plotPath((x) => Math.tan(x), -Math.PI - 1.25, -Math.PI + 1.25, toX, toY, 50);
    const b2 = plotPath((x) => Math.tan(x), -1.25, 1.25, toX, toY, 50);
    const b3 = plotPath((x) => Math.tan(x), Math.PI - 1.25, Math.PI + 1.25, toX, toY, 50);
    return (
      <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Tangent graph with vertical asymptotes at odd multiples of pi over 2">
        <SvgGrid xAxisY={122} yAxisX={280} />
        {[-1.5, -0.5, 0.5, 1.5].map((m) => (
          <line
            key={m}
            x1={toX(m * Math.PI)}
            y1={20}
            x2={toX(m * Math.PI)}
            y2={220}
            stroke="#f59e0b"
            strokeDasharray="4 4"
            strokeWidth={1.3}
          />
        ))}
        <path d={b1} fill="none" stroke="#ffffff" strokeWidth={2.1} />
        <path d={b2} fill="none" stroke="#ffffff" strokeWidth={2.1} />
        <path d={b3} fill="none" stroke="#ffffff" strokeWidth={2.1} />
        <text x={toX(0.5 * Math.PI) + 6} y={36} fill="#f59e0b" fontSize="10" fontFamily="JetBrains Mono, monospace">
          x = π/2
        </text>
        <text x={toX(-0.5 * Math.PI) + 6} y={36} fill="#f59e0b" fontSize="10" fontFamily="JetBrains Mono, monospace">
          x = -π/2
        </text>
      </svg>
    );
  },
};

const SECANT_TANGENT_DIAGRAM: DiagramSpec = {
  title: 'Secant Approaching Tangent as h -> 0',
  caption:
    'As horizontal increment h shrinks toward 0, point Q slides toward P and the secant slope (f(x+h)-f(x))/h converges to f\'(x).',
  render: () => {
    const toX = (x: number) => 120 + x * 92;
    const toY = (y: number) => 204 - y * 38;
    const curve = plotPath((x) => 0.35 * x * x + 0.4, 0.2, 3.8, toX, toY);
    const px = 1.4;
    const py = 0.35 * px * px + 0.4;
    const qx = 3.1;
    const qy = 0.35 * qx * qx + 0.4;
    const slopeT = 0.7 * px;
    const tx1 = 0.3;
    const tx2 = 2.8;
    return (
      <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Secant line PQ and tangent line at P">
        <SvgGrid xAxisY={204} yAxisX={120} />
        <path d={curve} fill="none" stroke="#ffffff" strokeWidth={2.2} />
        <line x1={toX(px)} y1={toY(py)} x2={toX(qx)} y2={toY(py)} stroke="#525252" strokeDasharray="3 3" strokeWidth={1.4} />
        <line x1={toX(qx)} y1={toY(py)} x2={toX(qx)} y2={toY(qy)} stroke="#525252" strokeDasharray="3 3" strokeWidth={1.4} />
        <line x1={toX(px) - 26} y1={toY(py) + 26 * ((py - qy) / (px - qx))} x2={toX(qx) + 20} y2={toY(qy) - 20 * ((py - qy) / (px - qx))} stroke="#f59e0b" strokeWidth={1.8} />
        <line x1={toX(tx1)} y1={toY(py + slopeT * (tx1 - px))} x2={toX(tx2)} y2={toY(py + slopeT * (tx2 - px))} stroke="#38bdf8" strokeWidth={2} />
        <circle cx={toX(px)} cy={toY(py)} r={4} fill="#38bdf8" />
        <circle cx={toX(qx)} cy={toY(qy)} r={4} fill="#f59e0b" />
        <text x={toX(px) - 18} y={toY(py) - 10} fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono, monospace">
          P(x, f(x))
        </text>
        <text x={toX(qx) - 10} y={toY(qy) - 10} fill="#f59e0b" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Q(x+h, f(x+h))
        </text>
        <text x={toX(2.2)} y={toY(py) + 14} fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">
          h
        </text>
        <text x={toX(2.4)} y={toY(1.25)} fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono, monospace">
          Tangent (h -&gt; 0)
        </text>
      </svg>
    );
  },
};

const EXP_LOG_INVERSE_DIAGRAM: DiagramSpec = {
  title: 'Exponential y = e^x & Inverse y = ln x',
  caption:
    'Each curve is the reflection of the other across y = x, swapping intercepts (0, 1) <-> (1, 0) and asymptotes y = 0 <-> x = 0.',
  render: () => {
    const toX = (x: number) => 256 + x * 46;
    const toY = (y: number) => 136 - y * 34;
    const exp = plotPath((x) => Math.exp(x), -3.2, 1.35, toX, toY);
    const ln = plotPath((x) => (x > 0.04 ? Math.log(x) : null), 0.05, 4.6, toX, toY);
    return (
      <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Exponential and natural logarithm graphs reflected across y=x">
        <SvgGrid xAxisY={136} yAxisX={256} />
        <line x1={toX(-2.6)} y1={toY(-2.6)} x2={toX(3.2)} y2={toY(3.2)} stroke="#525252" strokeDasharray="4 4" strokeWidth={1.5} />
        <path d={exp} fill="none" stroke="#ffffff" strokeWidth={2.2} />
        <path d={ln} fill="none" stroke="#38bdf8" strokeWidth={2.2} />
        <circle cx={toX(0)} cy={toY(1)} r={4} fill="#ffffff" />
        <circle cx={toX(1)} cy={toY(0)} r={4} fill="#38bdf8" />
        <text x={toX(1.35)} y={toY(2.6)} fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono, monospace">
          y = e^x
        </text>
        <text x={toX(3.4)} y={toY(1.35)} fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono, monospace">
          y = ln x
        </text>
        <text x={toX(2.4)} y={toY(2.7)} fill="#a3a3a3" fontSize="10" fontFamily="JetBrains Mono, monospace">
          y = x
        </text>
        <text x={toX(-1.3)} y={toY(1.15)} fill="#d4d4d4" fontSize="10" fontFamily="JetBrains Mono, monospace">
          (0, 1)
        </text>
        <text x={toX(1.1)} y={toY(-0.55)} fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono, monospace">
          (1, 0)
        </text>
      </svg>
    );
  },
};

const CURVE_SKETCHING_DIAGRAM: DiagramSpec = {
  title: 'Stationary Points & Point of Inflection',
  caption:
    'At a local max f\' = 0 with f\'\' < 0 (concave down); at an inflection point f\'\' = 0 with concavity change; at a local min f\' = 0 with f\'\' > 0.',
  render: () => {
    const toX = (x: number) => 280 + x * 68;
    const toY = (y: number) => 122 - y * 28;
    const cubic = plotPath((x) => x * x * x - 3 * x, -2.05, 2.05, toX, toY);
    return (
      <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Cubic curve showing local maximum, inflection point, and local minimum">
        <SvgGrid xAxisY={122} yAxisX={280} />
        <path d={cubic} fill="none" stroke="#ffffff" strokeWidth={2.2} />
        <circle cx={toX(-1)} cy={toY(2)} r={4.5} fill="#34d399" />
        <circle cx={toX(0)} cy={toY(0)} r={4.5} fill="#f59e0b" />
        <circle cx={toX(1)} cy={toY(-2)} r={4.5} fill="#38bdf8" />
        <text x={toX(-1) - 62} y={toY(2) - 12} fill="#34d399" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Max (f&apos;=0, f&apos;&apos;&lt;0)
        </text>
        <text x={toX(0) + 10} y={toY(0) - 8} fill="#f59e0b" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Inflection (f&apos;&apos;=0)
        </text>
        <text x={toX(1) - 44} y={toY(-2) + 20} fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Min (f&apos;=0, f&apos;&apos;&gt;0)
        </text>
      </svg>
    );
  },
};

const SIGNED_AREA_DIAGRAM: DiagramSpec = {
  title: 'Signed Definite Integral vs Geometric Area',
  caption:
    'The definite integral adds regions above the x-axis positively and regions below negatively, whereas geometric area sums |f(x)|.',
  render: () => {
    const toX = (x: number) => 76 + x * 72;
    const toY = (y: number) => 124 - y * 56;
    const steps = 60;
    let posPoly = `M ${toX(0)} ${toY(0)}`;
    for (let i = 0; i <= steps; i++) {
      const x = (Math.PI * i) / steps;
      posPoly += ` L ${toX(x).toFixed(1)} ${toY(Math.sin(x)).toFixed(1)}`;
    }
    posPoly += ` L ${toX(Math.PI)} ${toY(0)} Z`;

    let negPoly = `M ${toX(Math.PI)} ${toY(0)}`;
    for (let i = 0; i <= steps; i++) {
      const x = Math.PI + (Math.PI * i) / steps;
      negPoly += ` L ${toX(x).toFixed(1)} ${toY(Math.sin(x)).toFixed(1)}`;
    }
    negPoly += ` L ${toX(2 * Math.PI)} ${toY(0)} Z`;

    const fullCurve = plotPath((x) => Math.sin(x), -0.3, 2 * Math.PI + 0.3, toX, toY);
    return (
      <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Positive and negative signed areas under a curve">
        <SvgGrid xAxisY={toY(0)} yAxisX={toX(0)} />
        <path d={posPoly} fill="rgba(52, 211, 153, 0.22)" />
        <path d={negPoly} fill="rgba(245, 158, 11, 0.22)" />
        <path d={fullCurve} fill="none" stroke="#ffffff" strokeWidth={2.2} />
        <text x={toX(1.3)} y={toY(0.45)} fill="#34d399" fontSize="12" fontFamily="JetBrains Mono, monospace">
          +A1
        </text>
        <text x={toX(4.4)} y={toY(-0.45)} fill="#f59e0b" fontSize="12" fontFamily="JetBrains Mono, monospace">
          -A2
        </text>
        <text x={toX(Math.PI) - 4} y={toY(0) + 16} fill="#a3a3a3" fontSize="10" fontFamily="JetBrains Mono, monospace">
          c
        </text>
        <text x={toX(2 * Math.PI) - 4} y={toY(0) + 16} fill="#a3a3a3" fontSize="10" fontFamily="JetBrains Mono, monospace">
          b
        </text>
      </svg>
    );
  },
};


const SCATTER_REGRESSION_DIAGRAM: DiagramSpec = {
  title: 'Bivariate Scatter Plot & Least-Squares Line',
  caption:
    'Least-squares regression minimises vertical squared residuals and always passes through the mean point (x-bar, y-bar).',
  render: () => {
    const pts = [
      [1, 1.3], [1.5, 1.9], [2, 1.7], [2.4, 2.4], [2.9, 2.8],
      [3.3, 2.7], [3.8, 3.5], [4.2, 3.6], [4.7, 4.1],
    ];
    const toX = (x: number) => 84 + x * 78;
    const toY = (y: number) => 200 - y * 36;
    const yHat = (x: number) => 0.72 * x + 0.68;
    return (
      <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Bivariate scatter plot with least-squares regression line">
        <SvgGrid xAxisY={200} yAxisX={84} />
        <line x1={toX(0.6)} y1={toY(yHat(0.6))} x2={toX(5.1)} y2={toY(yHat(5.1))} stroke="#38bdf8" strokeWidth={2.2} />
        {pts.map(([x, y], i) => (
          <g key={i}>
            <line x1={toX(x)} y1={toY(y)} x2={toX(x)} y2={toY(yHat(x))} stroke="#f59e0b" strokeDasharray="2 2" strokeWidth={1.1} />
            <circle cx={toX(x)} cy={toY(y)} r={3.6} fill="#ffffff" />
          </g>
        ))}
        <circle cx={toX(2.98)} cy={toY(yHat(2.98))} r={5} fill="#34d399" />
        <text x={toX(3.08)} y={toY(yHat(2.98)) + 16} fill="#34d399" fontSize="11" fontFamily="JetBrains Mono, monospace">
          (x̄, ȳ)
        </text>
        <text x={toX(4.1)} y={toY(4.25)} fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono, monospace">
          ŷ = mx + c
        </text>
      </svg>
    );
  },
};

const NORMAL_DISTRIBUTION_DIAGRAM: DiagramSpec = {
  title: 'Normal Distribution & 68-95-99.7 Empirical Rule',
  caption:
    'Bell curve symmetry about the mean μ: 68% within ±1σ, 95% within ±2σ, and 99.7% within ±3σ.',
  render: () => {
    const toX = (z: number) => 280 + z * 58;
    const toY = (y: number) => 182 - y * 132;
    const pdf = (z: number) => Math.exp(-0.5 * z * z);

    const band1 = (() => {
      let d = `M ${toX(-1)} 182`;
      for (let i = 0; i <= 40; i++) {
        const z = -1 + (2 * i) / 40;
        d += ` L ${toX(z).toFixed(1)} ${toY(pdf(z)).toFixed(1)}`;
      }
      return d + ` L ${toX(1)} 182 Z`;
    })();

    const curve = plotPath(pdf, -3.5, 3.5, toX, toY, 120);
    return (
      <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Normal distribution bell curve showing 68, 95, and 99.7 percent intervals">
        <SvgGrid xAxisY={182} yAxisX={280} />
        <path d={band1} fill="rgba(56, 189, 248, 0.2)" />
        <path d={curve} fill="none" stroke="#ffffff" strokeWidth={2.2} />
        {[-2, -1, 1, 2].map((z) => (
          <line
            key={z}
            x1={toX(z)}
            y1={182}
            x2={toX(z)}
            y2={toY(pdf(z))}
            stroke="#525252"
            strokeDasharray="3 3"
            strokeWidth={1.2}
          />
        ))}
        <text x={268} y={136} fill="#38bdf8" fontSize="12" fontFamily="JetBrains Mono, monospace">
          68%
        </text>
        <text x={268} y={198} fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono, monospace">
          μ
        </text>
        <text x={toX(-1) - 12} y={198} fill="#a3a3a3" fontSize="10" fontFamily="JetBrains Mono, monospace">
          -1σ
        </text>
        <text x={toX(1) - 10} y={198} fill="#a3a3a3" fontSize="10" fontFamily="JetBrains Mono, monospace">
          +1σ
        </text>
        <text x={toX(-2) - 12} y={198} fill="#a3a3a3" fontSize="10" fontFamily="JetBrains Mono, monospace">
          -2σ
        </text>
        <text x={toX(2) - 10} y={198} fill="#a3a3a3" fontSize="10" fontFamily="JetBrains Mono, monospace">
          +2σ
        </text>
        <text x={toX(-3) - 12} y={198} fill="#a3a3a3" fontSize="10" fontFamily="JetBrains Mono, monospace">
          -3σ
        </text>
        <text x={toX(3) - 10} y={198} fill="#a3a3a3" fontSize="10" fontFamily="JetBrains Mono, monospace">
          +3σ
        </text>
        <text x={410} y={54} fill="#d4d4d4" fontSize="11" fontFamily="JetBrains Mono, monospace">
          95% in ±2σ
        </text>
        <text x={410} y={72} fill="#a3a3a3" fontSize="11" fontFamily="JetBrains Mono, monospace">
          99.7% in ±3σ
        </text>
      </svg>
    );
  },
};

const COURT_HIERARCHY_DIAGRAM: DiagramSpec = {
  title: 'NSW & Federal Criminal Court Hierarchy',
  caption:
    'Criminal matters enter at original jurisdiction (Local, Children\'s, District, or Supreme Court) and escalate upward via appeal to the CCA and High Court.',
  render: () => (
    <svg viewBox="0 0 560 250" className="w-full h-auto" role="img" aria-label="NSW and Federal criminal court hierarchy diagram">
      {/* High Court */}
      <rect x={180} y={14} width={200} height={32} rx={6} fill="#1f1f1f" stroke="#38bdf8" strokeWidth={1.6} />
      <text x={280} y={34} textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono, monospace">
        High Court of Australia
      </text>

      {/* Arrow up to High Court */}
      <line x1={280} y1={64} x2={280} y2={48} stroke="#525252" strokeWidth={1.5} />
      <polygon points="280,45 276.5,52 283.5,52" fill="#525252" />

      {/* Court of Criminal Appeal */}
      <rect x={165} y={64} width={230} height={32} rx={6} fill="#181818" stroke="#404040" strokeWidth={1.4} />
      <text x={280} y={84} textAnchor="middle" fill="#d4d4d4" fontSize="11" fontFamily="JetBrains Mono, monospace">
        NSW Court of Criminal Appeal
      </text>

      {/* Arrow up to CCA */}
      <line x1={280} y1={114} x2={280} y2={98} stroke="#525252" strokeWidth={1.5} />
      <polygon points="280,95 276.5,102 283.5,102" fill="#525252" />

      {/* Supreme Court */}
      <rect x={180} y={114} width={200} height={30} rx={6} fill="#181818" stroke="#404040" strokeWidth={1.4} />
      <text x={280} y={133} textAnchor="middle" fill="#d4d4d4" fontSize="11" fontFamily="JetBrains Mono, monospace">
        Supreme Court (Serious Indictable)
      </text>

      {/* Arrow up to Supreme */}
      <line x1={280} y1={162} x2={280} y2={146} stroke="#525252" strokeWidth={1.5} />
      <polygon points="280,143 276.5,150 283.5,150" fill="#525252" />

      {/* District Court */}
      <rect x={180} y={162} width={200} height={30} rx={6} fill="#181818" stroke="#404040" strokeWidth={1.4} />
      <text x={280} y={181} textAnchor="middle" fill="#d4d4d4" fontSize="11" fontFamily="JetBrains Mono, monospace">
        District Court (Indictable + Jury)
      </text>

      {/* Arrow up to District */}
      <line x1={280} y1={210} x2={280} y2={194} stroke="#525252" strokeWidth={1.5} />
      <polygon points="280,191 276.5,198 283.5,198" fill="#525252" />

      {/* Lower Courts */}
      <rect x={28} y={210} width={145} height={30} rx={6} fill="#181818" stroke="#404040" strokeWidth={1.4} />
      <text x={100.5} y={229} textAnchor="middle" fill="#a3a3a3" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
        Children&apos;s Court
      </text>

      <rect x={188} y={210} width={184} height={30} rx={6} fill="#181818" stroke="#34d399" strokeWidth={1.5} />
      <text x={280} y={229} textAnchor="middle" fill="#ffffff" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
        Local Court (Summary / Committal)
      </text>

      <rect x={387} y={210} width={145} height={30} rx={6} fill="#181818" stroke="#404040" strokeWidth={1.4} />
      <text x={459.5} y={229} textAnchor="middle" fill="#a3a3a3" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
        Coroner&apos;s Court
      </text>

      <text x={410} y={120} fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono, monospace">
        Appellate Escalation
      </text>
    </svg>
  ),
};

const CPA_NETWORK_DIAGRAM: DiagramSpec = {
  title: 'Critical Path Analysis (CPA) Network Example',
  caption:
    'Critical path (highlighted) takes the longest duration (3 + 5 + 2 = 10 days) and determines minimum completion time; non-critical task C has 2 days of float.',
  render: () => (
    <svg viewBox="0 0 560 200" className="w-full h-auto" role="img" aria-label="Critical path analysis network diagram">
      {/* Critical edges: Start -> A -> B -> Finish */}
      <line x1={74} y1={100} x2={176} y2={62} stroke="#38bdf8" strokeWidth={2.2} />
      <line x1={214} y1={62} x2={346} y2={62} stroke="#38bdf8" strokeWidth={2.2} />
      <line x1={384} y1={62} x2={484} y2={100} stroke="#38bdf8" strokeWidth={2.2} />

      {/* Non-critical edge: Start -> C -> Finish */}
      <line x1={74} y1={100} x2={262} y2={152} stroke="#525252" strokeDasharray="4 3" strokeWidth={1.6} />
      <line x1={300} y1={152} x2={484} y2={100} stroke="#525252" strokeDasharray="4 3" strokeWidth={1.6} />

      {/* Nodes */}
      <circle cx={56} cy={100} r={18} fill="#181818" stroke="#ffffff" strokeWidth={1.8} />
      <text x={56} y={104} textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="JetBrains Mono, monospace">Start</text>

      <circle cx={195} cy={62} r={18} fill="#181818" stroke="#38bdf8" strokeWidth={1.8} />
      <text x={195} y={66} textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono, monospace">A</text>

      <circle cx={365} cy={62} r={18} fill="#181818" stroke="#38bdf8" strokeWidth={1.8} />
      <text x={365} y={66} textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono, monospace">B</text>

      <circle cx={281} cy={152} r={18} fill="#181818" stroke="#737373" strokeWidth={1.5} />
      <text x={281} y={156} textAnchor="middle" fill="#d4d4d4" fontSize="11" fontFamily="JetBrains Mono, monospace">C</text>

      <circle cx={504} cy={100} r={18} fill="#181818" stroke="#ffffff" strokeWidth={1.8} />
      <text x={504} y={104} textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="JetBrains Mono, monospace">End</text>

      {/* Durations */}
      <text x={122} y={68} fill="#38bdf8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">3d</text>
      <text x={274} y={52} fill="#38bdf8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">5d</text>
      <text x={436} y={68} fill="#38bdf8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">2d</text>
      <text x={156} y={142} fill="#a3a3a3" fontSize="10.5" fontFamily="JetBrains Mono, monospace">4d</text>
      <text x={392} y={142} fill="#a3a3a3" fontSize="10.5" fontFamily="JetBrains Mono, monospace">4d</text>

      <text x={280} y={24} textAnchor="middle" fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono, monospace">
        Critical Path = 10 days (0 float)
      </text>
      <text x={281} y={188} textAnchor="middle" fill="#a3a3a3" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
        Non-critical path = 8 days (2 days float)
      </text>
    </svg>
  ),
};

const PRODUCT_LIFE_CYCLE_DIAGRAM: DiagramSpec = {
  title: 'Product Life Cycle (PLC) Sales & Profit Curve',
  caption:
    'Sales peak during Maturity while profit peaks earlier at late Growth/early Maturity before price competition erodes margins in Decline.',
  render: () => {
    const salesCurve = 'M 64 190 C 120 185, 165 110, 235 66 C 305 32, 365 44, 415 80 C 455 110, 488 152, 515 178';
    const profitCurve = 'M 64 206 C 125 208, 175 154, 240 112 C 300 84, 348 92, 392 128 C 435 162, 478 190, 515 202';
    return (
      <svg viewBox="0 0 560 240" className="w-full h-auto" role="img" aria-label="Product life cycle stages showing sales and profit curves">
        <SvgGrid xAxisY={194} yAxisX={64} />
        {[155, 275, 395].map((x) => (
          <line key={x} x1={x} y1={24} x2={x} y2={194} stroke="#333333" strokeDasharray="4 4" strokeWidth={1.2} />
        ))}
        <path d={salesCurve} fill="none" stroke="#ffffff" strokeWidth={2.2} />
        <path d={profitCurve} fill="none" stroke="#34d399" strokeWidth={2} />

        <text x={110} y={36} textAnchor="middle" fill="#a3a3a3" fontSize="10" fontFamily="JetBrains Mono, monospace">Intro</text>
        <text x={215} y={36} textAnchor="middle" fill="#a3a3a3" fontSize="10" fontFamily="JetBrains Mono, monospace">Growth</text>
        <text x={335} y={36} textAnchor="middle" fill="#a3a3a3" fontSize="10" fontFamily="JetBrains Mono, monospace">Maturity</text>
        <text x={460} y={36} textAnchor="middle" fill="#a3a3a3" fontSize="10" fontFamily="JetBrains Mono, monospace">Decline</text>

        <text x={450} y={90} fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono, monospace">Sales</text>
        <text x={450} y={142} fill="#34d399" fontSize="11" fontFamily="JetBrains Mono, monospace">Profit</text>
        <text x={522} y={208} fill="#a3a3a3" fontSize="10" fontFamily="JetBrains Mono, monospace">Time</text>
      </svg>
    );
  },
};

const DIAGRAM_BY_DOT_POINT: Record<string, DiagramSpec> = {
  // Legal Studies
  'trial-court-jurisdiction': COURT_HIERARCHY_DIAGRAM,

  // Business Studies
  'ops-processes-sequencing-scheduling': CPA_NETWORK_DIAGRAM,
  'mkt-situational-analysis': PRODUCT_LIFE_CYCLE_DIAGRAM,

  // Physics Module 5
  'phys-m5-projectile-deriving-symmetrical': PROJECTILE_DIAGRAM,
  'phys-m5-ucm-banked-tracks': BANKED_TRACK_DIAGRAM,
  'phys-m5-gravitational-potential-energy': ORBITAL_POTENTIAL_DIAGRAM,

  // Mathematics Advanced
  'ma-f1-relations-functions-tests': VERTICAL_LINE_TEST_DIAGRAM,
  'ma-f1-hyperbolas-inverse-variation': HYPERBOLA_DIAGRAM,
  'ma-f1-absolute-value': ABS_VALUE_DIAGRAM,
  'ma-f2-translations': TRANSFORMATIONS_DIAGRAM,
  'ma-f2-reciprocal-graphs': RECIPROCAL_GRAPH_DIAGRAM,
  'ma-t1-radians-exact-values': EXACT_TRIANGLES_DIAGRAM,
  'ma-t2-unit-circle-astc': UNIT_CIRCLE_DIAGRAM,
  'ma-t3-amplitude-vertical-shift': TRIG_WAVE_DIAGRAM,
  'ma-t3-period-frequency': TRIG_WAVE_DIAGRAM,
  'ma-t3-tan-transformations': TAN_GRAPH_DIAGRAM,
  'ma-c1-secant-tangent-continuity': SECANT_TANGENT_DIAGRAM,
  'ma-e1-euler-number-graphs': EXP_LOG_INVERSE_DIAGRAM,
  'ma-e1-log-definition-graphs': EXP_LOG_INVERSE_DIAGRAM,
  'ma-c3-concavity-inflection': CURVE_SKETCHING_DIAGRAM,
  'ma-c3-curve-sketching': CURVE_SKETCHING_DIAGRAM,
  'ma-c4-signed-area-axis': SIGNED_AREA_DIAGRAM,
  'ma-s2-correlation-least-squares': SCATTER_REGRESSION_DIAGRAM,
  'ma-s3-standard-normal-tables-inverse': NORMAL_DISTRIBUTION_DIAGRAM,
};

export function SyllabusDiagram({ dotPointId }: { dotPointId: string }) {
  const spec = DIAGRAM_BY_DOT_POINT[dotPointId];
  if (!spec) return null;

  return (
    <figure className="mt-6 rounded-lg border border-line bg-surface p-4">
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <figcaption className="font-display text-xs font-semibold text-ink-strong">
          {spec.title}
        </figcaption>
      </div>
      {spec.render()}
      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
        {spec.caption}
      </p>
    </figure>
  );
}
