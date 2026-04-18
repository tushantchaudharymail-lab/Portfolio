# Revenue Model
## AI Add-on Pricing Design

---

## Design Principle

The AI Intelligence Layer is priced as an **additive per-call surcharge**, not a new SKU and not a seat-based add-on.

This means:
- No contract renegotiation for existing customers
- No feature gating of existing plans
- Billing increments with usage — customers pay more when they call more, which is exactly when they extract the most AI value
- The surcharge is self-explanatory: every call where the AI scored the agent, prioritized the contact, and supported the coaching earns the $0.02

The pricing model is shown directly in the prototype sidebar: "AI Add-on Active / 1,847 calls scored today / $0.02/call AI surcharge." This is intentional — customers should see what they are paying for and why.

---

## Pricing Mechanism

**$0.02 per call** when AI Add-on is enabled on a campaign

This charge applies to every call where:
1. The call is made through a campaign with AI Add-on enabled
2. The call connects (answered, voicemail, or disposition logged)
3. The AI scoring pipeline has access to the call recording

Unanswered calls (no answer, number unavailable) are not charged the AI surcharge since no scoring occurs.

---

## Unit Economics

### Cost Side (Estimated at Launch Volume)

| Cost Component | Per-Call Estimate | Notes |
|---------------|-----------------|-------|
| ASR transcription (Deepgram or equivalent) | ~$0.009 | ~$0.0045/min x avg 2 min/call |
| LLM inference (scoring + coaching suggestion generation) | ~$0.003-0.005 | GPT-4o-mini or Claude Haiku class model |
| Real-time streaming infra overhead | ~$0.001 | WebSocket connections, event queuing |
| **Total estimated COGS** | **~$0.013-0.015/call** | |

**Gross margin on AI surcharge:** approximately 25-35% at launch volume

This is intentionally lean in v1. Margin improves as:
1. Call volume grows: ASR providers offer tiered volume discounts above 500K minutes/month
2. Models are fine-tuned on CallHub-specific call data: reduces LLM inference cost by 40-60% vs generic models
3. Non-real-time features (call scoring, report generation) shift to batch processing: significantly reduces per-unit infra cost

**Target margin at scale (12 months post-GA, 5M AI calls/month):** 50-60%

---

## ARR Projection Model

### Assumptions

- CallHub estimated monthly platform call volume: 20M calls (estimate based on publicly comparable call center SaaS at similar customer counts)
- Adoption ramps over 12 months post-GA
- Unanswered calls excluded from surcharge (assume 35% answer rate on excluded calls, so chargeable calls = answered + voicemail)

### Scenarios

| Scenario | AI Add-on Adoption | Monthly AI Calls | Monthly Revenue | ARR |
|----------|-------------------|-----------------|----------------|-----|
| Conservative (10%) | 10% of platform calls | 2M | $40K | $480K |
| Base (25%) | 25% of platform calls | 5M | $100K | $1.2M |
| Stretch (50%) | 50% of platform calls | 10M | $200K | $2.4M |

### Monthly Gross Profit (Base Scenario at $0.015 COGS)

| Month | AI Calls | Revenue | COGS | Gross Profit |
|-------|---------|---------|------|-------------|
| Month 1 | 500K | $10K | $7.5K | $2.5K |
| Month 3 | 1.5M | $30K | $21K | $9K |
| Month 6 | 3M | $60K | $40K | $20K |
| Month 12 | 5M | $100K | $60K | $40K |

Month 12 gross profit: $40K/month = $480K GPM ARR at 25% adoption.

---

## Adoption Levers

### Lever 1: Default-On for New Campaigns

Present the AI Add-on as an opt-out, not opt-in, during the Campaign Creator Review step (Step 5). The checkbox reads "AI Add-on: Enabled ($0.02/call)" and is pre-checked. Campaign managers who do not want it can uncheck.

**Rationale:** Default-on leverages status quo bias. The first campaign run with AI enabled creates a proof point (answer rate lift, automated report) that makes future opt-outs unlikely.

### Lever 2: ROI Visibility in Post-Campaign Report

The Post-Campaign Report shows "Cost per Convert: $3.42 (22% below budget)." The AI surcharge is already embedded in the cost-per-convert calculation. Customers see the ROI before they see the cost line — making the surcharge feel like a performance investment, not an expense.

**Example framing (from report):**
- Campaign AI surcharge total: 1,847 calls x $0.02 = $36.94
- Additional conversions from AI queue vs random order: +340 estimated
- Cost per additional conversion from AI: $0.11

### Lever 3: First-Campaign Answer Rate Proof Point

On the first campaign where AI queue is enabled, show the answer rate delta prominently: "This campaign achieved 73.2% answer rate. Without AI contact ordering, the baseline is 61.8%. The AI surcharge on this campaign was $X. The +11.4pp lift generated approximately Y additional conversations."

This reframes the surcharge as a performance multiplier rather than a feature fee.

---

## Pricing Sensitivity Analysis

| Price Point | Estimated Gross Margin | Risk |
|------------|----------------------|------|
| $0.01/call | Breakeven or loss at current COGS | Insufficient buffer for infra spikes; model improvement investment unfunded |
| $0.02/call | 25-35% gross margin | Current recommendation. Viable above 500K charged calls/month |
| $0.03/call | 45-55% gross margin | Higher resistance from price-sensitive customer segments (nonprofits, small advocacy orgs) |
| $0.05/call | 65-70% gross margin | Risks competitive entry from lower-cost alternatives targeting CallHub's customer base |

**Recommendation:** Launch at $0.02/call. Review pricing at 6 months post-GA based on actual COGS data, competitive response, and churn signal from the AI Add-on specifically.

---

## Enterprise Pricing Exception

For customers calling more than 1 million AI-enabled calls per month, offer a negotiated flat monthly AI fee rather than per-call billing.

**Rationale:**
- Per-call billing at this scale creates billing unpredictability for the customer and operational overhead for CallHub
- A flat fee of $10K-$20K/month at 1M+ calls still delivers strong margin while simplifying the commercial relationship

**Threshold:** Trigger flat-fee conversation when a customer's AI surcharge invoices exceed $15K/month for 2 consecutive months.

---

## What Is Not Monetized in v1

These features are included with the AI Add-on or with base plan access and are intentionally not separately monetized:

| Feature | Pricing | Rationale |
|---------|---------|-----------|
| Post-Campaign Intelligence Report | Included with AI Add-on | Demonstrates AI Add-on ROI; bundling increases perceived value of the surcharge |
| Campaign Creator templates | Included in base plan | Retention feature; reduces churn by improving setup experience for all users |
| Analytics Dashboard | Included in base plan | Visibility creates attachment to the platform even for non-AI users |
| AI Smart Segment (audience segmentation in wizard) | Included with AI Add-on | Pre-conditions audience for the predictive queue; bundling is natural |

These features are retention plays with indirect monetization through reduced churn and increased campaign volume on the platform.
