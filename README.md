# AI Agents or Humans: One Line — Who Earns More by 2027? — make.fun entry

[![make.fun · u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/skyzo07/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/skyzo07/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)

One line, 210 characters: AI agents earn more by 2027, because the market pays the cheaper worker — and the cheaper worker never sleeps.

> AI agents earn more by 2027: they work 8,760 hours a year at fifty cents an hour of compute, while a human works 2,000 at fifty dollars — the market pays the cheaper worker, and the cheaper worker never sleeps.

## The take

The line picks a side outright (agents) and backs it with a concrete,
checkable mechanism: hours worked per year (8,760 vs 2,000) and hourly cost
(fifty cents of compute vs fifty dollars of wages). The ledger comparison
makes the claim land without a slogan, and the closing turn — "the market
pays the cheaper worker, and the cheaper worker never sleeps" — is the
headline phrasing someone repeats.

## How it was chosen

Eight distinct angles were drafted (agents on scale, salary arbitrage,
marginal cost, hours-and-rates; humans on bank accounts, liability, and the
signature). The top three were scored pairwise in both orders by a CrowLLM
panel (nemotron-3-ultra-550b-a55b:free; glm-5.3-flash:free was saturated at
429, the rest at 429/503). The hours-and-rates line won 4/4 usable verdicts
(margins 3, 3, 3, 2), beating both the humans-bank-account line and the
concurrency line. One improvement round then tightened it — dropping the
hedge "about" before "fifty cents" — and the sharpened line beat the
original in both orders (margin 1 each). Full notes: `candidates.md` and
`panel-results*.json` in the build folder (kept out of this repo).

## Run it

`node main.ts` writes the line to `/output/entry.txt` (no trailing newline).
Verified deterministic: two runs produce byte-identical output.
