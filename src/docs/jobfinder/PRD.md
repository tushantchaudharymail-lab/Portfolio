# AI Career Agent — Product Requirements

**Status:** Live · 7-step pipeline running daily, Telegram delivery verified
**Owner:** Tushant Chaudhary — problem definition, scoring design, decision log, build

---

## 1. Problem

A senior PM job search in India is a high-volume, low-signal grind. Roles are scattered across
company ATS boards, aggregators, LinkedIn and Naukri; most postings never state salary; and the
work that actually moves the needle — tailoring a resume to a specific JD — is exactly the work
that does not scale by hand.

The failure mode is not "too few applications". It is **applying widely with a generic resume**,
which produces no callback signal and therefore nothing to learn from.

## 2. Constraints (these shaped everything)

| Constraint | Origin | Consequence |
|---|---|---|
| **Zero marginal cost.** No paid API. | User constraint | Forced a split architecture: deterministic Python for discovery/ranking/storage, and an existing AI subscription for reasoning. Nothing in the repo holds an API key. |
| **Never auto-submit.** | Risk | Automated submission to a job board risks account restriction mid-search. Human review is cheap insurance. The agent prepares; the human sends. |
| **Runs on one laptop.** | Single user | SQLite over a hosted database. Zero ops, ACID, no service to pay for or maintain. |

The cost constraint is the interesting one. It is *not* a technical simplification — it
determined the product's shape. Because reasoning had to happen inside an interactive
subscription session rather than a headless API call, the pipeline could never be fully
autonomous. That was accepted explicitly rather than worked around.

## 3. The pipeline

Seven steps, each independently inspectable:

1. **Find** — pull from company ATS endpoints, aggregators, and a manual URL feed
2. **List** — write a digest locally and deliver it by 07:00 IST
3. **Rank** — score every job twice (see `SCORING`)
4. **Suggest** — propose tailoring against a compact per-job brief
5. **Prepare** — render an ATS-safe resume document
6. **Save** — persist against a stable job id, with the application record
7. **Notify** — deliver the pack, resume attached, with the apply link

Steps 1–3, 5, 6 and 7 are deterministic code. Only step 4 is AI reasoning — the narrow slice
where judgement is actually required.

## 4. Requirements

### 4.1 Discovery
- Sources are individually toggleable and must **fail soft**: a blocked or rate-limited source
  skips, it does not fail the run.
- Job identity is a cross-source hash, so the same role found on two boards is one job.
- Enrichment (fetching full JD text) is cached, so re-runs cost nothing.

### 4.2 Ranking and the preparation gate
- Preparation is gated on a **match score above 0.8**, capped at 10 jobs per day.
- On a zero-pass day the system reports near-misses. **The bar is never silently lowered** —
  a day with no qualifying job is a valid, reportable outcome.

Full reasoning in `SCORING` — including why the original score could not be used as the gate.

### 4.3 Deduplication (three independent levels)
1. **Forever** — a given job is prepared at most once, ever
2. **Daily** — one position per company per day
3. **Cooldown** — 20 days on the same company and same role type

Applying twice to the same role by accident is worse than missing it: it is visible to the
employer and unrecoverable.

### 4.4 Resume generation
- **Hard one-page cap.** Deterministic trimming to fit; if it cannot fit, the job **fails**
  rather than shipping a two-page resume. A constraint that silently degrades is not a
  constraint.
- Single-column, ATS-safe layout — no tables or columns that a parser will scramble.
- An **anti-fabrication validator** enforces numeric traceability: any figure in the tailored
  output must trace to the source resume data. Numbers that cannot be traced hard-fail the
  patch.

That last rule is the one that matters most. An AI writing a resume will invent a plausible
metric if permitted to. On a resume, an invented metric is a lie told to an employer — so the
system is built so that it *cannot* be produced, rather than asking the model not to.

### 4.5 Delivery
- Digest by 07:00 IST daily.
- Per-job pack: resume attached, tailoring notes, apply link.
- Inbound: job URLs sent to the bot are ingested on the next run — the phone becomes the
  capture device for anything the automated sources miss.

## 5. Success criteria

1. Every prepared application is genuinely tailored — no generic sends
2. No duplicate application, ever
3. Daily digest arrives before the working day starts
4. Zero marginal cost per application
5. No fabricated claim ever reaches an employer

Criteria 2 and 5 are safety properties: they must hold on every run, not on average.

## 6. Deliberately not built

| Not built | Why |
|---|---|
| Auto-submission | Account-restriction risk outweighs the saved minutes |
| Hosted database | Single-user local tool; adds ops and cost for no gain |
| Headless browser scraping of logged-in sessions | Fragile and against platform terms; replaced by a manual URL feed |
| Higher daily volume | 20 human-reviewed submissions a day is a full workday; quality protects the callback signal the system needs to learn from |
