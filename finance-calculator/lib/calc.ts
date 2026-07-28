import type {
  Asset,
  BudgetMode,
  Category,
  Debt,
  FinanceState,
  IncomeStream,
  Strategy,
} from "./types";

/** Simulation cap: 50 years. Beyond this we treat the debt as never paid off. */
export const MAX_MONTHS = 600;

// ---------- Income ----------

export function monthlyAmount(income: IncomeStream): number {
  switch (income.frequency) {
    case "weekly":
      return (income.amount * 52) / 12;
    case "biweekly":
      return (income.amount * 26) / 12;
    case "monthly":
      return income.amount;
    case "annual":
      return income.amount / 12;
  }
}

export function totalMonthlyIncome(incomes: IncomeStream[]): number {
  return incomes.reduce((sum, i) => sum + monthlyAmount(i), 0);
}

export function reliableMonthlyIncome(incomes: IncomeStream[]): number {
  return incomes
    .filter((i) => i.reliability === "guaranteed")
    .reduce((sum, i) => sum + monthlyAmount(i), 0);
}

// ---------- Net worth ----------

export function totalAssets(assets: Asset[]): number {
  return assets.reduce((sum, a) => sum + a.value, 0);
}

export function liquidAssets(assets: Asset[]): number {
  return assets.filter((a) => a.liquid).reduce((sum, a) => sum + a.value, 0);
}

export function totalDebt(debts: Debt[]): number {
  return debts.reduce((sum, d) => sum + d.balance, 0);
}

export function netWorth(assets: Asset[], debts: Debt[]): number {
  return totalAssets(assets) - totalDebt(debts);
}

// ---------- Budget modes ----------

export function modeSpend(mode: BudgetMode, categories: Category[]): number {
  return categories.reduce((sum, c) => sum + (mode.amounts[c.id] ?? 0), 0);
}

export function essentialSpend(
  mode: BudgetMode,
  categories: Category[],
): number {
  return categories
    .filter((c) => c.essential)
    .reduce((sum, c) => sum + (mode.amounts[c.id] ?? 0), 0);
}

export function totalMinPayments(debts: Debt[]): number {
  return debts
    .filter((d) => d.balance > 0)
    .reduce((sum, d) => sum + d.minPayment, 0);
}

/**
 * The survival burn rate: essential spending in the given mode plus debt
 * minimums. This is what an emergency fund needs to cover.
 */
export function burnRate(
  mode: BudgetMode,
  categories: Category[],
  debts: Debt[],
): number {
  return essentialSpend(mode, categories) + totalMinPayments(debts);
}

// ---------- Debt payoff simulation ----------

export interface PayoffMonth {
  month: number;
  totalBalance: number;
  interestPaid: number;
  amountPaid: number;
}

export interface PayoffResult {
  /** Months until debt free, or null if payments never cover interest. */
  months: number | null;
  totalInterest: number;
  timeline: PayoffMonth[];
  /** debtId -> month it reaches zero (only for debts that get paid off) */
  payoffMonthByDebt: Record<string, number>;
}

/**
 * Simulates month-by-month debt payoff. The monthly debt budget is the sum of
 * all minimum payments plus `extraPayment`; as debts are cleared their
 * minimums roll over to the next target (the standard rollover method).
 *
 * - avalanche: extra money targets the highest APR first (least interest paid)
 * - snowball: extra money targets the smallest balance first (quick wins)
 */
export function simulatePayoff(
  debts: Debt[],
  extraPayment: number,
  strategy: Strategy,
): PayoffResult {
  const active = debts
    .filter((d) => d.balance > 0)
    .map((d) => ({ ...d }));

  if (active.length === 0) {
    return { months: 0, totalInterest: 0, timeline: [], payoffMonthByDebt: {} };
  }

  const order = [...active].sort((a, b) =>
    strategy === "avalanche" ? b.apr - a.apr : a.balance - b.balance,
  );
  const monthlyBudget =
    active.reduce((sum, d) => sum + d.minPayment, 0) + extraPayment;

  const timeline: PayoffMonth[] = [];
  const payoffMonthByDebt: Record<string, number> = {};
  let totalInterest = 0;

  for (let month = 1; month <= MAX_MONTHS; month++) {
    let interestThisMonth = 0;
    for (const d of order) {
      if (d.balance <= 0) continue;
      const interest = (d.balance * d.apr) / 100 / 12;
      d.balance += interest;
      interestThisMonth += interest;
    }
    totalInterest += interestThisMonth;

    // Pay minimums on every active debt, then throw the remainder at the
    // strategy's current target (first active debt in priority order).
    let budget = monthlyBudget;
    let paidThisMonth = 0;
    for (const d of order) {
      if (d.balance <= 0) continue;
      const payment = Math.min(d.minPayment, d.balance, budget);
      d.balance -= payment;
      budget -= payment;
      paidThisMonth += payment;
    }
    for (const d of order) {
      if (budget <= 0) break;
      if (d.balance <= 0) continue;
      const payment = Math.min(budget, d.balance);
      d.balance -= payment;
      budget -= payment;
      paidThisMonth += payment;
    }

    for (const d of order) {
      if (d.balance <= 0 && payoffMonthByDebt[d.id] === undefined) {
        payoffMonthByDebt[d.id] = month;
      }
    }

    const totalBalance = order.reduce((sum, d) => sum + Math.max(0, d.balance), 0);
    timeline.push({
      month,
      totalBalance,
      interestPaid: interestThisMonth,
      amountPaid: paidThisMonth,
    });

    if (totalBalance <= 0.005) {
      return { months: month, totalInterest, timeline, payoffMonthByDebt };
    }

    // If the balance isn't shrinking, payments never cover interest.
    if (interestThisMonth >= paidThisMonth && month > 1) {
      return { months: null, totalInterest, timeline, payoffMonthByDebt };
    }
  }

  return { months: null, totalInterest, timeline, payoffMonthByDebt };
}

// ---------- Projection ----------

export interface ProjectionPoint {
  month: number;
  netWorth: number;
  assets: number;
  debt: number;
}

/**
 * Projects net worth month by month for a given budget mode: income comes in,
 * the mode's planned spending goes out, debt payments follow the payoff
 * simulation, and whatever is left accumulates in assets.
 */
export function projectNetWorth(
  state: FinanceState,
  mode: BudgetMode,
  months: number,
): ProjectionPoint[] {
  const income = totalMonthlyIncome(state.incomes);
  const spend = modeSpend(mode, state.categories);
  const payoff = simulatePayoff(state.debts, state.extraPayment, state.strategy);

  let assets = totalAssets(state.assets);
  const startingDebt = totalDebt(state.debts);
  const points: ProjectionPoint[] = [
    { month: 0, netWorth: assets - startingDebt, assets, debt: startingDebt },
  ];

  for (let m = 1; m <= months; m++) {
    const row = payoff.timeline[m - 1];
    const debtPayment = row ? row.amountPaid : 0;
    const debtBalance = row ? row.totalBalance : payoff.timeline.length > 0 ? 0 : startingDebt;
    assets += income - spend - debtPayment;
    points.push({
      month: m,
      netWorth: assets - debtBalance,
      assets,
      debt: debtBalance,
    });
  }
  return points;
}

/** Monthly surplus for a mode after planned spending and debt payments. */
export function modeSurplus(state: FinanceState, mode: BudgetMode): number {
  const debtPayment =
    totalMinPayments(state.debts) +
    (totalDebt(state.debts) > 0 ? state.extraPayment : 0);
  return (
    totalMonthlyIncome(state.incomes) -
    modeSpend(mode, state.categories) -
    debtPayment
  );
}

/** How many months of survival spending the liquid assets cover. */
export function emergencyFundMonths(state: FinanceState): number | null {
  const baseline = cheapestModeBurnRate(state);
  if (!Number.isFinite(baseline) || baseline <= 0) return null;
  return liquidAssets(state.assets) / baseline;
}

function cheapestModeBurnRate(state: FinanceState): number {
  const rates = state.modes.map((m) =>
    burnRate(m, state.categories, state.debts),
  );
  return rates.length > 0 ? Math.min(...rates.filter((r) => r > 0), Infinity) : 0;
}
