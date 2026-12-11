import { useState } from 'react';

function NumberField({
  label,
  value,
  onChange,
  step = 1000,
  min = 0,
  prefix = '$',
}: {
  label: string;
  value: number;
  onChange: (next: number) => void;
  step?: number;
  min?: number;
  prefix?: string;
}) {
  return (
    <label className="block space-y-1">
      <span className="block text-[11px] font-medium text-ink-muted">
        {label}
      </span>
      <div className="relative">
        {prefix && (
          <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 font-mono text-xs text-ink-faint">
            {prefix}
          </span>
        )}
        <input
          type="number"
          min={min}
          step={step}
          value={value}
          onChange={(e) => {
            const parsed = Number(e.target.value);
            if (!Number.isNaN(parsed)) onChange(Math.max(min, parsed));
          }}
          className={`w-full rounded-md border border-line bg-canvas py-1.5 pr-2.5 font-mono text-xs tabular-nums text-ink-strong focus:border-line-focus focus:outline-none ${
            prefix ? 'pl-6' : 'pl-2.5'
          }`}
        />
      </div>
    </label>
  );
}

function LiquidityGearingCalculator() {
  const [currentAssets, setCurrentAssets] = useState(450000);
  const [currentLiabilities, setCurrentLiabilities] = useState(250000);
  const [totalLiabilities, setTotalLiabilities] = useState(900000);
  const [totalEquity, setTotalEquity] = useState(600000);

  const currentRatio =
    currentLiabilities > 0 ? currentAssets / currentLiabilities : 0;
  const debtToEquityPct =
    totalEquity > 0 ? (totalLiabilities / totalEquity) * 100 : 0;

  const liquidityStatus =
    currentRatio >= 2
      ? 'Strong short-term liquidity (>= 2:1)'
      : currentRatio >= 1.2
      ? 'Adequate working capital buffer'
      : 'Tight short-term liquidity risk';

  const gearingStatus =
    debtToEquityPct > 100
      ? 'High gearing (debt exceeds equity)'
      : debtToEquityPct >= 50
      ? 'Moderate gearing'
      : 'Conservative low gearing';

  return (
    <div className="mt-6 rounded-lg border border-line bg-surface p-4 space-y-4">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-display text-xs font-semibold text-ink-strong">
          Interactive Liquidity &amp; Gearing Calculator
        </h3>
        <span className="font-mono text-[11px] text-ink-faint">
          Adjust inputs to test ratios
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <NumberField
          label="Current Assets"
          value={currentAssets}
          onChange={setCurrentAssets}
        />
        <NumberField
          label="Current Liabilities"
          value={currentLiabilities}
          onChange={setCurrentLiabilities}
        />
        <NumberField
          label="Total Liabilities"
          value={totalLiabilities}
          onChange={setTotalLiabilities}
        />
        <NumberField
          label="Total Equity"
          value={totalEquity}
          onChange={setTotalEquity}
        />
      </div>

      <div className="grid gap-3 border-t border-line-subtle pt-3 sm:grid-cols-2">
        <div>
          <div className="text-[11px] text-ink-subtle">Current Ratio (CA ÷ CL)</div>
          <div className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-ink-strong">
            {currentLiabilities > 0 ? `${currentRatio.toFixed(2)} : 1` : 'Undefined'}
          </div>
          <div className="text-xs text-ink-muted">{liquidityStatus}</div>
        </div>
        <div>
          <div className="text-[11px] text-ink-subtle">
            Debt-to-Equity (TL ÷ Equity)
          </div>
          <div className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-ink-strong">
            {totalEquity > 0 ? `${debtToEquityPct.toFixed(1)}%` : 'Undefined'}
          </div>
          <div className="text-xs text-ink-muted">{gearingStatus}</div>
        </div>
      </div>
    </div>
  );
}

function ProfitabilityEfficiencyCalculator({
  mode,
}: {
  mode: 'profitability' | 'efficiency';
}) {
  const [sales, setSales] = useState(1000000);
  const [grossProfit, setGrossProfit] = useState(420000);
  const [netProfit, setNetProfit] = useState(120000);
  const [totalEquity, setTotalEquity] = useState(600000);
  const [expenses, setExpenses] = useState(250000);
  const [receivables, setReceivables] = useState(80000);

  const gpRatio = sales > 0 ? (grossProfit / sales) * 100 : 0;
  const npRatio = sales > 0 ? (netProfit / sales) * 100 : 0;
  const roe = totalEquity > 0 ? (netProfit / totalEquity) * 100 : 0;
  const expRatio = sales > 0 ? (expenses / sales) * 100 : 0;
  const arTurnover = receivables > 0 ? sales / receivables : 0;
  const debtorDays = arTurnover > 0 ? 365 / arTurnover : 0;

  return (
    <div className="mt-6 rounded-lg border border-line bg-surface p-4 space-y-4">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-display text-xs font-semibold text-ink-strong">
          {mode === 'profitability'
            ? 'Interactive Profitability Ratio Calculator'
            : 'Interactive Efficiency & Debtor Days Calculator'}
        </h3>
        <span className="font-mono text-[11px] text-ink-faint">
          Live NESA ratio outputs
        </span>
      </div>

      {mode === 'profitability' ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <NumberField label="Sales Revenue" value={sales} onChange={setSales} />
            <NumberField
              label="Gross Profit"
              value={grossProfit}
              onChange={setGrossProfit}
            />
            <NumberField label="Net Profit" value={netProfit} onChange={setNetProfit} />
            <NumberField
              label="Total Equity"
              value={totalEquity}
              onChange={setTotalEquity}
            />
          </div>

          <div className="grid gap-3 border-t border-line-subtle pt-3 sm:grid-cols-3">
            <div>
              <div className="text-[11px] text-ink-subtle">Gross Profit Ratio</div>
              <div className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-ink-strong">
                {gpRatio.toFixed(1)}%
              </div>
            </div>
            <div>
              <div className="text-[11px] text-ink-subtle">Net Profit Ratio</div>
              <div className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-ink-strong">
                {npRatio.toFixed(1)}%
              </div>
            </div>
            <div>
              <div className="text-[11px] text-ink-subtle">Return on Equity</div>
              <div className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-ink-strong">
                {roe.toFixed(1)}%
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <NumberField label="Sales Revenue" value={sales} onChange={setSales} />
            <NumberField
              label="Total Expenses"
              value={expenses}
              onChange={setExpenses}
            />
            <NumberField
              label="Accounts Receivable"
              value={receivables}
              onChange={setReceivables}
            />
          </div>

          <div className="grid gap-3 border-t border-line-subtle pt-3 sm:grid-cols-3">
            <div>
              <div className="text-[11px] text-ink-subtle">Expense Ratio</div>
              <div className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-ink-strong">
                {expRatio.toFixed(1)}%
              </div>
            </div>
            <div>
              <div className="text-[11px] text-ink-subtle">AR Turnover</div>
              <div className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-ink-strong">
                {arTurnover.toFixed(1)}x / yr
              </div>
            </div>
            <div>
              <div className="text-[11px] text-ink-subtle">
                Debtor Days (365 ÷ Turnover)
              </div>
              <div className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-ink-strong">
                {debtorDays.toFixed(1)} days
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function BreakEvenExplorer() {
  const [fixedCosts, setFixedCosts] = useState(60000);
  const [price, setPrice] = useState(50);
  const [variableCost, setVariableCost] = useState(20);

  const contribution = price - variableCost;
  const breakEvenUnits =
    contribution > 0 ? Math.ceil(fixedCosts / contribution) : null;
  const breakEvenRevenue =
    breakEvenUnits !== null ? breakEvenUnits * price : null;

  const maxUnits =
    breakEvenUnits !== null ? Math.max(breakEvenUnits * 2, 100) : 4000;
  const maxDollars = Math.max(maxUnits * price, fixedCosts + maxUnits * variableCost, 1000);

  const toX = (q: number) => 64 + (q / maxUnits) * 440;
  const toY = (d: number) => 176 - (d / maxDollars) * 140;

  return (
    <div className="mt-6 rounded-lg border border-line bg-surface p-4 space-y-4">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="font-display text-xs font-semibold text-ink-strong">
          Interactive Break-Even Cost-Volume Explorer
        </h3>
        <span className="font-mono text-[11px] text-ink-faint">
          BEP = FC ÷ (P - VC)
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <NumberField
          label="Fixed Costs"
          value={fixedCosts}
          onChange={setFixedCosts}
          step={5000}
        />
        <NumberField
          label="Selling Price / Unit"
          value={price}
          onChange={setPrice}
          step={5}
          min={1}
        />
        <NumberField
          label="Variable Cost / Unit"
          value={variableCost}
          onChange={setVariableCost}
          step={5}
        />
      </div>

      <svg
        viewBox="0 0 540 205"
        className="w-full h-auto"
        role="img"
        aria-label="Live break-even chart showing total revenue and total cost lines"
      >
        <line x1={64} y1={176} x2={512} y2={176} stroke="#525252" strokeWidth={1.25} />
        <line x1={64} y1={24} x2={64} y2={176} stroke="#525252" strokeWidth={1.25} />

        {/* Fixed cost line */}
        <line
          x1={64}
          y1={toY(fixedCosts)}
          x2={toX(maxUnits)}
          y2={toY(fixedCosts)}
          stroke="#525252"
          strokeDasharray="4 4"
          strokeWidth={1.3}
        />

        {/* Total Cost line */}
        <line
          x1={64}
          y1={toY(fixedCosts)}
          x2={toX(maxUnits)}
          y2={toY(fixedCosts + maxUnits * variableCost)}
          stroke="#f59e0b"
          strokeWidth={2}
        />

        {/* Total Revenue line */}
        <line
          x1={64}
          y1={176}
          x2={toX(maxUnits)}
          y2={toY(maxUnits * price)}
          stroke="#38bdf8"
          strokeWidth={2}
        />

        {breakEvenUnits !== null && breakEvenRevenue !== null && (
          <g>
            <line
              x1={toX(breakEvenUnits)}
              y1={176}
              x2={toX(breakEvenUnits)}
              y2={toY(breakEvenRevenue)}
              stroke="#34d399"
              strokeDasharray="3 3"
              strokeWidth={1.4}
            />
            <circle
              cx={toX(breakEvenUnits)}
              cy={toY(breakEvenRevenue)}
              r={4.5}
              fill="#34d399"
            />
            <text
              x={toX(breakEvenUnits) + 8}
              y={toY(breakEvenRevenue) - 8}
              fill="#34d399"
              fontSize="10.5"
              fontFamily="JetBrains Mono, monospace"
            >
              BEP ({breakEvenUnits.toLocaleString()} units)
            </text>
          </g>
        )}

        <text x={450} y={toY(maxUnits * price) + 12} fill="#38bdf8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          Total Revenue
        </text>
        <text x={450} y={toY(fixedCosts + maxUnits * variableCost) - 6} fill="#f59e0b" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          Total Cost
        </text>
        <text x={70} y={toY(fixedCosts) - 5} fill="#a3a3a3" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Fixed Costs
        </text>
      </svg>

      <div className="grid gap-3 border-t border-line-subtle pt-3 sm:grid-cols-3">
        <div>
          <div className="text-[11px] text-ink-subtle">Contribution Margin</div>
          <div className="mt-0.5 font-mono text-base font-semibold tabular-nums text-ink-strong">
            ${contribution.toLocaleString()} / unit
          </div>
        </div>
        <div>
          <div className="text-[11px] text-ink-subtle">Break-Even Volume</div>
          <div className="mt-0.5 font-mono text-base font-semibold tabular-nums text-ink-strong">
            {breakEvenUnits !== null
              ? `${breakEvenUnits.toLocaleString()} units`
              : 'Price must exceed VC'}
          </div>
        </div>
        <div>
          <div className="text-[11px] text-ink-subtle">Break-Even Revenue</div>
          <div className="mt-0.5 font-mono text-base font-semibold tabular-nums text-ink-strong">
            {breakEvenRevenue !== null
              ? `$${breakEvenRevenue.toLocaleString()}`
              : 'N/A'}
          </div>
        </div>
      </div>
    </div>
  );
}

export function BusinessInteractive({ dotPointId }: { dotPointId: string }) {
  if (dotPointId === 'fin-ratios-liquidity-gearing') {
    return <LiquidityGearingCalculator />;
  }
  if (dotPointId === 'fin-ratios-profitability') {
    return <ProfitabilityEfficiencyCalculator mode="profitability" />;
  }
  if (dotPointId === 'fin-ratios-efficiency-comparative') {
    return <ProfitabilityEfficiencyCalculator mode="efficiency" />;
  }
  if (dotPointId === 'fin-profitability-mgmt') {
    return <BreakEvenExplorer />;
  }
  return null;
}
