"use client";

import {
  burnRate,
  essentialSpend,
  modeSpend,
  reliableMonthlyIncome,
  totalMinPayments,
  totalMonthlyIncome,
} from "@/lib/calc";
import { uid } from "@/lib/defaults";
import { formatCurrency } from "@/lib/format";
import type { BudgetMode, FinanceState } from "@/lib/types";
import { Button, Callout, Card, MoneyInput, Stat, TextInput } from "./ui";

export function BudgetTab({
  state,
  update,
}: {
  state: FinanceState;
  update: (patch: Partial<FinanceState>) => void;
}) {
  const { categories, modes, currency, debts, activeModeId } = state;
  const fmt = (v: number) => formatCurrency(v, currency);

  const income = totalMonthlyIncome(state.incomes);
  const reliable = reliableMonthlyIncome(state.incomes);
  const minPayments = totalMinPayments(debts);
  const activeMode = modes.find((m) => m.id === activeModeId) ?? modes[0];

  const setAmount = (modeId: string, categoryId: string, value: number) => {
    update({
      modes: modes.map((m) =>
        m.id === modeId
          ? { ...m, amounts: { ...m.amounts, [categoryId]: value } }
          : m,
      ),
    });
  };

  const setMode = (id: string, patch: Partial<BudgetMode>) => {
    update({ modes: modes.map((m) => (m.id === id ? { ...m, ...patch } : m)) });
  };

  const addMode = () => {
    const mode: BudgetMode = {
      id: uid(),
      name: `Mode ${modes.length + 1}`,
      description: "",
      amounts: {},
    };
    update({ modes: [...modes, mode] });
  };

  const removeMode = (id: string) => {
    const remaining = modes.filter((m) => m.id !== id);
    update({
      modes: remaining,
      activeModeId:
        activeModeId === id && remaining.length > 0
          ? remaining[0].id
          : activeModeId,
    });
  };

  const baselineBurn = activeMode
    ? burnRate(activeMode, categories, debts)
    : 0;

  return (
    <div className="space-y-4">
      {activeMode && (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Stat
            label={`${activeMode.name} · planned spend`}
            value={fmt(modeSpend(activeMode, categories))}
            sub="per month, before debt payments"
          />
          <Stat
            label="Essential burn rate"
            value={fmt(baselineBurn)}
            sub="essentials + debt minimums"
          />
          <Stat
            label="Emergency fund target"
            value={`${fmt(baselineBurn * 3)} – ${fmt(baselineBurn * 6)}`}
            sub="3–6 months of burn rate"
            tone="warning"
          />
          <Stat
            label="Left over in this mode"
            value={fmt(income - modeSpend(activeMode, categories) - minPayments)}
            sub="income − spend − debt minimums"
            tone={
              income - modeSpend(activeMode, categories) - minPayments >= 0
                ? "positive"
                : "negative"
            }
          />
        </div>
      )}

      {activeMode &&
        reliable > 0 &&
        essentialSpend(activeMode, categories) + minPayments > reliable && (
          <Callout tone="warning">
            Your essentials plus debt minimums ({fmt(essentialSpend(activeMode, categories) + minPayments)})
            exceed your guaranteed income ({fmt(reliable)}). Ideally survival
            spending is covered by reliable income alone.
          </Callout>
        )}

      <Card
        title="Spending plan by mode"
        subtitle="Each column is a spending profile. Pick the active one; the summary and projections use it."
        actions={
          <>
            <Button
              onClick={() =>
                update({
                  categories: [
                    ...categories,
                    { id: uid(), name: "New category", essential: false },
                  ],
                })
              }
            >
              + Category
            </Button>
            <Button onClick={addMode}>+ Mode</Button>
          </>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="text-left">
                <th className="w-56 pb-2 pr-2 align-bottom text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                  Category
                </th>
                <th className="w-16 pb-2 pr-2 text-center align-bottom text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                  Essential
                </th>
                {modes.map((m) => (
                  <th key={m.id} className="min-w-36 pb-2 pr-2 align-bottom">
                    <div className="space-y-1">
                      <TextInput
                        value={m.name}
                        onChange={(name) => setMode(m.id, { name })}
                        className="font-semibold"
                      />
                      <label className="flex items-center gap-1.5 text-[11px] text-zinc-500">
                        <input
                          type="radio"
                          name="activeMode"
                          checked={activeModeId === m.id}
                          onChange={() => update({ activeModeId: m.id })}
                          className="accent-emerald-500"
                        />
                        Active
                        {modes.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeMode(m.id)}
                            className="ml-auto text-zinc-600 hover:text-rose-400"
                            title="Remove mode"
                          >
                            ✕
                          </button>
                        )}
                      </label>
                    </div>
                  </th>
                ))}
                <th className="w-9" />
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.id} className="border-t border-zinc-800/60">
                  <td className="py-1.5 pr-2">
                    <TextInput
                      value={c.name}
                      onChange={(name) =>
                        update({
                          categories: categories.map((x) =>
                            x.id === c.id ? { ...x, name } : x,
                          ),
                        })
                      }
                    />
                  </td>
                  <td className="py-1.5 pr-2 text-center">
                    <input
                      type="checkbox"
                      checked={c.essential}
                      onChange={(e) =>
                        update({
                          categories: categories.map((x) =>
                            x.id === c.id
                              ? { ...x, essential: e.target.checked }
                              : x,
                          ),
                        })
                      }
                      className="h-4 w-4 accent-amber-500"
                      title="Essential categories define your baseline burn rate"
                    />
                  </td>
                  {modes.map((m) => (
                    <td key={m.id} className="py-1.5 pr-2">
                      <MoneyInput
                        value={m.amounts[c.id] ?? 0}
                        onChange={(v) => setAmount(m.id, c.id, v)}
                      />
                    </td>
                  ))}
                  <td className="py-1.5">
                    <Button
                      variant="danger"
                      title="Remove category"
                      onClick={() => {
                        update({
                          categories: categories.filter((x) => x.id !== c.id),
                          modes: modes.map((m) => {
                            const amounts = { ...m.amounts };
                            delete amounts[c.id];
                            return { ...m, amounts };
                          }),
                        });
                      }}
                    >
                      ✕
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-zinc-700">
                <td className="py-2 pr-2 text-xs font-semibold text-zinc-300">
                  Total / month
                </td>
                <td />
                {modes.map((m) => {
                  const total = modeSpend(m, categories);
                  const over = income > 0 && total + minPayments > income;
                  return (
                    <td
                      key={m.id}
                      className={`py-2 pr-2 text-right text-sm font-semibold tabular-nums ${
                        over ? "text-rose-400" : "text-zinc-100"
                      }`}
                    >
                      {fmt(total)}
                    </td>
                  );
                })}
                <td />
              </tr>
              {income > 0 && (
                <tr>
                  <td className="py-1 pr-2 text-xs text-zinc-500">
                    vs. income {fmt(income)} (after debt minimums {fmt(minPayments)})
                  </td>
                  <td />
                  {modes.map((m) => {
                    const surplus = income - modeSpend(m, categories) - minPayments;
                    return (
                      <td
                        key={m.id}
                        className={`py-1 pr-2 text-right text-xs tabular-nums ${
                          surplus >= 0 ? "text-emerald-400" : "text-rose-400"
                        }`}
                      >
                        {formatCurrency(surplus, currency, { signed: true })}
                      </td>
                    );
                  })}
                  <td />
                </tr>
              )}
            </tfoot>
          </table>
        </div>
        <p className="mt-3 text-xs text-zinc-500">
          Tip: mark a category <span className="text-amber-400">essential</span>{" "}
          if you would still pay it in survival mode — essentials plus debt
          minimums define your burn rate and size your emergency fund.
        </p>
      </Card>
    </div>
  );
}
