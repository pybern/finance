import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const OUT = "/opt/cursor/artifacts/screenshots";
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});

await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Load sample" }).click();
await page.waitForTimeout(300);

const tabs = [
  ["1 · Net Worth", "tab-1-net-worth.png"],
  ["2 · Budget Modes", "tab-2-budget-modes.png"],
  ["3 · Income & Debt", "tab-3-income-debt.png"],
  ["4 · Projection", "tab-4-projection.png"],
];

for (const [label, file] of tabs) {
  await page.getByRole("button", { name: label }).click();
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${OUT}/${file}`, fullPage: true });
  console.log(`captured ${file}`);
}

// Verify persistence: reload and confirm sample data survived.
await page.reload({ waitUntil: "networkidle" });
await page.waitForTimeout(300);
const firstAsset = await page.locator('input[type="text"]').first().inputValue();
console.log(
  firstAsset === "Checking account"
    ? "persistence: OK (sample data survived reload)"
    : `persistence: FAILED (got ${JSON.stringify(firstAsset)})`,
);

console.log(errors.length === 0 ? "console errors: none" : `console errors:\n${errors.join("\n")}`);
await browser.close();
process.exit(errors.length === 0 ? 0 : 1);
