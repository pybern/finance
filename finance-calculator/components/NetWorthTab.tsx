"use client";

import {
  liquidAssets,
  netWorth,
  totalAssets,
  totalDebt,
} from "@/lib/calc";
import { uid } from "@/lib/defaults";
import { formatCurrency } from "@/lib/format";
import type { Asset, AssetType, FinanceState } from "@/lib/types";
import { ASSET_TYPE_LABELS } from "@/lib/types";
import {
  Button,
  Card,
  EmptyState,
  MoneyInput,
  Select,
  Stat,
  TextInput,
} from "./ui";

const assetTypeOptions = (
  Object.entries(ASSET_TYPE_LABELS) as [AssetType, string][]
).map(([value, label]) => ({ value, label }));

export function NetWorthTab({
  state,
  update,
}: {
  state: FinanceState;
  update: (patch: Partial<FinanceState>) => void;
}) {
  const { assets, debts, currency } = state;
  const fmt = (v: number) => formatCurrency(v, currency);

  const setAsset = (id: string, patch: Partial<Asset>) => {
    update({
      assets: assets.map((a) => (a.id === id ? { ...a, ...patch } : a)),
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Total assets" value={fmt(totalAssets(assets))} />
        <Stat
          label="Total debt"
          value={fmt(totalDebt(debts))}
          tone={totalDebt(debts) > 0 ? "negative" : "neutral"}
        />
        <Stat
          label="Net worth"
          value={fmt(netWorth(assets, debts))}
          tone={netWorth(assets, debts) >= 0 ? "positive" : "negative"}
        />
        <Stat
          label="Liquid assets"
          value={fmt(liquidAssets(assets))}
          sub="Accessible within days"
        />
      </div>

      <Card
        title="Assets"
        subtitle="Everything you own: accounts, investments, property."
        actions={
          <Button
            variant="primary"
            onClick={() =>
              update({
                assets: [
                  ...assets,
                  { id: uid(), name: "", type: "cash", value: 0, liquid: true },
                ],
              })
            }
          >
            + Add asset
          </Button>
        }
      >
        {assets.length === 0 ? (
          <EmptyState
            message="No assets yet."
            hint="Add your checking account, savings, investments, and property."
          />
        ) : (
          <div className="space-y-2">
            <div className="hidden grid-cols-[1fr_150px_140px_90px_36px] gap-2 px-1 text-[11px] font-medium uppercase tracking-wider text-zinc-500 sm:grid">
              <span>Name</span>
              <span>Type</span>
              <span className="text-right">Value</span>
              <span className="text-center">Liquid</span>
              <span />
            </div>
            {assets.map((a) => (
              <div
                key={a.id}
                className="grid grid-cols-2 items-center gap-2 rounded-lg border border-zinc-800/60 bg-zinc-900/40 p-2 sm:grid-cols-[1fr_150px_140px_90px_36px] sm:border-0 sm:bg-transparent sm:p-0"
              >
                <TextInput
                  value={a.name}
                  placeholder="e.g. Checking account"
                  onChange={(name) => setAsset(a.id, { name })}
                  className="col-span-2 sm:col-span-1"
                />
                <Select
                  value={a.type}
                  options={assetTypeOptions}
                  onChange={(type) => setAsset(a.id, { type })}
                />
                <MoneyInput
                  value={a.value}
                  onChange={(value) => setAsset(a.id, { value })}
                />
                <label className="flex items-center justify-center gap-1.5 text-xs text-zinc-400">
                  <input
                    type="checkbox"
                    checked={a.liquid}
                    onChange={(e) => setAsset(a.id, { liquid: e.target.checked })}
                    className="h-4 w-4 accent-emerald-500"
                  />
                  <span className="sm:hidden">Liquid</span>
                </label>
                <Button
                  variant="danger"
                  title="Remove"
                  onClick={() =>
                    update({ assets: assets.filter((x) => x.id !== a.id) })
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
        title="Liabilities"
        subtitle="Pulled from your debts — edit balances, rates, and payments in the Income & Debt tab."
      >
        {debts.length === 0 ? (
          <EmptyState message="No debts recorded. Nice." />
        ) : (
          <ul className="divide-y divide-zinc-800/60">
            {debts.map((d) => (
              <li
                key={d.id}
                className="flex items-center justify-between py-2 text-sm"
              >
                <span className="text-zinc-300">
                  {d.name || "Unnamed debt"}
                  <span className="ml-2 text-xs text-zinc-500">
                    {d.apr}% APR
                  </span>
                </span>
                <span className="tabular-nums text-rose-400">
                  −{fmt(d.balance)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
