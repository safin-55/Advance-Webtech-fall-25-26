import { chromium } from "playwright";
import { mkdirSync } from "fs";

const BASE = "http://localhost:3000";
const OUT  = "./Final/screenshots";
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page    = await browser.newPage();
await page.setViewportSize({ width: 1280, height: 820 });

async function ss(name) {
  await page.screenshot({ path: `${OUT}/${name}`, fullPage: false });
  console.log("✓", name);
}

// ── ss01: Home page ───────────────────────────────────────────────────────────
await page.goto(`${BASE}/registration`, { waitUntil: "networkidle" });
await ss("ss01_home.png");

// ── ss02: All courses (CSC 1205 & CSC 4182 show FULL) ────────────────────────
await page.goto(`${BASE}/registration/courses`, { waitUntil: "networkidle" });
await ss("ss02_courses.png");

// ── ss03: CSC 2211 detail – Not eligible: missing CSC 2106 ───────────────────
await page.goto(`${BASE}/registration/courses/CSC-2211`, { waitUntil: "networkidle" });
await ss("ss03_detail.png");

// ── ss04: 404 page ────────────────────────────────────────────────────────────
await page.goto(`${BASE}/registration/courses/XYZ-9999`, { waitUntil: "networkidle" });
await ss("ss04_notfound.png");

// ── ss05: Register page (0 / 17 credits) ─────────────────────────────────────
await page.goto(`${BASE}/registration/register`, { waitUntil: "networkidle" });
await ss("ss05_register.png");

// helper: click Take for a row whose first cell matches the code
async function take(code) {
  const row = page.locator("table tbody tr").filter({ hasText: code }).first();
  await row.locator("button.take").click();
  await page.waitForTimeout(300);
}
async function drop(code) {
  // find drop button in the registered panel next to the code text
  const item = page.locator(".reg-list li").filter({ hasText: code }).first();
  await item.locator("button").click();
  await page.waitForTimeout(300);
}

// ── ss06: Take CSC 2106 → success, 39/40, 3/17 ───────────────────────────────
await take("CSC 2106");
await ss("ss06_success.png");

// ── ss07: Take CSC 2106 again → already taken ────────────────────────────────
await take("CSC 2106");
await ss("ss07_duplicate.png");

// ── ss08: Take CSC 2211 → prerequisite not completed ─────────────────────────
await take("CSC 2211");
await ss("ss08_prereq.png");

// ── ss09: Take CSC 1205 → FULL ────────────────────────────────────────────────
await take("CSC 1205");
await ss("ss09_full.png");

// ── step 10: Take CSC 2209 (no screenshot needed) ────────────────────────────
await take("CSC 2209");

// ── step 11: Take MAT 2101, ENG 2101, PHY 1101, BAE 2101 ─────────────────────
await take("MAT 2101");
await take("ENG 2101");
await take("PHY 1101");
await take("BAE 2101");

// ── ss10: Take CSC 2107 → credit limit ───────────────────────────────────────
await take("CSC 2107");
await ss("ss10_credit.png");

// ── ss11: Drop PHY 1101 then take CSC 2107 → 15/17 ───────────────────────────
await drop("PHY 1101");
await take("CSC 2107");
await ss("ss11_drop_final.png");

await browser.close();
console.log("\nAll screenshots saved to", OUT);
