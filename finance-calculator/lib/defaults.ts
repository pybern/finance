import type { BudgetMode, Category, FinanceState } from "./types";

export function uid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

const CAT = {
  housing: "cat-housing",
  utilities: "cat-utilities",
  groceries: "cat-groceries",
  transport: "cat-transport",
  insurance: "cat-insurance",
  healthcare: "cat-healthcare",
  diningOut: "cat-dining-out",
  subscriptions: "cat-subscriptions",
  entertainment: "cat-entertainment",
  travel: "cat-travel",
  shopping: "cat-shopping",
  misc: "cat-misc",
} as const;

export const MODE_IDS = {
  baseline: "mode-baseline",
  normal: "mode-normal",
  growth: "mode-growth",
} as const;

const defaultCategories: Category[] = [
  { id: CAT.housing, name: "Housing / Rent", essential: true },
  { id: CAT.utilities, name: "Utilities", essential: true },
  { id: CAT.groceries, name: "Groceries", essential: true },
  { id: CAT.transport, name: "Transport", essential: true },
  { id: CAT.insurance, name: "Insurance", essential: true },
  { id: CAT.healthcare, name: "Healthcare", essential: true },
  { id: CAT.diningOut, name: "Dining out", essential: false },
  { id: CAT.subscriptions, name: "Subscriptions", essential: false },
  { id: CAT.entertainment, name: "Entertainment", essential: false },
  { id: CAT.travel, name: "Travel", essential: false },
  { id: CAT.shopping, name: "Shopping", essential: false },
  { id: CAT.misc, name: "Miscellaneous", essential: false },
];

const defaultModes: BudgetMode[] = [
  {
    id: MODE_IDS.baseline,
    name: "Baseline",
    description: "Survival mode: essentials only. Defines your true burn rate.",
    amounts: {},
  },
  {
    id: MODE_IDS.normal,
    name: "Normal",
    description: "Everyday life: essentials plus a reasonable lifestyle.",
    amounts: {},
  },
  {
    id: MODE_IDS.growth,
    name: "Growth",
    description: "Deliberate cuts, with the savings redirected to debt or investing.",
    amounts: {},
  },
];

export function defaultState(): FinanceState {
  return {
    currency: "USD",
    assets: [],
    debts: [],
    incomes: [],
    categories: defaultCategories,
    modes: defaultModes,
    activeModeId: MODE_IDS.normal,
    strategy: "avalanche",
    extraPayment: 0,
  };
}

export function sampleState(): FinanceState {
  const base = defaultState();
  const amounts = (values: Partial<Record<keyof typeof CAT, number>>) => {
    const out: Record<string, number> = {};
    for (const [key, value] of Object.entries(values)) {
      out[CAT[key as keyof typeof CAT]] = value;
    }
    return out;
  };

  return {
    ...base,
    assets: [
      { id: uid(), name: "Checking account", type: "cash", value: 3200, liquid: true },
      { id: uid(), name: "High-yield savings", type: "savings", value: 8500, liquid: true },
      { id: uid(), name: "Index funds", type: "investment", value: 12400, liquid: false },
      { id: uid(), name: "401(k)", type: "retirement", value: 28000, liquid: false },
    ],
    debts: [
      { id: uid(), name: "Credit card", balance: 4800, apr: 22.9, minPayment: 140 },
      // Smaller balance but lower APR than the card, so snowball and
      // avalanche pick different targets and the comparison is meaningful.
      { id: uid(), name: "Car loan", balance: 3600, apr: 6.4, minPayment: 180 },
      { id: uid(), name: "Student loan", balance: 18500, apr: 4.8, minPayment: 210 },
    ],
    incomes: [
      { id: uid(), name: "Salary", amount: 5400, frequency: "monthly", reliability: "guaranteed" },
      { id: uid(), name: "Freelance work", amount: 600, frequency: "monthly", reliability: "variable" },
    ],
    modes: [
      {
        ...base.modes[0],
        amounts: amounts({
          housing: 1600, utilities: 180, groceries: 420, transport: 160,
          insurance: 210, healthcare: 90,
        }),
      },
      {
        ...base.modes[1],
        amounts: amounts({
          housing: 1600, utilities: 200, groceries: 500, transport: 220,
          insurance: 210, healthcare: 110, diningOut: 280, subscriptions: 65,
          entertainment: 120, travel: 150, shopping: 180, misc: 100,
        }),
      },
      {
        ...base.modes[2],
        amounts: amounts({
          housing: 1600, utilities: 190, groceries: 450, transport: 180,
          insurance: 210, healthcare: 100, diningOut: 120, subscriptions: 40,
          entertainment: 60, shopping: 60, misc: 50,
        }),
      },
    ],
    extraPayment: 300,
  };
}
