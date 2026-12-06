// Bitcoin Price Tomorrow: One Number, One Reason
// Entry: a program that writes a short text with exactly two things:
// ONE specific Bitcoin price in USD — a single exact number, not a
// range — and ONE sentence of reasoning. The price is for the Binance
// BTC/USDT daily close at 00:00 UTC on the day after the entry deadline
// (deadline 16:05 UTC 6 Dec 2026, so the close at 00:00 UTC 7 Dec 2026).
// The judge scores definiteness, concrete reasoning (a named level,
// catalyst, flow or pattern — not generic momentum), and clarity in
// about five seconds. Nothing else is scored: no charts, no essays,
// no multiple guesses.
//
// Market context at build time (6 Dec 2026, ~02:30 UTC): BTC $43,729,
// 24h range $40,833-$45,428 after a liquidation flush to the low and a
// bounce back toward the high. The call: the flush low held, so
// short-covering carries price back toward the 24h high on thinning
// weekend liquidity, and the close prints $44,850 — about +2.6% from
// here, a relief move the reasoning actually explains.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 280;

// The call, as a record: the called price, the moment it applies to,
// and the single sentence of reasoning.
const CALL: Record<"price" | "moment" | "reason", string> = {
  price: "44850",
  moment: "the Binance BTC/USDT daily close, 00:00 UTC on 7 December 2026",
  reason:
    "the $40,833 flush low held, and short-covering carries price back toward the $45,428 24-hour high on thinning weekend liquidity.",
};

function renderPrice(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 4 || digits.length > 6) {
    throw new Error(`called price must be 4-6 digits, got ${raw}`);
  }
  return "$" + digits.replace(/(\d)(?=(\d{3})+$)/g, "$1,");
}

function render(call: typeof CALL): string {
  return `${renderPrice(call.price)} at ${call.moment} \u2014 ${call.reason}`;
}

function check(text: string): string {
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(`entry must be 1-${LIMIT} chars, got ${text.length}`);
  }
  if (/\n/.test(text)) {
    throw new Error("entry must be a single line");
  }
  return text;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const text = check(render(CALL));
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${outPath} (${text.length} chars)`);
}

main();
