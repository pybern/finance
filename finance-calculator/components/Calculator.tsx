"use client";

import { useMemo, useState } from "react";
import {
  modeSurplus,
  netWorth,
  simulatePayoff,
  totalMonthlyIncome,
} from "@/lib/calc";
import { defaultState, sampleState } from "@/lib/defaults";
import { CURRENCIES, formatCurrency, monthsFromNow } from "@/lib/format";
import { useFinanceState } from "@/lib/useFinanceState";
import { BudgetTab } from "./BudgetTab";
import { IncomeDebtTab } from "./IncomeDebtTab";
import { NetWorthTab } from "./NetWorthTab";
import { ProjectionTab } from "./ProjectionTab";
import { Button, Select, Stat } from "./ui";

const TABS = [
  { id: "net-worth", label: "1 · Net Worth" },
  { id: "budget", label: "2 · Budget Modes" },
  { id: "income-debt", label: "3 · Income & Debt" },
  { id: "projection", label: "4 · Projection" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function Calculator() {
  const { state, loaded, update, reset } = useFinanceState();
  const [tab, setTab] = useState<TabId>("net-worth");
  const now = useMemo(() => new Date(), []);

  if (!loaded) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-zinc-500">
        Loading…
      </div>
    );
  }

  const fmt = (v: number) => formatCurrency(v, state.currency);
  const activeMode =
    state.modes.find((m) => m.id === state.activeModeId) ?? state.modes[0];
  const surplus = activeMode ? modeSurplus(state, activeMode) : 0;
  const payoff = simulatePayoff(state.debts, state.extraPayment, state.strategy);
  const worth = netWorth(state.assets, state.debts);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-zinc-50">
            Finance Calculator
          </h1>
          <p className="mt-0.5 text-xs text-zinc-500">
            Current position → spending modes → income & debt → where you land.
            Data stays in your browser.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select
            value={state.currency}
            options={CURRENCIES.map((c) => ({ value: c, label: c }))}
            onChange={(currency) => update({ currency })}
            className="w-24"
          />
          <Button onClick={() => reset(sampleState())}>Load sample</Button>
          <Button
            variant="ghost"
            onClick={() => {
              if (window.confirm("Clear all data and start over?")) {
                reset(defaultState());
              }
            }}
          >
            Reset
          </Button>
        </div>
      </header>

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat
          label="Net worth"
          value={fmt(worth)}
          tone={worth >= 0 ? "positive" : "negative"}
        />
        <Stat
          label="Monthly income"
          value={fmt(totalMonthlyIncome(state.incomes))}
        />
        <Stat
          label={`Surplus · ${activeMode?.name ?? "—"} mode`}
          value={formatCurrency(surplus, state.currency, { signed: true })}
          sub="per month, after spend and debt payments"
          tone={surplus >= 0 ? "positive" : "negative"}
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
          tone={payoff.months === null ? "negative" : "neutral"}
        />
      </div>

      <nav className="mb-5 flex flex-wrap gap-1 rounded-xl border border-zinc-800 bg-zinc-900/60 p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
              tab === t.id
                ? "bg-zinc-700 text-white"
                : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {tab === "net-worth" && <NetWorthTab state={state} update={update} />}
      {tab === "budget" && <BudgetTab state={state} update={update} />}
      {tab === "income-debt" && (
        <IncomeDebtTab state={state} update={update} now={now} />
      )}
      {tab === "projection" && <ProjectionTab state={state} now={now} />}
    </div>
  );
}
