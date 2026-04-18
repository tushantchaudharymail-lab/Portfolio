# Problem Discovery
## CallHub AI Intelligence Layer

### Discovery Method

This analysis is based on secondary research across product documentation, industry QA benchmarks, public regulatory data, and direct observation of the CallHub prototype interaction model. Problems are evidenced from operational patterns in outbound call center management, not assumed from first principles.

---

## Signal 1: QA Coverage Gap

**Finding:** Manual QA at scale covers 2-5% of calls. The remaining 95-98% of agent behavior is invisible.

**Evidence:**
- Standard industry QA benchmark for outbound call centers: 2-5 calls reviewed per agent per week
- Top performer Sarah M. makes 342 calls/day. At a weekly manual review of 10 calls, coverage = 10 / (342 x 5) = 0.58%
- At that rate: compliance violations, tone failures, objection handling gaps, and strong performances all go undetected and unreplicable
- The agent leaderboard in the prototype shows scores ranging from 6.8 (David W.) to 9.2 (Sarah M.) — a 35% spread that manual sampling at 2% would statistically miss most of the time

**Implication:** Compliance violations go undetected. Best practices from top performers cannot be systematically replicated. Training decisions are made on an unrepresentative and delayed sample. At organizations running dozens of simultaneous campaigns, the QA gap compounds per campaign.

**Prototype response:** AI Call Scoring screen. 1,847 calls scored automatically in a single day. Every call gets a composite score (0.0-10.0) across 6 dimensions within 2 minutes of the call ending. Coaching suggestions are generated per agent, prioritized by severity.

---

## Signal 2: Random Contact Ordering

**Finding:** Standard outbound dialing systems order contacts by upload sequence, alphabetical order, or random rotation. No behavioral prediction is applied.

**Evidence:**
- No ML-based contact prioritization appears in CallHub's publicly documented feature set
- Adjacent competitors (Salesforce Dialer, HubSpot Calling) offer basic priority fields but no behavioral scoring on predicted answer or conversion probability
- The predictive contact queue in the prototype shows a 61.8% baseline answer rate rising to 73.2% with AI sorting — an 11.4 percentage point lift from reordering the same contact list

**Implication:** Every campaign burns agent time on Cold and At-Risk contacts during the same call window as High Value contacts. A campaign where the best contacts are called last (or not reached at all because the window closes) is a recoverable but systemic waste. For political campaigns operating on election-cycle urgency, the cost of a missed call window is permanent.

**Prototype response:** Predictive Contact Queue screen. Contacts scored 0-100 on predicted answer and conversion probability before the campaign call window opens. 6 tags (High Value, Warm Lead, Engaged, New, At Risk, Cold) with plain-English reasons per contact (example: "Donated 3x, opened last 5 emails").

---

## Signal 3: Zero In-Call Support

**Finding:** Agents operate alone during live calls. No real-time guidance exists for objection handling, tone correction, compliance, or personalization cues.

**Evidence:**
- Standard call center tooling provides post-call scoring (QA) but nothing in-call
- The TCPA (Telephone Consumer Protection Act) requires opt-out disclosure on outbound calls. A missed opt-out statement is a compliance violation that surfaces only in post-call review — days after the call
- The prototype coaching screen shows a COMPLIANCE event at timestamp 3:05: "Reminder: Mention the opt-out option before ending the call (TCPA requirement)" — this is a real, in-the-moment risk that post-call review cannot prevent
- Speaking pace data in the prototype (162 wpm during the example call, vs target of 140 wpm) cannot be corrected retroactively

**Implication:** Compliance violations occur in real time. Conversion opportunities (contact mentions a specific objection, agent has a good counter-script available) are missed in the moment. Post-call coaching is educational but not preventive.

**Prototype response:** Real-Time Agent Coaching screen. Live transcript, sentiment gauge (72%), speaking pace (162 wpm flagged yellow), script match (87%). AI Coach Feed with 4 event types: SUGGESTION (tactical pivots), POSITIVE (reinforcement), WARNING (behavioral flags), COMPLIANCE (legal alerts).

---

## Signal 4: Post-Campaign Blind Spot

**Finding:** After a campaign ends, insight compilation is manual, delayed, and structurally incomplete.

**Evidence:**
- The Post-Campaign Report in the prototype surfaces findings that require joining call logs, sentiment scores, agent performance, A/B test outcomes, and geographic data. Without automation, this analysis takes 2-5 business days across a data analyst, a campaign manager, and a QA lead
- Key findings that emerge from the prototype's auto-report include:
  - Script B outperformed Script A by 50% on donation conversion
  - Suburban zip codes 43081, 43082 had 2x higher positive response vs urban areas
  - 2nd retry calls converted at 19%; 3rd retries at 4%
  - Contacts who received a text before the call were 34% more likely to answer and 2.1x more likely to commit
- Without automation, none of these insights are reliably extracted for every campaign. They emerge ad hoc, if at all

**Implication:** Learning loops are slow. Winning strategies (Script B, optimal call windows, suburban routing) take weeks to institutionalize. Organizations running recurring campaign types repeat avoidable mistakes.

**Prototype response:** Post-Campaign Intelligence Report. Auto-generated within 30 minutes of campaign end. Includes executive summary (under 120 words), 6 AI key findings, and 5 ranked next-campaign recommendations.

---

## Signal 5: Campaign Creation Friction

**Finding:** No autosave combined with no template library creates a high-friction, high-risk campaign setup experience.

**Evidence:**
- A campaign setup with no autosave means any browser crash, accidental navigation, or session timeout destroys all in-progress work
- Every new campaign of the same type (GOTV Reminder, Fundraising Ask) starts from a blank canvas — even if the organization runs this campaign type quarterly
- The prototype implements autosave firing every 10 seconds via a `useEffect` interval, with a visual indicator showing "Draft auto-saved" (green) or "Saving..." (amber) — this is a direct response to a specific friction point
- 5 template types are pre-built: GOTV Reminder (Call + Text), Fundraising Ask (Email + Text + Call), Event RSVP (Text + Email), Volunteer Recruitment (Text + Call), Blank Campaign

**Implication:** Campaign managers lose work, restart from scratch on each campaign cycle, and have no acceleration path for high-frequency campaign types. This increases setup time and reduces the number of campaigns an org can run in a given cycle.

**Prototype response:** Campaign Creator wizard with autosave every 10 seconds, 5 pre-built templates, AI Smart Segment (auto-splits audience into High/Medium/Low priority), and AI script variant generator for A/B testing.

---

## Market Timing

**Why this AI layer is viable now:**

1. **LLM inference cost collapse:** Since mid-2022, LLM inference costs have declined approximately 90%. Real-time audio analysis and NLP scoring are now commercially viable at $0.02/call margins, where 12 months ago they were not.

2. **TCPA enforcement intensity:** FCC enforcement actions on TCPA violations have increased materially. Automated compliance monitoring has moved from a nice-to-have feature to an active risk mitigation tool for organizations running high-volume outbound calling.

3. **2026 US election cycle spend:** Political campaigns, advocacy organizations, and nonprofits are CallHub's primary verticals. The 2026 US midterm cycle is projected to generate $10-12B in political spending, a significant portion flowing to voter contact and outreach operations. Demand for campaign performance tools in this vertical peaks on 2-year cycles.

4. **Outbound AI is underdeveloped vs inbound:** Most AI calling tools (Gong, Chorus, Clari) were built for inbound sales and B2B AE use cases. The outbound campaign market — political, advocacy, nonprofit, call center — has no purpose-built AI intelligence layer.

---

## What Was Intentionally Excluded

This scope list demonstrates deliberate triage, not oversight:

- **Inbound call handling:** CallHub is outbound-first. Inbound IVR and support use cases are a separate product motion.
- **CRM and donor database management:** Existing integrations (NGP VAN, Salesforce, HubSpot) cover this. Rebuilding a CRM inside CallHub would be scope expansion without competitive advantage.
- **Predictive dialing regulation (ATDS rules):** TCPA restrictions on automated dialers are acknowledged. The compliance features in this prototype address agent-side compliance (opt-out disclosure), not dialer-side regulatory classification. That is a legal and infrastructure question, not a product feature.
- **Voice synthesis and AI-powered calling agents:** Fully autonomous AI callers are a separate product category. This prototype focuses on AI augmentation of human agents, not replacement.
- **Multi-language support:** English-only for v1. Internationalization is a separate workstream with localization, model fine-tuning, and regulatory complexity.
