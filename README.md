# Christmas Day Bitcoin Call

[![make.fun](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![rank](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/cholick0/btc-christmas-dec7/rank.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![reward](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/cholick0/btc-christmas-dec7/reward.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)

Entry for the make.fun bounty "Christmas Day Bitcoin Call: The
Best-Reasoned BTC Forecast". `main.ts` (Node 22, standard library only)
writes one tight English Bitcoin outlook to `entry.txt` in
`MAKEFUN_OUTPUT_DIR` (default `/output`), ending in a Christmas Day 2026
price call: **$54,000, range $46,000-$60,000, 55% confidence**.

The argument in one breath: BTC at $48,119 on Dec 7 has just flushed
through a capitulation (record realized losses, negative funding, Fear &
Greed at 6), so relief toward the $52,900 realized price is the base
case; still-bleeding ETF flows, a priced-in Dec 9 Fed hike, and the
broken $59-60k base cap the rally under $60k. A close under $43k or a
$60k reclaim with inflows back would prove the call wrong.

## Run

```sh
MAKEFUN_OUTPUT_DIR=.out node main.ts   # writes .out/entry.txt
```

The program is deterministic: the Dec 7, 2026 market snapshot is frozen
as text (see `drafts.md` for the sourced raw data and framework), and the
program makes no network calls. The output text is 795 characters,
inside the bounty's 800-character gate.

## Files

- `main.ts` - entrypoint; writes the outlook text.
- `drafts.md` - raw market data, sources, scenario framework, draft log.
- `prompt.txt` - the bounty task text.
- `LICENSE` - MIT.
