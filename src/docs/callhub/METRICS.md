# Success Metrics Framework
## CallHub AI Intelligence Layer

---

## North Star Metric

**Campaign Conversion Rate**

Defined as: `Positive Commits / Total Contacts Reached`

**Rationale:** This metric captures the core value delivered to CallHub's customers — their campaigns work better. Every AI feature in the Intelligence Layer either directly improves this rate or improves the conditions that produce it. When customers' campaigns convert better, they run more campaigns, call more contacts, and generate more volume on the platform. This drives both retention and expansion revenue.

**Current baseline (from prototype GOTV campaign):** 8.7% (1,112 positive commits / 12,800 contacts)

**Why not "calls made" or "contacts reached"?**
Volume metrics measure activity, not outcomes. A campaign that calls 50,000 contacts and converts 1% is worse than one that calls 12,800 and converts 8.7%. The North Star must reflect quality of outcome, not quantity of effort.

---

## OKRs: Q3 2026 (v1 Launch)

### Objective 1: Demonstrably improve campaign outcomes for customers who adopt the AI Add-on

| Key Result | Baseline | Target | Measurement Source |
|-----------|---------|--------|--------------------|
| KR1: Average answer rate for campaigns with AI queue enabled | 61.8% (random order baseline) | >= 70.0% | call_logs.outcome vs contact_scores.composite_score |
| KR2: Average AI call composite score across all scored agents | 7.2 (estimated pre-launch) | >= 7.8 | scoring_results.composite_score aggregate |
| KR3: Percentage of campaigns using A/B script testing | ~5% (manual setup) | >= 30% | campaign.script_variant IS NOT NULL |

### Objective 2: Reduce campaign management overhead

| Key Result | Baseline | Target | Measurement Source |
|-----------|---------|--------|--------------------|
| KR4: Post-campaign report generation time | 2-5 business days (manual) | 100% of reports within 30 minutes of campaign end | report_store.generated_at - campaign.ended_at |
| KR5: Campaign setup time (wizard step 1 to launch) | Unknown — instrument at launch | Measure and set target at 30 days post-GA | campaign_events.step_completed timestamps |

### Objective 3: Establish AI Add-on as a net-new revenue line

| Key Result | Baseline | Target | Measurement Source |
|-----------|---------|--------|--------------------|
| KR6: AI Add-on attach rate on new campaigns | 0% | >= 20% within 60 days of GA | campaign.ai_addon_enabled / total new campaigns |
| KR7: AI Add-on ARR at 90 days post-launch | $0 | >= $200K ARR | billing: AI surcharge invoiced × 12 |

---

## Feature-Level Metrics

### AI Call Scoring (Module: SCORING)

| Metric | Type | Target | Notes |
|--------|------|--------|-------|
| Call coverage rate (% of completed calls scored) | Output | 100% | No sampling; every call must have a score |
| Time-to-score after call end | Output | < 2 minutes (p95) | p99 acceptable at < 5 minutes |
| Score accuracy vs human QA sample | Quality | >= 85% agreement | Sample 100 calls/week; human QA scores independently; compare |
| Coaching suggestion relevance rating (agent or supervisor feedback) | Quality | >= 4.0 / 5.0 | In-app thumbs up/down on each suggestion |
| Supervisor QA hours per week (should decline) | Outcome | 50% reduction at 60 days | Supervisor self-report in quarterly survey |

### Predictive Contact Queue (Module: QUEUE)

| Metric | Type | Target | Notes |
|--------|------|--------|-------|
| Answer rate lift (AI-sorted vs random, same campaign audience) | Outcome | >= +10 percentage points | A/B measurement at campaign level |
| Model precision at top-20% of queue | Quality | >= 75% | % of top-quintile contacts who actually answer |
| Adoption rate (% of campaigns with queue enabled) | Adoption | >= 60% at 30 days post-GA | campaign.queue_enabled / total campaigns |
| Model re-score latency for intra-campaign updates | Output | < 5 minutes | When a contact answers mid-campaign |

### Real-Time Agent Coaching (Module: COACHING)

| Metric | Type | Target | Notes |
|--------|------|--------|-------|
| Coaching event delivery latency (audio trigger to screen display) | Output | < 3 seconds (p95) | Measure from trigger phrase timestamp to coaching_events.created_at |
| COMPLIANCE event false positive rate | Quality | < 5% | Supervisor reviews flagged compliance events weekly |
| Conversion rate: agents using coaching vs agents not using coaching | Outcome | >= +8 percentage points | Segment by coaching_enabled flag on agent session |
| Agent satisfaction with coaching feed (NPS-style) | Quality | >= 7.0 / 10 | Post-call survey, 10% sample rate |
| Coaching event dismiss rate per event type | Quality | Monitor; flag if COMPLIANCE dismiss rate > 40% | Indicates agents find alerts irrelevant |

### Campaign Creator (Module: CAMPAIGN)

| Metric | Type | Target | Notes |
|--------|------|--------|-------|
| Work lost due to missing autosave (support tickets) | Output | 0 tickets per month | Track "lost campaign work" support category |
| Template selection rate vs Blank Campaign | Adoption | >= 60% of campaigns use a template | campaign.template_id IS NOT NULL |
| A/B test activation rate | Adoption | >= 25% of campaigns have a Variant B | campaign.script_variant = 'B' |
| Campaign wizard completion rate (step 1 to launch) | Output | >= 85% | Track step abandonment funnel |
| Average time to campaign launch from step 1 | Output | Baseline + 20% reduction at 90 days | Instrument step_completed events |

### Post-Campaign Report (Module: REPORT)

| Metric | Type | Target | Notes |
|--------|------|--------|-------|
| Report availability SLA | Output | 100% of reports available within 30 minutes of campaign end | SLA breach = report.generated_at - campaign.ended_at > 30 min |
| Executive Summary accuracy (fact-check sampling) | Quality | 0 numeric errors per 10 reports sampled | Manual review of 10% of reports weekly |
| Report view rate (% of campaign managers who open the report) | Adoption | >= 75% of campaigns have at least 1 report view | report_views.count > 0 per campaign |
| Report share or export rate | Adoption | >= 40% of campaigns have a PDF export | report_exports per campaign |

---

## Guardrail Metrics

These must not degrade after the AI Add-on launches. If any guardrail is breached, pause AI feature rollout for that segment.

| Guardrail | Threshold | Action if Breached |
|-----------|-----------|-------------------|
| Existing campaign creation success rate | Must not drop below 99% | Rollback Campaign Creator changes; hotfix |
| Platform API p99 latency (non-AI endpoints) | Must not increase by more than 50ms vs pre-launch baseline | Investigate and isolate AI pipeline from core API |
| Agent call completion rate | Must not degrade from pre-AI-add-on baseline | Disable coaching feature for affected agents; investigate |
| Customer billing support tickets | Must not increase more than 10% in the 30 days post AI Add-on launch | Pause new AI Add-on activations; audit billing logic |
| Campaign launch failure rate | Must remain below 0.5% | Immediate hotfix priority; AI Add-on disabled on launch path |

---

## Measurement Approach

### Instrumentation Required

**Campaign Creator:**
- `campaign_events` table: log `step_viewed`, `step_completed`, `template_selected`, `autosave_triggered`, `ab_variant_generated`, `ab_variant_accepted` events
- Add `ai_addon_enabled` boolean to campaigns table at creation time

**AI Call Scoring:**
- `scoring_results.scored_at` timestamp relative to `call_logs.ended_at`
- `coaching_suggestion_feedback` table: (suggestion_id, rating: thumbs_up/thumbs_down, dismissed_at)

**Predictive Contact Queue:**
- `contact_scores.scored_at` timestamp; compare against campaign start
- Log actual call outcomes (answered/no_answer) per contact_score tier post-campaign

**Real-Time Coaching:**
- `coaching_events.created_at` timestamp relative to trigger phrase detection
- `coaching_event_feedback` table: (event_id, dismissed: bool, dismissed_at timestamp)

**Post-Campaign Report:**
- `report_store.generated_at` relative to `campaign.ended_at`
- `report_events` table: (report_id, event_type: viewed/exported, user_id, timestamp)

### Review Cadence

| Cadence | Metrics Reviewed |
|---------|----------------|
| Weekly | North Star conversion rate; guardrail metrics; latency SLAs |
| Monthly | OKR progress; feature-level quality metrics; coaching satisfaction survey |
| Per-campaign | AI Add-on attach rate; answer rate lift for that campaign; report view rate |
| Quarterly | Supervisor QA hours reduction; pricing sensitivity feedback; model accuracy audit |
