export function formatCurrency(
  value: number,
  currency: string,
  options?: { compact?: boolean; signed?: boolean },
): string {
  const formatter = new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
    notation: options?.compact ? "compact" : "standard",
    signDisplay: options?.signed ? "exceptZero" : "auto",
  });
  return formatter.format(Math.round(value * 100) / 100);
}

export function formatMonths(months: number): string {
  if (months < 1) return "less than a month";
  const rounded = Math.round(months);
  const years = Math.floor(rounded / 12);
  const rest = rounded % 12;
  const parts: string[] = [];
  if (years > 0) parts.push(`${years} yr`);
  if (rest > 0) parts.push(`${rest} mo`);
  return parts.join(" ") || "0 mo";
}

export function monthsFromNow(months: number, now: Date): string {
  const d = new Date(now.getFullYear(), now.getMonth() + months, 1);
  return d.toLocaleDateString(undefined, { month: "short", year: "numeric" });
}

export const CURRENCIES = ["USD", "EUR", "GBP", "INR", "CAD", "AUD", "JPY", "SGD", "AED"];
