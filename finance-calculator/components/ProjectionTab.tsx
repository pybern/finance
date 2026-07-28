"use client";

import { useState } from "react";
import {
  emergencyFundMonths,
  modeSpend,
  modeSurplus,
  projectNetWorth,
  simulatePayoff,
  totalMonthlyIncome,
} from "@/lib/calc";
import { formatCurrency, formatMonths, monthsFromNow } from "@/lib/format";
import type { FinanceState } from "@/lib/types";
import { LineChart, type ChartSeries } from "./LineChart";
import { Callout, Card, EmptyState, Stat } from "./ui";

const HORIZONS = [6, 12, 24] as const;
const MODE_COLORS = ["#34d399", "#38bdf8", "#fbbf24", "#c084fc", "#fb7185"];

export function ProjectionTab({
  state,
  now,
}: {
  state: FinanceState;
  now: Date;
}) {
  const [horizon, setHorizon] = useState<number>(24);
  const { modes, categories, currency } = state;
  const fmt = (v: number) => formatCurrency(v, currency);

  const income = totalMonthlyIncome(state.incomes);
  const hasData =
    income > 0 || state.assets.length > 0 || state.debts.length > 0;

  if (!hasData) {
    return (
      <EmptyState
        message="Nothing to project yet."
        hint="Add assets, income, and a spending plan first — or load the sample data from the header."
      />
    );
  }

  const payoff = simulatePayoff(state.debts, state.extraPayment, state.strategy);
  const efMonths = emergencyFundMonths(state);

  const series: ChartSeries[] = modes.map((mode, i) => ({
    label: mode.name,
    color: MODE_COLORS[i % MODE_COLORS.length],
    points: projectNetWorth(state, mode, horizon).map((p) => ({
      x: p.month,
      y: p.netWorth,
    })),
  }));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat
          label="Monthly income"
          value={fmt(income)}
        />
        <Stat
          label="Debt-free"
          value={
            state.debts.length === 0 || payoff.months === 0
              ? "already"
              : payoff.months === null
                ? "never at current pace"
                : monthsFromNow(payoff.months, now)
          }
          tone={payoff.months === null ? "negative" : "positive"}
        />
        <Stat
          label="Emergency fund coverage"
          value={efMonths === null ? "—" : formatMonths(efMonths)}
          sub="liquid assets ÷ leanest burn rate"
          tone={
            efMonths === null ? "neutral" : efMonths >= 3 ? "positive" : "warning"
          }
        />
        <Stat
          label="Total interest ahead"
          value={fmt(payoff.totalInterest)}
          sub="until debt-free at current plan"
        />
      </div>

      {efMonths !== null && efMonths < 3 && (
        <Callout tone="warning">
          Your liquid assets cover {formatMonths(efMonths)} of survival
          spending — the usual recommendation is 3–6 months before
          aggressively paying down low-interest debt or investing.
        </Callout>
      )}

      <Card
        title="Net worth projection by mode"
        subtitle="Each line assumes you run that spending mode every month: income in, planned spend out, debt payments per your payoff strategy, the rest accumulating in assets."
        actions={
          <div className="flex overflow-hidden rounded-lg border border-zinc-700">
            {HORIZONS.map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setHorizon(h)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                  horizon === h
                    ? "bg-zinc-700 text-white"
                    : "bg-zinc-900 text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {h} mo
              </button>
            ))}
          </div>
        }
      >
        <div className="mb-3 flex flex-wrap gap-4">
          {series.map((s) => (
            <span key={s.label} className="flex items-center gap-1.5 text-xs text-zinc-400">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: s.color }}
              />
              {s.label}
            </span>
          ))}
        </div>
        <LineChart
          series={series}
          height={240}
          formatY={(v) => formatCurrency(v, currency, { compact: true })}
          formatX={(m) => (m === 0 ? "now" : monthsFromNow(m, now))}
        />
      </Card>

      <Card
        title="Where each mode lands you"
        subtitle="Projected net worth if you held each mode consistently."
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="text-left text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                <th className="pb-2 pr-3">Mode</th>
                <th className="pb-2 pr-3 text-right">Spend / mo</th>
                <th className="pb-2 pr-3 text-right">Surplus / mo</th>
                {HORIZONS.map((h) => (
                  <th key={h} className="pb-2 pr-3 text-right">
                    In {h} mo
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {modes.map((mode, i) => {
                const surplus = modeSurplus(state, mode);
                const projection = projectNetWorth(state, mode, 24);
                return (
                  <tr key={mode.id} className="border-t border-zinc-800/60">
                    <td className="py-2 pr-3 font-medium text-zinc-200">
                      <span
                        className="mr-2 inline-block h-2 w-2 rounded-full"
                        style={{
                          backgroundColor: MODE_COLORS[i % MODE_COLORS.length],
                        }}
                      />
                      {mode.name}
                      {mode.id === state.activeModeId && (
                        <span className="ml-2 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-medium text-emerald-400">
                          active
                        </span>
                      )}
                    </td>
                    <td className="py-2 pr-3 text-right tabular-nums text-zinc-300">
                      {fmt(modeSpend(mode, categories))}
                    </td>
                    <td
                      className={`py-2 pr-3 text-right tabular-nums ${
                        surplus >= 0 ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      {formatCurrency(surplus, currency, { signed: true })}
                    </td>
                    {HORIZONS.map((h) => (
                      <td
                        key={h}
                        className="py-2 pr-3 text-right tabular-nums text-zinc-100"
                      >
                        {fmt(projection[h].netWorth)}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-zinc-500">
          Projections are straight-line estimates: no investment returns, raises,
          or inflation — useful for comparing modes, not for predicting the future.
        </p>
      </Card>
    </div>
  );
}
