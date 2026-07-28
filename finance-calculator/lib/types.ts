export type AssetType =
  | "cash"
  | "savings"
  | "investment"
  | "retirement"
  | "property"
  | "other";

export interface Asset {
  id: string;
  name: string;
  type: AssetType;
  value: number;
  /** Can this be accessed within days (counts toward emergency fund)? */
  liquid: boolean;
}

export interface Debt {
  id: string;
  name: string;
  balance: number;
  /** Annual interest rate, percent (e.g. 19.99) */
  apr: number;
  minPayment: number;
}

export type Frequency = "weekly" | "biweekly" | "monthly" | "annual";
export type Reliability = "guaranteed" | "variable";

export interface IncomeStream {
  id: string;
  name: string;
  amount: number;
  frequency: Frequency;
  reliability: Reliability;
}

export interface Category {
  id: string;
  name: string;
  /** Essential categories define the survival "baseline" burn rate. */
  essential: boolean;
}

export interface BudgetMode {
  id: string;
  name: string;
  description: string;
  /** categoryId -> planned monthly amount */
  amounts: Record<string, number>;
}

export type Strategy = "avalanche" | "snowball";

export interface FinanceState {
  currency: string;
  assets: Asset[];
  debts: Debt[];
  incomes: IncomeStream[];
  categories: Category[];
  modes: BudgetMode[];
  activeModeId: string;
  strategy: Strategy;
  /** Extra monthly amount put toward debt beyond minimums. */
  extraPayment: number;
}

export const ASSET_TYPE_LABELS: Record<AssetType, string> = {
  cash: "Cash",
  savings: "Savings",
  investment: "Investment",
  retirement: "Retirement",
  property: "Property",
  other: "Other",
};

export const FREQUENCY_LABELS: Record<Frequency, string> = {
  weekly: "Weekly",
  biweekly: "Every 2 weeks",
  monthly: "Monthly",
  annual: "Yearly",
};
