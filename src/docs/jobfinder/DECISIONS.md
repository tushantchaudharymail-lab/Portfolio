# AI Career Agent — Decision Log

Append-only, newest first. Decisions that were reversed are kept, marked, and left in place —
a decision log that hides its wrong turns is a marketing document.

---

## Re-architecture — 7-step pipeline

**Process is seven explicit steps.** Find → List → Rank → Suggest → Prepare → Save → Notify.
The MVP had left the back half (tailor, save, notify) as stubs; naming the steps forced them
to be built rather than perpetually deferred.

**Resume: hard one-page cap, no exceptions.** Deterministic auto-trim to fit. If it cannot
fit, the job **fails** rather than shipping two pages. A constraint that degrades quietly under
pressure is not a constraint.

**Prep gate: `match_score` > 0.8, capped at 10/day.** The original `fit_score` structurally
tops out near 0.6–0.7, so a literal 0.8 on it selected zero jobs. Full reasoning in `SCORING`.

**Deduplication: three independent levels.** Forever (one preparation per job, ever, via a
cross-source identity hash); daily (one position per company per day); cooldown (20 days on the
same company and role type). Applying twice to the same role is visible to the employer and
unrecoverable — worth three separate mechanisms.

**Delivery: a two-way bot.** Outbound, the digest by 07:00 IST and per-job packs with the
resume attached. Inbound, job URLs sent from the phone are ingested on the next run. The
inbound direction is what makes the manual-URL sources practical rather than a chore.

**Tailoring stays token-lean, with an anti-fabrication validator.** The model reads ~1.5 KB
briefs and returns small structured patches; deterministic code renders the document. Any
number that cannot be traced back to the source resume data **hard-fails the patch**.
An AI writing a resume will invent a plausible metric if allowed to, and on a resume an
invented metric is a lie told to an employer. The system is built so it cannot be produced.

**Hosted database evaluated, rejected.** Single-user local tool; SQLite is ACID and zero-ops,
and the bot already delivers files to the phone — which was the only real argument for hosting.
Revisit only if laptop-off scheduling becomes genuinely painful, and try a scheduled CI job
first.

---

## Reversed decisions

**LinkedIn access: browser automation on a logged-in session → manual URL feed.**
*Original rationale:* avoid terms-violating headless scraping and ban risk by driving the
user's own authenticated session.
*Why it was reversed:* throttled and fragile in practice. Replaced by pasting job URLs into a
file or sending them to the bot, with enrichment from the public page.
The original goal — never scrape a logged-in session — was preserved. Only the mechanism
changed.

**Wellfound: same treatment.** No public API and bot-blocked, so URL feed only.

---

## Kickoff decisions

**Prepare only, never submit.** Auto-submission risks account restriction mid-search. The
human review step costs a minute and removes the entire category of risk.

**Volume: 10 prepared per day, down from 20.** 20 human-reviewed submissions is a full
workday. The binding constraint is human review time, not generation capacity — and quality
tailoring is what protects the callback signal the system needs in order to learn.

**Cost: zero, subscription only, no paid API.** Split into a free deterministic layer and a
subscription reasoning layer. *Consequence accepted, in writing:* the reasoning and
LinkedIn steps are semi-manual rather than headless. This was recorded as a trade-off rather
than discovered later as a limitation.

**Stack: minimal on purpose.** Python + SQLite + a pure-Python TF-IDF implementation + JSON
config. No container runtime, no ML framework. The MVP runs with effectively zero new installs.
For a single-user local tool, dependency count is a maintenance cost with no offsetting benefit.

**Salary: keep unknowns, show a labelled estimate.** 60–80% of JDs omit salary; a strict floor
would discard most of the market. The estimate is soft-weighted and never hard-drops a job, and
it is always labelled as an estimate.

**Source priority: cheapest and most reliable first.** Public ATS JSON before aggregators
before anything requiring a session. Build the boring reliable half first.

**Notes view is one-way.** The database stays the source of truth; the markdown vault is a
generated read view. Anything hand-written in a designated section survives regeneration —
a generated view that destroys human annotation gets abandoned within a week.

---

## Bug log (kept because the root cause was interesting)

**Job descriptions rendered with visible HTML tags.** The cleaner stripped tags *before*
unescaping entities, so entity-encoded markup had no literal angle brackets for the tag pattern
to match until after unescaping — by which point the stripping step had already run. Fixed by
reversing the order: unescape first, then strip.

Worth logging because the visible symptom was cosmetic but the real damage was silent: the
ranking model had been tokenising on `h2`, `p` and `strong`. **A display bug was corrupting the
scoring input** — and nothing about the scores looked wrong.
