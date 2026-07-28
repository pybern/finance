"use client";

import {
  monthlyAmount,
  reliableMonthlyIncome,
  simulatePayoff,
  totalDebt,
  totalMinPayments,
  totalMonthlyIncome,
} from "@/lib/calc";
import { uid } from "@/lib/defaults";
import { formatCurrency, formatMonths, monthsFromNow } from "@/lib/format";
import type {
  Debt,
  FinanceState,
  Frequency,
  IncomeStream,
  Strategy,
} from "@/lib/types";
import { FREQUENCY_LABELS } from "@/lib/types";
import { LineChart } from "./LineChart";
import {
  Button,
  Callout,
  Card,
  EmptyState,
  MoneyInput,
  Select,
  Stat,
  TextInput,
} from "./ui";

const frequencyOptions = (
  Object.entries(FREQUENCY_LABELS) as [Frequency, string][]
).map(([value, label]) => ({ value, label }));

const reliabilityOptions = [
  { value: "guaranteed" as const, label: "Guaranteed" },
  { value: "variable" as const, label: "Variable" },
];

export function IncomeDebtTab({
  state,
  update,
  now,
}: {
  state: FinanceState;
  update: (patch: Partial<FinanceState>) => void;
  now: Date;
}) {
  const { incomes, debts, currency, strategy, extraPayment } = state;
  const fmt = (v: number) => formatCurrency(v, currency);

  const income = totalMonthlyIncome(incomes);
  const reliable = reliableMonthlyIncome(incomes);

  const setIncome = (id: string, patch: Partial<IncomeStream>) =>
    update({
      incomes: incomes.map((i) => (i.id === id ? { ...i, ...patch } : i)),
    });
  const setDebt = (id: string, patch: Partial<Debt>) =>
    update({ debts: debts.map((d) => (d.id === id ? { ...d, ...patch } : d)) });

  const chosen = simulatePayoff(debts, extraPayment, strategy);
  const other: Strategy = strategy === "avalanche" ? "snowball" : "avalanche";
  const alternative = simulatePayoff(debts, extraPayment, other);
  const minimumsOnly = simulatePayoff(debts, 0, strategy);
  const interestSaved =
    minimumsOnly.months !== null && chosen.months !== null
      ? minimumsOnly.totalInterest - chosen.totalInterest
      : null;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Monthly income" value={fmt(income)} tone="positive" />
        <Stat
          label="Guaranteed income"
          value={fmt(reliable)}
          sub="salary and other reliable streams"
        />
        <Stat
          label="Total debt"
          value={fmt(totalDebt(debts))}
          tone={totalDebt(debts) > 0 ? "negative" : "neutral"}
        />
        <Stat
          label="Debt minimums"
          value={`${fmt(totalMinPayments(debts))}/mo`}
        />
      </div>

      <Card
        title="Income streams"
        subtitle="Everything coming in. Amounts are normalized to monthly."
        actions={
          <Button
            variant="primary"
            onClick={() =>
              update({
                incomes: [
                  ...incomes,
                  {
                    id: uid(),
                    name: "",
                    amount: 0,
                    frequency: "monthly",
                    reliability: "guaranteed",
                  },
                ],
              })
            }
          >
            + Add income
          </Button>
        }
      >
        {incomes.length === 0 ? (
          <EmptyState
            message="No income streams yet."
            hint="Add salary, freelance work, dividends, rental income…"
          />
        ) : (
          <div className="space-y-2">
            <div className="hidden grid-cols-[1fr_120px_140px_130px_110px_36px] gap-2 px-1 text-[11px] font-medium uppercase tracking-wider text-zinc-500 sm:grid">
              <span>Name</span>
              <span className="text-right">Amount</span>
              <span>Frequency</span>
              <span>Reliability</span>
              <span className="text-right">Per month</span>
              <span />
            </div>
            {incomes.map((i) => (
              <div
                key={i.id}
                className="grid grid-cols-2 items-center gap-2 rounded-lg border border-zinc-800/60 bg-zinc-900/40 p-2 sm:grid-cols-[1fr_120px_140px_130px_110px_36px] sm:border-0 sm:bg-transparent sm:p-0"
              >
                <TextInput
                  value={i.name}
                  placeholder="e.g. Salary"
                  onChange={(name) => setIncome(i.id, { name })}
                  className="col-span-2 sm:col-span-1"
                />
                <MoneyInput
                  value={i.amount}
                  onChange={(amount) => setIncome(i.id, { amount })}
                />
                <Select
                  value={i.frequency}
                  options={frequencyOptions}
                  onChange={(frequency) => setIncome(i.id, { frequency })}
                />
                <Select
                  value={i.reliability}
                  options={reliabilityOptions}
                  onChange={(reliability) => setIncome(i.id, { reliability })}
                />
                <span className="text-right text-sm tabular-nums text-emerald-400">
                  {fmt(monthlyAmount(i))}
                </span>
                <Button
                  variant="danger"
                  title="Remove"
                  onClick={() =>
                    update({ incomes: incomes.filter((x) => x.id !== i.id) })
                  }
                >
                  ✕
                </Button>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card
        title="Debts"
        subtitle="Balance, interest rate, and minimum payment for each debt."
        actions={
          <Button
            variant="primary"
            onClick={() =>
              update({
                debts: [
                  ...debts,
                  { id: uid(), name: "", balance: 0, apr: 0, minPayment: 0 },
                ],
              })
            }
          >
            + Add debt
          </Button>
        }
      >
        {debts.length === 0 ? (
          <EmptyState
            message="No debts recorded."
            hint="Add credit cards, loans, or a mortgage to simulate payoff."
          />
        ) : (
          <div className="space-y-2">
            <div className="hidden grid-cols-[1fr_130px_100px_130px_120px_36px] gap-2 px-1 text-[11px] font-medium uppercase tracking-wider text-zinc-500 sm:grid">
              <span>Name</span>
              <span className="text-right">Balance</span>
              <span className="text-right">APR %</span>
              <span className="text-right">Min payment</span>
              <span className="text-right">Paid off</span>
              <span />
            </div>
            {debts.map((d) => {
              const payoffMonth = chosen.payoffMonthByDebt[d.id];
              return (
                <div
                  key={d.id}
                  className="grid grid-cols-2 items-center gap-2 rounded-lg border border-zinc-800/60 bg-zinc-900/40 p-2 sm:grid-cols-[1fr_130px_100px_130px_120px_36px] sm:border-0 sm:bg-transparent sm:p-0"
                >
                  <TextInput
                    value={d.name}
                    placeholder="e.g. Credit card"
                    onChange={(name) => setDebt(d.id, { name })}
                    className="col-span-2 sm:col-span-1"
                  />
                  <MoneyInput
                    value={d.balance}
                    onChange={(balance) => setDebt(d.id, { balance })}
                  />
                  <MoneyInput
                    value={d.apr}
                    onChange={(apr) => setDebt(d.id, { apr })}
                  />
                  <MoneyInput
                    value={d.minPayment}
                    onChange={(minPayment) => setDebt(d.id, { minPayment })}
                  />
                  <span className="text-right text-xs tabular-nums text-zinc-400">
                    {d.balance <= 0
                      ? "—"
                      : payoffMonth !== undefined
                        ? monthsFromNow(payoffMonth, now)
                        : "never"}
                  </span>
                  <Button
                    variant="danger"
                    title="Remove"
                    onClick={() =>
                      update({ debts: debts.filter((x) => x.id !== d.id) })
                    }
                  >
                    ✕
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {totalDebt(debts) > 0 && (
        <Card
          title="Payoff simulator"
          subtitle="Pick a strategy and an extra monthly payment; freed-up minimums roll into the next debt automatically."
        >
          <div className="mb-4 flex flex-wrap items-end gap-4">
            <div>
              <div className="mb-1 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                Strategy
              </div>
              <div className="flex overflow-hidden rounded-lg border border-zinc-700">
                {(["avalanche", "snowball"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => update({ strategy: s })}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                      strategy === s
                        ? "bg-emerald-600 text-white"
                        : "bg-zinc-900 text-zinc-400 hover:text-zinc-100"
                    }`}
                  >
                    {s === "avalanche"
                      ? "Avalanche (highest APR first)"
                      : "Snowball (smallest balance first)"}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-1 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                Extra payment / month
              </div>
              <MoneyInput
                value={extraPayment}
                onChange={(extraPayment) => update({ extraPayment })}
                className="w-36"
              />
            </div>
          </div>

          {chosen.months === null ? (
            <Callout tone="warning">
              At the current payments, interest grows faster than you are
              paying it down — this debt never gets paid off. Increase the
              minimums or the extra payment.
            </Callout>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                <Stat
                  label="Debt-free in"
                  value={formatMonths(chosen.months)}
                  sub={monthsFromNow(chosen.months, now)}
                  tone="positive"
                />
                <Stat
                  label="Total interest paid"
                  value={fmt(chosen.totalInterest)}
                />
                <Stat
                  label={`vs. ${other}`}
                  value={
                    alternative.months === null
                      ? "never pays off"
                      : formatCurrency(
                          alternative.totalInterest - chosen.totalInterest,
                          currency,
                          { signed: true },
                        )
                  }
                  sub="extra interest if you switched"
                />
                <Stat
                  label="Extra payment saves"
                  value={interestSaved !== null ? fmt(interestSaved) : "—"}
                  sub={
                    minimumsOnly.months !== null && chosen.months !== null
                      ? `and ${formatMonths(minimumsOnly.months - chosen.months)} vs. minimums only`
                      : "vs. paying minimums only"
                  }
                  tone="positive"
                />
              </div>
              {chosen.timeline.length > 1 && (
                <div className="mt-4">
                  <LineChart
                    series={[
                      {
                        label: "Total debt",
                        color: "#fb7185",
                        points: chosen.timeline.map((t) => ({
                          x: t.month,
                          y: t.totalBalance,
                        })),
                      },
                    ]}
                    formatY={(v) => formatCurrency(v, currency, { compact: true })}
                    formatX={(m) => monthsFromNow(m, now)}
                  />
                </div>
              )}
            </>
          )}
        </Card>
      )}
    </div>
  );
}
