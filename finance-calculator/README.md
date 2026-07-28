# Finance Calculator

A personal finance calculator built with Next.js (App Router), React, and Tailwind CSS. All data stays in your browser via localStorage — there is no backend.

## What it does

The four tabs follow a simple flow:

1. **Net Worth** — list assets (with a "liquid" flag) and see total assets, debt, net worth, and liquid holdings.
2. **Budget Modes** — plan monthly spending per category across multiple modes (Baseline / Normal / Growth by default). Essential categories plus debt minimums define your burn rate and emergency fund target (3–6 months).
3. **Income & Debt** — track income streams (normalized to monthly, guaranteed vs. variable) and debts. The payoff simulator compares avalanche vs. snowball strategies with an extra monthly payment, showing debt-free date and total interest.
4. **Projection** — net worth projected 6/12/24 months out for each budget mode, so you can compare where each spending profile lands you.

Use **Load sample** in the header to explore with realistic example data.

## Development

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Structure

- `lib/calc.ts` — all financial math as pure functions (income normalization, burn rate, debt payoff simulation, net worth projection)
- `lib/types.ts` — the data model
- `lib/useFinanceState.ts` — state + localStorage persistence
- `components/` — the four tabs plus shared UI primitives and a dependency-free SVG line chart
