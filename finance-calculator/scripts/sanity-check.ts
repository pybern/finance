/**
 * Quick numerical sanity checks for the calculation library.
 * Run with: node --experimental-strip-types scripts/sanity-check.ts
 */
import {
  modeSpend,
  monthlyAmount,
  projectNetWorth,
  simulatePayoff,
  totalMonthlyIncome,
} from "../lib/calc.ts";
import { sampleState } from "../lib/defaults.ts";

let failures = 0;
function check(name: string, condition: boolean, detail?: string) {
  if (condition) {
    console.log(`  ok: ${name}`);
  } else {
    failures++;
    console.error(`FAIL: ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

const state = sampleState();

// Income normalization
check(
  "weekly income normalizes to 52/12 months",
  Math.abs(
    monthlyAmount({
      id: "x",
      name: "t",
      amount: 120,
      frequency: "weekly",
      reliability: "variable",
    }) -
      (120 * 52) / 12,
  ) < 1e-9,
);
check("sample monthly income is 6000", totalMonthlyIncome(state.incomes) === 6000);

// Single-debt payoff against a closed-form-ish expectation:
// 1200 at 0% APR with 100/mo minimum should take exactly 12 months, 0 interest.
const zeroApr = simulatePayoff(
  [{ id: "d", name: "loan", balance: 1200, apr: 0, minPayment: 100 }],
  0,
  "avalanche",
);
check("0% APR, 1200 @ 100/mo pays off in 12 months", zeroApr.months === 12);
check("0% APR accrues no interest", zeroApr.totalInterest === 0);

// Interest-only trap: payment below monthly interest never pays off.
const trap = simulatePayoff(
  [{ id: "d", name: "cc", balance: 10000, apr: 24, minPayment: 100 }],
  0,
  "avalanche",
);
check("payment below interest is flagged as never", trap.months === null);

// Avalanche should never pay more total interest than snowball.
const avalanche = simulatePayoff(state.debts, 300, "avalanche");
const snowball = simulatePayoff(state.debts, 300, "snowball");
check(
  "avalanche interest <= snowball interest",
  avalanche.months !== null &&
    snowball.months !== null &&
    avalanche.totalInterest <= snowball.totalInterest,
  `avalanche=${avalanche.totalInterest.toFixed(2)} snowball=${snowball.totalInterest.toFixed(2)}`,
);

// Extra payment should shorten the payoff.
const noExtra = simulatePayoff(state.debts, 0, "avalanche");
check(
  "extra payment shortens payoff",
  noExtra.months !== null &&
    avalanche.months !== null &&
    avalanche.months < noExtra.months,
  `with=${avalanche.months} without=${noExtra.months}`,
);

// Projection accounting identity: after all debt is repaid, monthly net worth
// growth should equal income minus mode spend exactly.
const normal = state.modes.find((m) => m.id === "mode-normal")!;
const projection = projectNetWorth(state, normal, 120);
const debtFreeMonth = avalanche.months!;
const growthAfterDebtFree =
  projection[debtFreeMonth + 2].netWorth - projection[debtFreeMonth + 1].netWorth;
const expectedGrowth =
  totalMonthlyIncome(state.incomes) - modeSpend(normal, state.categories);
check(
  "post-debt net worth growth = income - spend",
  Math.abs(growthAfterDebtFree - expectedGrowth) < 1e-6,
  `growth=${growthAfterDebtFree} expected=${expectedGrowth}`,
);

// Projection month 0 equals starting net worth.
check(
  "projection starts at current net worth",
  Math.abs(projection[0].netWorth - (3200 + 8500 + 12400 + 28000 - 4800 - 3600 - 18500)) < 1e-9,
);

console.log(
  failures === 0
    ? "\nAll sanity checks passed."
    : `\n${failures} check(s) FAILED.`,
);
process.exit(failures === 0 ? 0 : 1);
