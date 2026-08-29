# PRD: NotifyIQ - AI Notification Recommender

**Author:** Tushant Chaudhary (CPTO)
**Status:** Prototype
**Version:** 1.0
**Date:** April 2026

---

## 1. Problem Statement

Retail and e-commerce teams send push notifications based on copywriter intuition, send-time guesses, and list blasts. The result is predictable:

- Industry average push open rate: 2-5%
- Unsubscribe spikes of 8-15% after poorly timed mass sends
- No feedback loop: teams repeat the same mistakes each campaign

The bottleneck is not send volume or channel access; it is the quality of three decisions made before every send: **what to say**, **when to say it**, and **who to say it to**.

---

## 2. Goal

Give any marketer or PM a single-screen tool that turns a 2-sentence campaign brief into AI-generated, confidence-scored recommendations across copy, timing, and segmentation. The human reviews, approves, and executes. The AI does the research and drafting.

**Primary metric:** Time-to-first-recommendation under 15 seconds.
**Secondary metric:** At least 3 of 4 copy variants rated "usable without editing" by test users.

---

## 3. Users

| Persona | Role | Pain |
|---|---|---|
| **Campaign Manager (Meera)** | Sends 3-5 notification campaigns per week for a retail brand | Spends 40 min per campaign on copy review cycles |
| **Growth PM (Arjun)** | Owns retention metrics; needs segmentation rationale for stakeholder sign-off | Cannot justify send-time decisions with data |
| **Freelance Consultant (Deepa)** | Runs campaigns for 4-6 SMB retail clients | No budget for dedicated copywriter or analytics tool |

---

## 4. Scope

### In Scope (v1 Prototype)

- Campaign brief input form (name, description, goal, channel)
- AI copy variant generation (4 variants, confidence scored)
- AI send-time recommendations (top 3 windows, confidence scored)
- AI segment recommendations (4-5 segments, match scored)
- One-click copy for any generated text
- Demo mode with realistic mock data (no API key needed)
- Model status indicator (shows which Gemini model responded)

### Out of Scope (v1)

- User accounts or saved campaigns
- Direct integration with notification platforms (Firebase, OneSignal, Braze)
- A/B test result ingestion (feedback loop)
- Multi-language copy generation
- Scheduled sends

---

## 5. Feature Requirements

### F-01: Campaign Brief Input

**What:** A form collecting the minimum context the AI needs to generate useful recommendations.

**Fields:**

| Field | Type | Required | Notes |
|---|---|---|---|
| Campaign Name | Text | Yes | Max 80 chars |
| Product / Offer | Textarea | Yes | Max 300 chars; this is the AI's primary context |
| Campaign Goal | Select | Yes | Re-engage / Promote / Announce / Remind / Win-back |
| Channel | Select | Yes | Push / SMS / Email / In-App |

**Constraint:** No audience field on input; the AI infers segments from product + goal. This is intentional: most teams don't know their segments before the AI suggests them.

---

### F-02: Copy Variant Generator

**What:** 4 notification copy variants in distinct persuasion styles.

**Styles:**
- **Urgency:** Time pressure, scarcity ("Only 6 hours left")
- **FOMO:** Social proof, exclusivity ("Customers like you are already...")
- **Benefit-led:** Direct value proposition ("Get 30% off your next order")
- **Curiosity:** Open loop, intrigue ("There's something waiting for you")

**Per variant output:**
- Style label (badge)
- Title (max 65 chars for push; enforced in prompt)
- Body (max 150 chars for push; enforced in prompt)
- Suggested emoji (1 character)
- Confidence score (0-100)
- One-sentence AI reasoning

**Interaction:** One-click copy button per variant (title + body combined).

---

### F-03: Send Time Optimizer

**What:** Top 3 recommended send-time windows for the campaign.

**Per recommendation:**
- Day/time window (e.g., "Tuesday-Thursday, 7:30-9:00 AM")
- Confidence score (0-100)
- Expected open rate range (e.g., "8-12%")
- AI reasoning (2-3 sentences)

**Context the AI uses:** Campaign goal, channel, product category inferred from description.

---

### F-04: Segment Recommender

**What:** 4-5 audience segments the AI identifies as strong fits for this campaign.

**Per segment:**
- Segment name (e.g., "Lapsed Buyers: 30-60 Days")
- Match score (0-100)
- Estimated size (e.g., "12-18% of user base")
- 3 behavioral characteristics (tags)
- AI reasoning (1-2 sentences)

---

### F-05: Model Cascade + Status

**What:** The AI service attempts models in priority order. The footer shows which model responded.

**Cascade order:** `gemini-2.5-flash` > `gemini-2.0-flash` > `gemini-1.5-flash`

**User experience:** No interruption visible to user during failover. If all models fail, a clear error message is shown with a retry button.

---

### F-06: Demo Mode

**What:** Pre-loaded realistic recommendations for a "Summer Clearance Sale" campaign. Activated from the API key setup screen. Useful for portfolio demos and evaluators without a Gemini key.

---

## 6. Non-Functional Requirements

| NFR | Requirement |
|---|---|
| Response time | First recommendation visible within 15 seconds on a standard connection |
| Error handling | All three AI calls are independent; failure of one does not block the other two |
| Character limits | Enforced in both the prompt and the UI display (warning if over limit) |
| Accessibility | Keyboard navigable; color is not the only signal for confidence (text label shown) |
| No data storage | No campaign data is persisted anywhere; all state is in-memory |

---

## 7. Success Criteria

| Metric | Target |
|---|---|
| Time-to-recommendation | Under 15 seconds (P50) |
| Copy usability (informal test) | 3+ of 4 variants usable without editing |
| Demo mode complete flow | Under 2 minutes from landing to viewing all 3 tabs |
| Model fallback | Zero user-visible errors during cascade failover |
