# AI Career Agent — Scoring & Gate Design

The most instructive product decision in this project was discovering that the metric I had
built could not do the job I had designed it for — and that the honest fix was a second metric,
not a lower threshold.

---

## 1. The original score

`fit_score`, in [0, 1], blends five signals:

| Signal | Weight |
|---|---|
| Text similarity between resume and JD (TF-IDF) | 0.45 |
| Salary | 0.20 |
| Experience fit | 0.15 |
| Location / remote | 0.10 |
| Company tier | 0.10 |

Its job is **ranking**: order today's jobs so the best ones surface first. It does that well.

## 2. Where it broke

The plan was to gate expensive work — resume tailoring — on `fit_score > 0.8`.

That gate selected **zero jobs**. Not because there were no good matches, but because a
TF-IDF composite structurally tops out around 0.6–0.7 even on an excellent match. The best
score observed on a genuinely strong role was **0.61**.

The distribution simply does not reach 0.8. The number was never going to clear the bar,
regardless of job quality.

## 3. The three available responses

| Option | Verdict |
|---|---|
| Lower the gate to ~0.55 | **Rejected.** It makes the threshold meaningless — a number tuned to whatever the data happened to produce, with no defensible interpretation. Next month's distribution shifts and the gate silently changes meaning. |
| Normalise `fit_score` so it spreads across [0,1] | **Rejected.** It makes the number *look* interpretable while still being a similarity artefact. Rescaling does not create meaning. |
| Build a second, interpretable metric for gating | **Chosen.** |

The distinction that resolved it: **ranking and gating are different jobs.** Ranking needs
only a consistent ordering — the absolute value is irrelevant. Gating needs an absolute value
that means something in plain language. One number was being asked to do both, and only one of
those jobs it was actually suited for.

## 4. The gate metric

`match_score` is built so a threshold can be stated in words:

| Component | Weight | Reads as |
|---|---|---|
| JD keyword coverage | 0.60 | "How much of what they asked for do I demonstrably have?" |
| Experience | 0.15 | "Am I in the band they want?" |
| Salary | 0.15 | "Does this clear my floor?" |
| Location | 0.10 | "Can I actually take this?" |

Coverage-dominant by design. "Above 0.8" now means *most of the stated requirements are
covered* — a sentence a human can check by hand against a JD, and disagree with if it is wrong.

Both scores are kept. `fit_score` orders the list; `match_score` decides what gets prepared.

## 5. The zero-pass rule

Some days no job clears 0.8. On those days the system reports the near-misses and prepares
nothing.

**The bar is never lowered to fill a quota.** A gate that relaxes when it is inconvenient is
not a gate — it is a formality, and the tailoring quality it exists to protect degrades
invisibly. A quiet day is a real signal about the market, not a system failure to paper over.

## 6. Salary, and keeping unknowns

60–80% of JDs omit salary. A hard floor would discard most of the market.

**Decision:** keep jobs with unknown salary and attach a *labelled estimate* derived from
role, company tier and location. The estimate is a soft weight — it can nudge ranking, and it
can never hard-drop a job.

The label matters as much as the number. An estimate presented as fact is worse than no
estimate, because it gets trusted. Listed foreign-currency salaries are converted at fixed
rates and benchmarked against the India market band for the relevant experience level.

## 7. What I would do differently

The mistake was designing the threshold before looking at the distribution the metric actually
produces. **A threshold on an un-inspected distribution is a guess**, and here it was a guess
that would have silently shipped zero output — the kind of failure that looks like "no good
jobs today" for a week before anyone questions the number.

The general lesson, and the one worth carrying: check what a metric's realistic range *is*
before attaching a decision to a specific value of it.
