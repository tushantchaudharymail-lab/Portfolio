# Product Requirements Document
## CallHub AI Intelligence Layer — v1.0

**Status:** Draft
**Author:** Tushant
**Last Updated:** April 2026
**Target Release:** Q3 2026 (12-week sprint cycle)

---

## Problem Statement

CallHub is a mature, capable outbound communication platform. Campaign managers can configure multi-channel campaigns, agents can dial at scale, and supervisors can see aggregate metrics. What the platform cannot do is learn from its own data in real time. Every call generates signal — tone, pace, objection patterns, conversion outcomes, timing — and today that signal is either sampled manually at 2% QA coverage or discarded entirely.

The result is a platform that runs campaigns well but cannot make them better automatically. Organizations running recurring campaign types (GOTV, fundraising, volunteer recruitment) repeat the same setup process from scratch, cannot identify their best contacts before calling them, have no in-call support for agents facing live objections, and receive post-campaign summaries days after the campaign ends — too late to act on.

This PRD specifies the AI Intelligence Layer: a set of six AI-powered features that sit on top of CallHub's existing telephony and campaign infrastructure, deliver measurable performance improvements, and are monetized via a $0.02/call add-on surcharge.

---

## Goals

### Primary Goals

1. Increase average campaign conversion rate by at least 10% through predictive contact ordering
2. Achieve 100% call QA coverage, up from approximately 2% manual sampling
3. Reduce post-campaign reporting time from 2-5 days to under 30 minutes via automated report generation
4. Surface real-time compliance risk (TCPA opt-out requirements) before violations occur
5. Establish the AI Add-on as a net-new revenue line, targeting $200K ARR at 90 days post-GA

### Non-Goals (explicitly out of scope for v1)

- Inbound call transcription or IVR integration
- Native CRM or donor database (relies on existing integrations)
- Voice synthesis or AI-powered autonomous calling agents
- Multi-language support beyond English

---

## Target Users

| Persona | Role | Primary Need |
|---------|------|-------------|
| Campaign Manager | Configures and runs outbound campaigns | Faster setup, more predictable campaign outcomes, less manual post-campaign analysis |
| Call Center Agent | Makes outbound calls | In-call guidance to handle objections and reduce cognitive load during high-volume calling |
| Supervisor / QA Lead | Monitors agent quality and compliance | Full QA coverage without manual call listening; targeted coaching based on data |
| Org Leadership | Reviews campaign results and makes strategic decisions | Instant, reliable post-campaign intelligence without waiting on a data analyst |

---

## Feature Specifications

---

### Feature 1: AI Call Scoring Engine

**Module ID:** SCORING

**Description:**
Every completed call is transcribed and scored automatically using ASR (Automatic Speech Recognition) and an LLM classifier fine-tuned on call center behavior patterns. Scoring happens asynchronously within 2 minutes of call end.

**Scoring Dimensions:**

| Dimension | Example Score | What It Measures |
|-----------|-------------|-----------------|
| Script Adherence | 85/100 | Did the agent follow the approved script structure? |
| Tone and Empathy | 78/100 | Was the tone warm, appropriate, and non-robotic? |
| Objection Handling | 62/100 | Did the agent address objections effectively without ending the call? |
| Call-to-Action Delivery | 90/100 | Was the ask clear and delivered at the right moment? |
| Active Listening | 72/100 | Did the agent pause, respond to contact cues, and avoid interrupting? |
| Compliance | 95/100 | Were all required disclosures made (opt-out, org identification)? |

**Score Thresholds:**

| Composite Score | Status | Action |
|----------------|--------|--------|
| >= 8.0 | Green (Exemplary) | No action required |
| 7.0-7.9 | Yellow (Acceptable) | Monitor; coaching optional |
| < 7.0 | Red (Coaching Required) | Flag on leaderboard; coaching suggestions generated |

**Outputs:**
- Per-call score card with dimension breakdown
- Agent leaderboard (sorted by composite score)
- Coaching suggestions per agent: 3 priority levels (High, Medium, Low), dimension-specific
- Aggregate weekly trend per agent

**Current agent scores (from prototype):**

| Agent | Score | Status |
|-------|-------|--------|
| Sarah M. | 9.2 | Exemplary |
| Priya K. | 8.9 | Exemplary |
| James L. | 8.7 | Exemplary |
| Elena R. | 8.1 | Acceptable |
| Marcus T. | 7.4 | Acceptable |
| David W. | 6.8 | Coaching Required |

**Trigger:** Within 2 minutes of call end timestamp

**Failure mode:** If ASR fails, flag call as "Score pending" — never show a score of 0 to avoid false negative coaching flags.

---

### Feature 2: Predictive Contact Queue

**Module ID:** QUEUE

**Description:**
Before a campaign's call window opens, an ML model scores every contact in the audience list on predicted answer probability and predicted conversion probability. The queue is sorted highest-to-lowest composite score so agents always call the most likely contacts first.

**Input Signals:**

| Signal | Type | Notes |
|--------|------|-------|
| Historical answer rate | Float | Prior calls to this contact |
| Days since last contact | Integer | Recency decay |
| Prior sentiment average | Float | Average sentiment from past calls |
| Email open rate (30 days) | Float | Cross-channel engagement signal |
| Event attendance count | Integer | Behavioral commitment signal |
| Donation or action count | Integer | Conversion history |

**Output Tags:**

| Tag | Score Range | Example Contact and Reason |
|-----|-----------|--------------------------|
| High Value | 90-100 | Maria G. (96): "Donated 3x, opened last 5 emails" |
| Warm Lead | 80-89 | Robert K. (91): "Volunteer signup, attended 2 events" |
| Engaged | 70-79 | Linda P. (87): "Answered 4/5 calls, positive sentiment" |
| New | 60-69 | Tom B. (74): "New subscriber, opened welcome email" |
| At Risk | 50-59 | Susan H. (52): "1 donation, no recent activity" |
| Cold | Below 50 | James F. (34): "Opted out of emails, 1 call answered" |

**Performance baseline (from prototype):**
- Random order baseline answer rate: 61.8%
- AI queue answer rate: 73.2%
- Lift: +11.4 percentage points

**Re-scoring trigger:** If a contact answers a call mid-campaign (even for another org), re-score that contact's position in the queue to reflect updated recency.

---

### Feature 3: Real-Time Agent Coaching

**Module ID:** COACHING

**Description:**
While a call is in progress, a streaming ASR pipeline transcribes the audio and an NLP classifier fires coaching events to the agent's screen in near-real-time. The agent sees a coaching feed panel that updates within 3 seconds of the triggering speech pattern.

**Coaching Event Types:**

| Type | Trigger Example | Message Example |
|------|----------------|----------------|
| SUGGESTION | Contact mentions "budget concerns" | "Contact mentioned 'budget concerns' — try: 'Every dollar goes directly to local programs in your district.'" |
| POSITIVE | Agent addresses contact by first name | "Great job using the contact's name! Personalization increases engagement by 23%." |
| WARNING | Speaking pace exceeds 170 wpm | "Speaking pace is too fast (184 wpm). Slow down to approximately 140 wpm for better comprehension." |
| COMPLIANCE | No opt-out mention detected near call end | "Reminder: Mention the opt-out option before ending the call (TCPA requirement)." |

**Live Metrics Panel (shown alongside coaching feed):**
- Sentiment gauge (0-100%, refreshed every 5 seconds)
- Speaking pace in words per minute (flagged yellow above 160 wpm, red above 180 wpm)
- Script match percentage (how closely agent is following the approved script)

**Latency target:** Coaching events delivered within 3 seconds of triggering speech pattern. Stretch goal: under 1.5 seconds.

---

### Feature 4: Post-Campaign Intelligence Report

**Module ID:** REPORT

**Description:**
A fully automated post-campaign report generated within 30 minutes of campaign completion. The report requires no analyst input and is immediately shareable.

**Report Sections:**

1. **Executive Summary:** Narrative paragraph (under 120 words). Generated by LLM from structured campaign data. Contains no raw numbers without units or context.

2. **KPI Summary:**

| Metric | Example Value |
|--------|--------------|
| Total Outreach | 18,412 (Calls + Texts + Emails) |
| Contact Rate | 67.3% (vs 63.1% benchmark) |
| Positive Commits | 1,112 (8.7% conversion) |
| Cost per Convert | $3.42 (22% below budget) |

3. **AI Key Findings (6 finding cards):**
   - Script B wins A/B test: 50% higher conversion. "Your vote matters" opening outperformed standard greeting.
   - Optimal call windows confirmed: 10AM-12PM had 78% answer rate; Sunday evenings had 22%.
   - Geographic insight: Suburban zip codes 43081, 43082 had 2x higher positive response vs urban areas.
   - Agent utilization gap: Top 3 agents made 55% of all conversions. Redistributing contacts could lift overall results 18%.
   - Multi-channel lift: Contacts who received a text before the call were 34% more likely to answer and 2.1x more likely to commit.
   - Retry strategy: 2nd attempt calls converted at 19%. 3rd attempts dropped to 4%.

4. **Next Campaign Recommendations (5 ranked):**
   - Roll out Script B as default for all GOTV campaigns (projected +50% conversion lift)
   - Pre-send a text 24 hours before calling (34% higher answer rate)
   - Concentrate calling between 10AM-12PM and 5PM-7PM (2.3x ROI vs off-peak)
   - Cap retry attempts at 2 per contact
   - Assign suburban zip codes to top-performing agents

**SLA:** Report available within 30 minutes of campaign end timestamp.
**Fallback:** If LLM generation fails, surface raw structured metrics without narrative. Never block report availability.

---

### Feature 5: Campaign Creator (UX Improvement)

**Module ID:** CAMPAIGN

**Description:**
A redesigned campaign setup experience: 5-step wizard with autosave, pre-built templates, AI audience segmentation, and AI script variant generation for A/B testing.

**Wizard Steps:** Template, Audience, Message, Schedule, Review

**Templates:**

| Template | Channels | Use Case |
|----------|---------|---------|
| GOTV Reminder | Call + Text | Election day turnout |
| Fundraising Ask | Email + Text + Call | Donation appeal with follow-up |
| Event RSVP | Text + Email | Event invite and confirmation |
| Volunteer Recruitment | Text + Call | New volunteer signup |
| Blank Campaign | Custom | Build from scratch |

**AI Features within the wizard:**
- **AI Smart Segment:** Auto-splits audience into High Priority (2,340 contacts, 18%), Medium Priority (5,120, 40%), Low Priority (5,340, 42%) based on engagement signals
- **AI Script Optimizer:** Generates a Variant B script from the existing Variant A for A/B testing. Agent can click "Use as Variant B" or "Regenerate."
- **Schedule Suggestion:** "AI suggests scheduling calls between 10AM-12PM and 5PM-7PM for highest answer rates in [target geography]"

**Autosave behavior:**
- Triggers every 10 seconds
- Visual indicator: "Draft auto-saved" (green) or "Saving..." (amber)
- Timestamp shown: "Last saved Xs ago"
- On browser restore: most recent autosaved draft is fully restored

---

### Feature 6: Multi-Channel Analytics Dashboard

**Module ID:** ANALYTICS

**Description:**
Unified real-time dashboard showing performance across Calls, Texts, and Emails in a single view, with AI-analyzed sentiment and a full cross-channel attribution funnel.

**Dashboard Components:**

- 4 KPI cards: Total Outreach (18,412), Contact Rate (67.3%), Conversions (1,112), Avg AI Call Score (7.8)
- Multi-channel area chart: Mon-Sun, stacked Calls / Texts / Emails with daily volume
- AI Sentiment donut: Positive 42%, Neutral 31%, Negative 18%, Unresolved 9%
- Cross-Channel Attribution Funnel:

| Stage | Count | Drop-off to Next |
|-------|-------|-----------------|
| Text Sent | 12,400 | 79% opened |
| Text Opened | 9,800 | 43% email follow-up |
| Email Follow-up | 4,200 | 67% call connected |
| Call Connected | 2,800 | 59% positive response |
| Positive Response | 1,650 | 54% donated/acted |
| Donation/Action | 890 | — |

- A/B Script Test results bar chart (Script A control vs Script B AI-optimized)
- Best Time to Call area chart (peak window: 10AM-12PM and 5PM-7PM)

---

## Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|-----------|
| Real-time transcription latency exceeds 3 seconds | Medium | High | Use streaming ASR (Deepgram streaming); degrade gracefully to post-call coaching if latency spikes |
| False positive compliance alerts during calls | High | Medium | Set compliance model to high recall; agents can dismiss events; review false positive rate weekly |
| AI call scores gamed by agents (scripted behavior during known review calls) | Low | Medium | Scores are not disclosed to agents during calls; only supervisors see the leaderboard |
| LLM hallucination in coaching suggestions or post-campaign reports | Medium | High | Frame suggestions as options, not instructions; add source metric citation to each suggestion |
| Agent adoption resistance (feel monitored rather than supported) | Medium | Medium | Emphasize POSITIVE event type in onboarding; frame coaching as assistant, not evaluator |

---

## Dependencies

1. Streaming ASR service (Deepgram or AWS Transcribe Streaming) integrated with CallHub telephony audio stream
2. Sentiment analysis model (AWS Comprehend or custom BERT fine-tuned on call center data)
3. Historical call and contact outcome data for training the Predictive Queue scoring model (minimum 10,000 labeled call records)
4. A/B test framework for script variant assignment and outcome attribution

---

## Open Questions

1. **AI score visibility for agents:** Should agents see their own call scores in real time, or only supervisors? Showing scores to agents may drive behavior change faster but risks gaming. Recommend: supervisors only for v1; evaluate opening to agents after 90 days.

2. **Acceptable false-positive rate for COMPLIANCE alerts:** A too-sensitive model fires compliance warnings constantly, training agents to ignore them. A too-loose model misses real violations. Define threshold before model deployment (recommend targeting < 5% false positive rate).

3. **Intra-campaign re-scoring:** Should the Predictive Queue model re-score contacts during an active campaign if new behavioral signals arrive (e.g., contact answered a call from another organization that day)? Technically feasible; requires real-time data pipeline. Deprioritize for v1; design architecture to support it.

4. **Enterprise pricing for large-volume customers:** At $0.02/call, a customer making 2M calls/month pays $40K/month. Does CallHub want per-call billing at that level, or a negotiated flat fee? Recommend: negotiate flat monthly AI fee for customers above 1M calls/month.
