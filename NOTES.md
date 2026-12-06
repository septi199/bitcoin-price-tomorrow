# Notes — Bitcoin Price Tomorrow: One Number, One Reason

- Bounty: https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
- Prize: $2 in USDC, 3 paid places. Entry fee: none. Deadline: 6 Dec 2026, 23:05 WIB (16:05 UTC).
- Entry: `main.ts` writes one exact Bitcoin price in USD for the Binance
  BTC/USDT daily close at 00:00 UTC on the day after the entry deadline
  (00:00 UTC on 7 December 2026), plus one sentence of reasoning, to
  `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt`).
- Entry text: "$44,850 at the Binance BTC/USDT daily close, 00:00 UTC on
  7 December 2026 — the $40,833 flush low held, and short-covering
  carries price back toward the $45,428 24-hour high on thinning weekend
  liquidity."
- Gate: 1–280 characters, UTF-8, not only whitespace.
- Judging (pairwise, house judge): one exact, unambiguous number (no
  ranges, no several prices, no conditional ladders); reasoning names a
  concrete level, catalyst, flow or pattern; readable in ~5 seconds;
  reasoning stays short (one sentence). Length for its own sake does not
  count.
- Market context at build time (6 Dec 2026 ~02:30 UTC, Binance
  BTC/USDT): last $43,729, 24h −0.55%, high $45,428, low $40,833.
- Run: `node main.ts` (Node 24+, no dependencies).
