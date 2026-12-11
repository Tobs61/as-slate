import { useState } from 'react';

function SliderRow({
  label,
  valueDisplay,
  min,
  max,
  step,
  value,
  onChange,
}: {
  label: string;
  valueDisplay: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (next: number) => void;
}) {
  return (
    <label className="block space-y-1">
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="font-medium text-ink-secondary">{label}</span>
        <span className="font-mono tabular-nums text-ink-strong">
          {valueDisplay}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-white cursor-pointer"
      />
    </label>
  );
}

function VerticalSteps({ steps }: { steps: { label: string; value: string }[] }) {
  return (
    <div className="space-y-2 border-t border-line-subtle pt-3">
      {steps.map((s, idx) => (
        <div
          key={s.label}
          className="flex flex-col gap-0.5 rounded-md bg-subtle px-3 py-2 sm:flex-row sm:items-baseline sm:justify-between"
        >
          <span className="text-xs text-ink-muted">
            <span className="mr-2 font-mono tabular-nums text-ink-faint">
              {idx + 1}.
            </span>
            {s.label}
          </span>
          <span className="font-mono text-xs font-medium tabular-nums text-ink-strong">
            {s.value}
          </span>
        </div>
      ))}
    </div>
  );
}

function ProjectileExplorer() {
  const [speed, setSpeed] = useState(25);
  const [angleDeg, setAngleDeg] = useState(45);

  const g = 9.8;
  const rad = (angleDeg * Math.PI) / 180;
  const ux = speed * Math.cos(rad);
  const uy = speed * Math.sin(rad);
  const timeOfFlight = (2 * uy) / g;
  const maxHeight = (uy * uy) / (2 * g);
  const range = ux * timeOfFlight;

  const maxDisplayR = 175;
  const maxDisplayH = 85;
  const toX = (x: number) => 54 + (x / maxDisplayR) * 440;
  const toY = (y: number) => 176 - (y / maxDisplayH) * 140;

  let path = '';
  const steps = 60;
  for (let i = 0; i <= steps; i++) {
    const t = (timeOfFlight * i) / steps;
    const x = ux * t;
    const y = Math.max(0, uy * t - 0.5 * g * t * t);
    path += `${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)} `;
  }

  return (
    <div className="mt-6 rounded-lg border border-line bg-surface p-4 space-y-4">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-display text-xs font-semibold text-ink-strong">
          Interactive Projectile Motion Explorer
        </h3>
        <span className="font-mono text-[11px] text-ink-faint">
          g = 9.8 m/s²
        </span>
      </div>

      <svg viewBox="0 0 540 200" className="w-full h-auto" role="img" aria-label="Live projectile trajectory plot">
        <line x1={54} y1={176} x2={510} y2={176} stroke="#525252" strokeWidth={1.25} />
        <line x1={54} y1={24} x2={54} y2={176} stroke="#525252" strokeWidth={1.25} />
        <line
          x1={toX(range / 2)}
          y1={toY(maxHeight)}
          x2={toX(range / 2)}
          y2={176}
          stroke="#404040"
          strokeDasharray="4 4"
          strokeWidth={1.2}
        />
        <path d={path} fill="none" stroke="#38bdf8" strokeWidth={2.2} />
        <circle cx={toX(range / 2)} cy={toY(maxHeight)} r={4} fill="#ffffff" />
        <circle cx={toX(range)} cy={176} r={4} fill="#34d399" />
        <text x={toX(range / 2) + 6} y={toY(maxHeight) - 6} fill="#ffffff" fontSize="10" fontFamily="JetBrains Mono, monospace">
          H = {maxHeight.toFixed(1)} m
        </text>
        <text x={Math.min(toX(range), 445)} y={193} fill="#34d399" fontSize="10" fontFamily="JetBrains Mono, monospace">
          R = {range.toFixed(1)} m
        </text>
      </svg>

      <div className="space-y-3">
        <SliderRow
          label="Launch Speed (u)"
          valueDisplay={`${speed} m/s`}
          min={10}
          max={40}
          step={1}
          value={speed}
          onChange={setSpeed}
        />
        <SliderRow
          label="Launch Angle (θ)"
          valueDisplay={`${angleDeg}°`}
          min={10}
          max={80}
          step={1}
          value={angleDeg}
          onChange={setAngleDeg}
        />
      </div>

      <VerticalSteps
        steps={[
          { label: 'Horizontal component ux = u cos θ', value: `${ux.toFixed(2)} m/s` },
          { label: 'Initial vertical component uy = u sin θ', value: `${uy.toFixed(2)} m/s` },
          { label: 'Time of flight T = 2uy / g', value: `${timeOfFlight.toFixed(2)} s` },
          { label: 'Maximum height H = uy² / (2g)', value: `${maxHeight.toFixed(2)} m` },
          { label: 'Horizontal range R = ux × T', value: `${range.toFixed(2)} m` },
        ]}
      />
    </div>
  );
}

function OrbitalMechanicsExplorer() {
  const [altitudeKm, setAltitudeKm] = useState(400);

  const G = 6.674e-11;
  const M = 5.972e24;
  const RE = 6371000;
  const r = RE + altitudeKm * 1000;
  const vOrb = Math.sqrt((G * M) / r);
  const periodSec = 2 * Math.PI * Math.sqrt(Math.pow(r, 3) / (G * M));
  const fieldG = (G * M) / (r * r);

  const visualRadius = 36 + (altitudeKm / 36000) * 52;

  return (
    <div className="mt-6 rounded-lg border border-line bg-surface p-4 space-y-4">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-display text-xs font-semibold text-ink-strong">
          Interactive Earth Orbit Calculator
        </h3>
        <span className="font-mono text-[11px] text-ink-faint">
          RE = 6,371 km
        </span>
      </div>

      <svg viewBox="0 0 540 190" className="w-full h-auto" role="img" aria-label="Earth satellite orbit scaled with altitude">
        <circle cx={270} cy={95} r={visualRadius} fill="none" stroke="#38bdf8" strokeDasharray="4 4" strokeWidth={1.6} />
        <circle cx={270} cy={95} r={24} fill="#1f1f1f" stroke="#34d399" strokeWidth={1.8} />
        <text x={270} y={99} textAnchor="middle" fill="#34d399" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Earth
        </text>
        <circle cx={270 + visualRadius} cy={95} r={4.5} fill="#ffffff" />
        <text x={270 + visualRadius + 8} y={99} fill="#ffffff" fontSize="10" fontFamily="JetBrains Mono, monospace">
          h = {altitudeKm.toLocaleString()} km
        </text>
      </svg>

      <div className="space-y-3">
        <SliderRow
          label="Orbital Altitude (h)"
          valueDisplay={`${altitudeKm.toLocaleString()} km`}
          min={200}
          max={36000}
          step={200}
          value={altitudeKm}
          onChange={setAltitudeKm}
        />
      </div>

      <VerticalSteps
        steps={[
          { label: 'Orbital radius r = RE + h', value: `${(r / 1000).toLocaleString()} km` },
          { label: 'Orbital speed v = √(GM / r)', value: `${(vOrb / 1000).toFixed(2)} km/s` },
          { label: 'Orbital period T = 2π √(r³ / GM)', value: `${(periodSec / 3600).toFixed(2)} hrs` },
          { label: 'Gravitational field g = GM / r²', value: `${fieldG.toFixed(2)} m/s²` },
        ]}
      />
    </div>
  );
}

function FunctionTransformationExplorer() {
  const [a, setA] = useState(1);
  const [h, setH] = useState(1.5);
  const [k, setK] = useState(-1);

  const toX = (x: number) => 270 + x * 42;
  const toY = (y: number) => 116 - y * 24;

  const buildCurve = (fn: (x: number) => number) => {
    let d = '';
    for (let i = 0; i <= 80; i++) {
      const x = -5 + (10 * i) / 80;
      const y = fn(x);
      d += `${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)} `;
    }
    return d;
  };

  const basePath = buildCurve((x) => x * x);
  const transPath = buildCurve((x) => a * (x - h) * (x - h) + k);

  return (
    <div className="mt-6 rounded-lg border border-line bg-surface p-4 space-y-4">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-display text-xs font-semibold text-ink-strong">
          Interactive Transformation Explorer: y = a(x - h)² + k
        </h3>
        <span className="font-mono text-[11px] text-ink-faint">
          Base: y = x²
        </span>
      </div>

      <svg viewBox="0 0 540 200" className="w-full h-auto" role="img" aria-label="Live graph transformation comparing y=x^2 and y=a(x-h)^2+k">
        <line x1={30} y1={116} x2={510} y2={116} stroke="#525252" strokeWidth={1.25} />
        <line x1={270} y1={16} x2={270} y2={188} stroke="#525252" strokeWidth={1.25} />
        <path d={basePath} fill="none" stroke="#525252" strokeDasharray="4 4" strokeWidth={1.6} />
        <path d={transPath} fill="none" stroke="#38bdf8" strokeWidth={2.2} />
        <circle cx={toX(h)} cy={toY(k)} r={4.5} fill="#34d399" />
        <text x={toX(h) + 8} y={toY(k) - 6} fill="#34d399" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          ({h.toFixed(1)}, {k.toFixed(1)})
        </text>
      </svg>

      <div className="space-y-3">
        <SliderRow
          label="Vertical dilation & reflection (a)"
          valueDisplay={`${a.toFixed(1)}`}
          min={-2}
          max={2}
          step={0.5}
          value={a === 0 ? 0.5 : a}
          onChange={(v) => setA(v === 0 ? 0.5 : v)}
        />
        <SliderRow
          label="Horizontal shift (h)"
          valueDisplay={`${h.toFixed(1)}`}
          min={-3}
          max={3}
          step={0.5}
          value={h}
          onChange={setH}
        />
        <SliderRow
          label="Vertical shift (k)"
          valueDisplay={`${k.toFixed(1)}`}
          min={-3}
          max={3}
          step={0.5}
          value={k}
          onChange={setK}
        />
      </div>

      <VerticalSteps
        steps={[
          { label: 'Transformed vertex (h, k)', value: `(${h.toFixed(1)}, ${k.toFixed(1)})` },
          { label: 'Concavity & orientation', value: a > 0 ? 'Opens upward' : 'Reflected across x-axis (opens downward)' },
          {
            label: 'Range',
            value: a > 0 ? `[${k.toFixed(1)}, ∞)` : `(-∞, ${k.toFixed(1)}]`,
          },
        ]}
      />
    </div>
  );
}

function TrigWaveExplorer() {
  const [amp, setAmp] = useState(2);
  const [freq, setFreq] = useState(1);
  const [shiftY, setShiftY] = useState(0);

  const toX = (x: number) => 56 + x * 68;
  const toY = (y: number) => 104 - y * 24;

  let wavePath = '';
  for (let i = 0; i <= 120; i++) {
    const x = (2 * Math.PI * i) / 120;
    const y = amp * Math.sin(freq * x) + shiftY;
    wavePath += `${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)} `;
  }

  const periodStr = freq === 1 ? '2π' : freq === 2 ? 'π' : `${(2 / freq).toFixed(2)}π`;

  return (
    <div className="mt-6 rounded-lg border border-line bg-surface p-4 space-y-4">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-display text-xs font-semibold text-ink-strong">
          Interactive Sine Curve Explorer: y = a sin(bx) + c
        </h3>
        <span className="font-mono text-[11px] text-ink-faint">
          0 ≤ x ≤ 2π
        </span>
      </div>

      <svg viewBox="0 0 540 200" className="w-full h-auto" role="img" aria-label="Live sine wave graph">
        <line x1={56} y1={104} x2={505} y2={104} stroke="#525252" strokeWidth={1.25} />
        <line x1={56} y1={16} x2={56} y2={188} stroke="#525252" strokeWidth={1.25} />
        <line x1={56} y1={toY(shiftY)} x2={505} y2={toY(shiftY)} stroke="#34d399" strokeDasharray="4 4" strokeWidth={1.3} />
        <path d={wavePath} fill="none" stroke="#38bdf8" strokeWidth={2.2} />
        <text x={450} y={toY(shiftY) - 6} fill="#34d399" fontSize="10" fontFamily="JetBrains Mono, monospace">
          y = {shiftY}
        </text>
      </svg>

      <div className="space-y-3">
        <SliderRow label="Amplitude (a)" valueDisplay={`${amp}`} min={1} max={3} step={0.5} value={amp} onChange={setAmp} />
        <SliderRow label="Frequency (b)" valueDisplay={`${freq}`} min={0.5} max={3} step={0.5} value={freq} onChange={setFreq} />
        <SliderRow label="Vertical shift (c)" valueDisplay={`${shiftY}`} min={-2} max={2} step={0.5} value={shiftY} onChange={setShiftY} />
      </div>

      <VerticalSteps
        steps={[
          { label: 'Equation', value: `y = ${amp} sin(${freq}x)${shiftY >= 0 ? ` + ${shiftY}` : ` - ${Math.abs(shiftY)}`}` },
          { label: 'Amplitude |a|', value: `${amp}` },
          { label: 'Period T = 2π / b', value: periodStr },
          { label: 'Range [c - |a|, c + |a|]', value: `[${shiftY - amp}, ${shiftY + amp}]` },
        ]}
      />
    </div>
  );
}

function FirstPrinciplesExplorer() {
  const [h, setH] = useState(1.2);
  const x0 = 1;
  const f = (x: number) => 0.4 * x * x + 0.5;
  const y0 = f(x0);
  const x1 = x0 + h;
  const y1 = f(x1);
  const secantSlope = (y1 - y0) / h;
  const exactSlope = 0.8 * x0;

  const toX = (x: number) => 110 + x * 92;
  const toY = (y: number) => 184 - y * 44;

  let curve = '';
  for (let i = 0; i <= 60; i++) {
    const x = -0.3 + (3.6 * i) / 60;
    curve += `${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(f(x)).toFixed(1)} `;
  }

  return (
    <div className="mt-6 rounded-lg border border-line bg-surface p-4 space-y-4">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-display text-xs font-semibold text-ink-strong">
          Interactive First-Principles Limit Explorer (f(x) = 0.4x² + 0.5 at x = 1)
        </h3>
        <span className="font-mono text-[11px] text-ink-faint">
          h -&gt; 0
        </span>
      </div>

      <svg viewBox="0 0 540 200" className="w-full h-auto" role="img" aria-label="Secant line converging onto tangent line as h approaches zero">
        <line x1={40} y1={184} x2={500} y2={184} stroke="#525252" strokeWidth={1.25} />
        <line x1={110} y1={16} x2={110} y2={194} stroke="#525252" strokeWidth={1.25} />
        <path d={curve} fill="none" stroke="#ffffff" strokeWidth={2} />
        <line
          x1={toX(0)}
          y1={toY(y0 + exactSlope * (0 - x0))}
          x2={toX(2.8)}
          y2={toY(y0 + exactSlope * (2.8 - x0))}
          stroke="#38bdf8"
          strokeDasharray="4 3"
          strokeWidth={1.6}
        />
        <line
          x1={toX(0.2)}
          y1={toY(y0 + secantSlope * (0.2 - x0))}
          x2={toX(3.0)}
          y2={toY(y0 + secantSlope * (3.0 - x0))}
          stroke="#f59e0b"
          strokeWidth={2}
        />
        <circle cx={toX(x0)} cy={toY(y0)} r={4} fill="#38bdf8" />
        <circle cx={toX(x1)} cy={toY(y1)} r={4} fill="#f59e0b" />
        <text x={toX(x0) - 18} y={toY(y0) - 10} fill="#38bdf8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          P(1, {y0.toFixed(2)})
        </text>
        <text x={toX(x1) + 6} y={toY(y1) - 8} fill="#f59e0b" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          Q({x1.toFixed(2)}, {y1.toFixed(2)})
        </text>
      </svg>

      <div className="space-y-3">
        <SliderRow
          label="Horizontal step (h)"
          valueDisplay={`${h.toFixed(2)}`}
          min={0.05}
          max={1.8}
          step={0.05}
          value={h}
          onChange={setH}
        />
      </div>

      <VerticalSteps
        steps={[
          { label: 'f(1 + h) - f(1)', value: `${(y1 - y0).toFixed(4)}` },
          { label: 'Secant gradient [f(1+h) - f(1)] / h', value: `${secantSlope.toFixed(4)}` },
          { label: 'True tangent gradient lim(h->0)', value: `${exactSlope.toFixed(4)}` },
        ]}
      />
    </div>
  );
}

function TrapezoidalExplorer() {
  const [n, setN] = useState(4);
  const f = (x: number) => 0.25 * x * x + 1;
  const a = 0;
  const b = 4;
  const h = (b - a) / n;

  let approx = 0;
  for (let i = 0; i <= n; i++) {
    const x = a + i * h;
    approx += (i === 0 || i === n ? 1 : 2) * f(x);
  }
  approx *= h / 2;
  const exact = 9.3333;

  const toX = (x: number) => 70 + x * 96;
  const toY = (y: number) => 176 - y * 28;

  let curve = '';
  for (let i = 0; i <= 60; i++) {
    const x = (4 * i) / 60;
    curve += `${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(f(x)).toFixed(1)} `;
  }

  return (
    <div className="mt-6 rounded-lg border border-line bg-surface p-4 space-y-4">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-display text-xs font-semibold text-ink-strong">
          Interactive Trapezoidal Rule Explorer: ∫₀⁴ (0.25x² + 1) dx
        </h3>
        <span className="font-mono text-[11px] text-ink-faint">
          Exact = 9.3333
        </span>
      </div>

      <svg viewBox="0 0 540 198" className="w-full h-auto" role="img" aria-label="Trapezoidal rule strips approximating curve area">
        <line x1={70} y1={176} x2={490} y2={176} stroke="#525252" strokeWidth={1.25} />
        <line x1={70} y1={20} x2={70} y2={176} stroke="#525252" strokeWidth={1.25} />
        {Array.from({ length: n }).map((_, idx) => {
          const x0 = a + idx * h;
          const x1 = x0 + h;
          return (
            <polygon
              key={idx}
              points={`${toX(x0)},176 ${toX(x0)},${toY(f(x0))} ${toX(x1)},${toY(f(x1))} ${toX(x1)},176`}
              fill="rgba(56, 189, 248, 0.16)"
              stroke="#38bdf8"
              strokeWidth={1.2}
            />
          );
        })}
        <path d={curve} fill="none" stroke="#ffffff" strokeWidth={2.2} />
      </svg>

      <div className="space-y-1.5">
        <div className="text-xs font-medium text-ink-secondary">
          Subintervals (n)
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[1, 2, 4, 6, 8].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setN(val)}
              className={`rounded-md px-3 py-1 font-mono text-xs transition-colors ${
                n === val
                  ? 'bg-accent text-accent-fg font-semibold'
                  : 'border border-line bg-subtle text-ink-muted hover:text-ink-primary'
              }`}
            >
              n = {val}
            </button>
          ))}
        </div>
      </div>

      <VerticalSteps
        steps={[
          { label: 'Strip width h = (4 - 0) / n', value: `${h.toFixed(3)}` },
          { label: 'Trapezoidal estimate', value: `${approx.toFixed(4)}` },
          { label: 'Exact integral (x³/12 + x)₀⁴', value: `${exact.toFixed(4)}` },
          { label: 'Absolute error', value: `${Math.abs(approx - exact).toFixed(4)}` },
        ]}
      />
    </div>
  );
}

function AnnuityGrowthExplorer() {
  const [monthly, setMonthly] = useState(500);
  const [annualRate, setAnnualRate] = useState(6);
  const [years, setYears] = useState(20);

  const r = annualRate / 100 / 12;
  const n = years * 12;
  const futureValue =
    r > 0 ? monthly * ((Math.pow(1 + r, n) - 1) / r) : monthly * n;
  const contributed = monthly * n;
  const interestEarned = futureValue - contributed;
  const contribPct = futureValue > 0 ? (contributed / futureValue) * 100 : 100;

  return (
    <div className="mt-6 rounded-lg border border-line bg-surface p-4 space-y-4">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-display text-xs font-semibold text-ink-strong">
          Interactive Superannuation / Annuity Explorer
        </h3>
        <span className="font-mono text-[11px] text-ink-faint">
          End-of-month compounding
        </span>
      </div>

      {/* Simple stacked proportion bar */}
      <div className="space-y-1.5">
        <div className="h-5 w-full overflow-hidden rounded-md border border-line bg-subtle flex">
          <div
            style={{ width: `${contribPct.toFixed(1)}%` }}
            className="h-full bg-neutral-400"
          />
          <div
            style={{ width: `${(100 - contribPct).toFixed(1)}%` }}
            className="h-full bg-sky-400"
          />
        </div>
        <div className="flex flex-wrap justify-between gap-2 font-mono text-[11px] text-ink-muted">
          <span>Contributions: {contribPct.toFixed(1)}%</span>
          <span className="text-sky-400">
            Compound Interest: {(100 - contribPct).toFixed(1)}%
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <SliderRow label="Monthly Deposit (M)" valueDisplay={`$${monthly}`} min={100} max={2000} step={50} value={monthly} onChange={setMonthly} />
        <SliderRow label="Annual Rate" valueDisplay={`${annualRate.toFixed(1)}% p.a.`} min={2} max={12} step={0.5} value={annualRate} onChange={setAnnualRate} />
        <SliderRow label="Term (years)" valueDisplay={`${years} yrs (${n} months)`} min={5} max={40} step={1} value={years} onChange={setYears} />
      </div>

      <VerticalSteps
        steps={[
          { label: 'Total Contributions (M × n)', value: `$${Math.round(contributed).toLocaleString()}` },
          { label: 'Compound Interest Earned', value: `$${Math.round(interestEarned).toLocaleString()}` },
          { label: 'Future Value A = M[(1+r)ⁿ - 1]/r', value: `$${Math.round(futureValue).toLocaleString()}` },
        ]}
      />
    </div>
  );
}

function NormalCdfApprox(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const p =
    d *
    t *
    (0.3193815 +
      t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - p : p;
}

function NormalDistributionExplorer() {
  const [mean, setMean] = useState(70);
  const [sd, setSd] = useState(10);
  const [score, setScore] = useState(80);

  const z = (score - mean) / sd;
  const probLess = NormalCdfApprox(z);

  const toX = (zv: number) => 270 + zv * 58;
  const toY = (yv: number) => 168 - yv * 124;
  const pdf = (zv: number) => Math.exp(-0.5 * zv * zv);

  let curve = '';
  for (let i = 0; i <= 100; i++) {
    const zv = -3.5 + (7 * i) / 100;
    curve += `${i === 0 ? 'M' : 'L'} ${toX(zv).toFixed(1)} ${toY(pdf(zv)).toFixed(1)} `;
  }

  const clampedZ = Math.max(-3.5, Math.min(3.5, z));
  let shaded = `M ${toX(-3.5).toFixed(1)} 168 `;
  for (let i = 0; i <= 60; i++) {
    const zv = -3.5 + ((clampedZ + 3.5) * i) / 60;
    shaded += `L ${toX(zv).toFixed(1)} ${toY(pdf(zv)).toFixed(1)} `;
  }
  shaded += `L ${toX(clampedZ).toFixed(1)} 168 Z`;

  return (
    <div className="mt-6 rounded-lg border border-line bg-surface p-4 space-y-4">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-display text-xs font-semibold text-ink-strong">
          Interactive Normal Distribution &amp; z-Score Explorer
        </h3>
        <span className="font-mono text-[11px] text-ink-faint">
          X ~ N(μ, σ²)
        </span>
      </div>

      <svg viewBox="0 0 540 194" className="w-full h-auto" role="img" aria-label="Live normal distribution curve shaded up to z-score">
        <line x1={30} y1={168} x2={510} y2={168} stroke="#525252" strokeWidth={1.25} />
        <path d={shaded} fill="rgba(56, 189, 248, 0.24)" />
        <path d={curve} fill="none" stroke="#ffffff" strokeWidth={2.2} />
        <line x1={toX(clampedZ)} y1={168} x2={toX(clampedZ)} y2={toY(pdf(clampedZ))} stroke="#38bdf8" strokeWidth={1.8} />
        <text x={toX(clampedZ)} y={184} textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          z = {z.toFixed(2)}
        </text>
      </svg>

      <div className="space-y-3">
        <SliderRow label="Mean (μ)" valueDisplay={`${mean}`} min={40} max={100} step={5} value={mean} onChange={setMean} />
        <SliderRow label="Standard Deviation (σ)" valueDisplay={`${sd}`} min={5} max={20} step={1} value={sd} onChange={setSd} />
        <SliderRow label="Raw Score (x)" valueDisplay={`${score}`} min={20} max={130} step={1} value={score} onChange={setScore} />
      </div>

      <VerticalSteps
        steps={[
          { label: 'z-score = (x - μ) / σ', value: `${z.toFixed(2)}` },
          { label: 'P(X ≤ x) = Φ(z)', value: `${(probLess * 100).toFixed(2)}%` },
          { label: 'Upper tail P(X > x) = 1 - Φ(z)', value: `${((1 - probLess) * 100).toFixed(2)}%` },
        ]}
      />
    </div>
  );
}

export function MathPhysicsInteractive({ dotPointId }: { dotPointId: string }) {
  switch (dotPointId) {
    case 'phys-m5-projectile-components':
      return <ProjectileExplorer />;
    case 'phys-m5-orbital-velocity-period':
      return <OrbitalMechanicsExplorer />;
    case 'ma-f2-combined-transformations':
      return <FunctionTransformationExplorer />;
    case 'ma-t3-phase-shift-combined':
      return <TrigWaveExplorer />;
    case 'ma-c1-first-principles':
      return <FirstPrinciplesExplorer />;
    case 'ma-c4-trapezoidal-rule':
      return <TrapezoidalExplorer />;
    case 'ma-m1-superannuation-annuities':
      return <AnnuityGrowthExplorer />;
    case 'ma-s3-normal-empirical-zscores':
      return <NormalDistributionExplorer />;
    default:
      return null;
  }
}
