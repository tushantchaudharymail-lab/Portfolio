# RetailShelfAI - Product Requirements Document

**Version:** 1.0 (Prototype)
**Author:** Tushant Chaudhary
**Date:** April 2026
**Status:** Prototype live, backend integration pending

---

## 1. Problem Statement

Field reps in modern and general trade retail spend 40-50 minutes per store visit on:
- Manual shelf auditing (pen/paper or basic form apps)
- Subjective compliance scoring (no image proof)
- Reactive restocking (OOS discovered hours or days after occurrence)
- Disconnected order capture (separate tool or WhatsApp to distributor)

The result: compliance data is 48-72 hours stale by the time it reaches managers, OOS alerts reach the wrong person too late, and reps have no in-store decision support.

**The opportunity:** A field rep with a phone + AI can do in 10 minutes what takes 45 minutes manually, with objective proof and real-time action recommendations.

---

## 2. Product Vision

> RetailShelfAI turns every store visit into a real-time compliance audit with AI-powered recommendations, giving field reps decision support at the shelf and giving managers live territory intelligence.

---

## 3. User Personas

### Primary: Field Rep (Arjun, 28)
- Visits 5-8 stores/day across a defined beat route
- Uses company-issued Android phone (mid-range, sometimes poor connectivity)
- Pain: Forms are slow, repetitive, and give no feedback - he doesn't know if his data matters
- Motivation: Finish visits faster, get recognition for high compliance scores

### Secondary: Zone Manager (Anand, 36)
- Manages 6-8 field reps across a zone
- Reviews compliance scores weekly, gets OOS escalations via WhatsApp
- Pain: No real-time visibility; relies on reps self-reporting
- Motivation: Catch OOS before the distributor does, hit monthly compliance targets

### Tertiary: National Sales Head (Preethi, 44)
- Reviews territory-level reports monthly
- Cares about share of shelf vs. competitors, compliance score trends, rep productivity
- Pain: Data aggregation takes days; no AI-generated insights
- Motivation: Board-ready metrics, revenue attribution from compliance improvement

---

## 4. Success Metrics

| Metric | Baseline | Target |
|---|---|---|
| Visit duration | ~45 min/store | <15 min/store |
| Compliance data freshness | 48-72 hrs stale | Real-time (on visit completion) |
| AI confidence rate | N/A (manual) | >75% high-confidence detections |
| OOS detection rate | ~60% (missed in manual audits) | >90% (AI-detected) |
| Rep adoption | N/A | >80% daily active usage by week 4 |
| Copilot action uptake | N/A | >50% of actions marked resolved within visit |

---

## 5. Scope

### In Scope (This Prototype)
The prototype covers the complete field rep daily loop: login, beat plan, store visit (capture + AI analysis + Q&A + planogram compliance + order), reports, and copilot.

### Out of Scope (This Prototype)
- Manager dashboard (heatmap, territory analytics)
- Real backend API (all data is mock)
- GPS-verified check-in
- Offline-first data sync
- Real push notifications
- Competitor shelf tracking

---

## 6. Feature Requirements

### P0: Core Visit Loop (Implemented)

| ID | Feature | Description |
|---|---|---|
| F-001 | Beat Plan | Daily store route prioritized by distance and visit status |
| F-002 | Store Check-in | Start timed visit, lock to outlet context |
| F-003 | Scene Capture | Photo capture via camera (4 scene types) with gallery fallback |
| F-004 | AI Shelf Analysis | Gemini detects products, brands, facings, OOS, price tags, quality issues |
| F-005 | Human Feedback Loop | Rep marks AI detections correct/wrong before saving |
| F-006 | Scene Q&A | 17 structured compliance questions per scene type |
| F-007 | Planogram Compliance | Diff detected shelf state against planogram, score at SKU level |
| F-008 | Order Capture | SKU-level distributor order with cart total in INR |
| F-009 | Visit Reports | Real-time aggregated analytics across all captured scenes |
| F-010 | AI Copilot (Actions) | Revenue-ranked corrective actions with urgency and "how to fix" |
| F-011 | AI Copilot (Chat) | Multi-turn conversation with visit context |
| F-012 | Notifications | Alert center for OOS, scores, assignments, reminders |

### P0: Backend Integration (Not Implemented, Critical for Production)

| ID | Feature | Description |
|---|---|---|
| B-001 | GPS Check-in | Geofenced check-in, detect ghost visits, enforce proximity |
| B-002 | Scene Upload API | Upload base64 scene image + metadata to backend for persistence |
| B-003 | Push Notifications | Real-time OOS alerts and score notifications via WebSocket |
| B-004 | Real Auth | Replace mock email/password with SSO or OTP-based auth |

### P1: Reliability and Scale

| ID | Feature | Description |
|---|---|---|
| P1-001 | Offline-First | IndexedDB queue for scenes captured without connectivity; sync on reconnect |
| P1-002 | Dynamic Route Optimization | AI reorder beat stops by real-time traffic, missed visits, priority |
| P1-003 | Capture Quality Enforcement | Real-time blur/angle detection before AI analysis is triggered |
| P1-004 | Backend Compliance Scoring | Move compliance engine from client to server for consistency and auditability |
| P1-005 | Rep Performance Dashboard | Personal scorecards, weekly trends, peer benchmarking |

### P2: Intelligence Layer

| ID | Feature | Description |
|---|---|---|
| P2-001 | Manager Heatmap | Territory-level compliance heatmap, OOS hotspots, rep activity |
| P2-002 | Competitor Shelf Intelligence | Detect competitor facings and share of shelf at category level |
| P2-003 | Predictive OOS Alerts | Flag stores likely to go OOS in next 48-72 hrs based on sell-through velocity |
| P2-004 | Ghost Visit Detection | Detect check-ins without scene captures or anomalously short visits |
| P2-005 | Return on Visit (ROV) Score | Composite score: compliance delta + order value + copilot actions resolved |

### P3: Platform

| ID | Feature | Description |
|---|---|---|
| P3-001 | On-Device IR Model | TFLite model for offline image recognition (no network required) |
| P3-002 | ShelfGPT Equivalent | Few-shot learning for new SKU onboarding in <24 hrs |
| P3-003 | Distributor Loop Closure | Connect order captured to distributor dispatch in India GT channel |
| P3-004 | Autonomous Cooler Integration | Close the loop with Vision Group's 1.5M+ connected cooler assets |

---

## 7. AI Design Decisions

### 7.1 Why Google Gemini (not a custom model)

**Decision:** Use Gemini 2.5 Flash/Lite via API for image recognition.

**Rationale:**
- Custom training requires 500-1000+ labeled images per SKU. With 1M+ GS1 SKUs in scope, that is not a viable MVP path.
- Gemini handles multi-modal reasoning out of the box with a structured JSON prompt.
- The feedback loop (rep marks detections correct/wrong) generates training data for a future fine-tuned model.
- **Upgrade path:** Replace Gemini with Store360 IR (Vision Group's proprietary engine) when it supports the API surface.

**Trade-off accepted:** Higher API cost per scene vs. custom model, offset by zero training cost.

### 7.2 Why 5-Model Gemini Cascade

**Decision:** Attempt analysis with model 1; on 429 or 503, wait 300ms and try model 2, through model 5.

**Rationale:**
- Gemini Flash preview models have aggressive rate limits during preview phases.
- A single model dependency means analysis failures block the visit flow.
- The cascade costs at most 1.5 seconds of extra latency per fallback (5 attempts x 300ms), which is acceptable.
- Model quality degrades slightly with each fallback, which the rep can compensate with the feedback loop.

### 7.3 Why Parallel Q&A and AI Analysis

**Decision:** The AI analysis call fires immediately after photo capture. The Q&A form is displayed at the same time. The rep answers questions while AI processes in the background.

**Rationale:**
- Gemini analysis takes 2-5 seconds per image.
- Sequential flow (capture → wait for AI → Q&A) adds 2-5 seconds of idle time per scene.
- Parallel flow eliminates the wait: by the time the rep submits 4-5 required questions (~30 seconds), AI is done.
- State machine: `idle` > `questions_parallel` (AI running + Q&A shown) > `finalizing` (AI done, wait for Q&A if needed) > `compliance` or `idle`.

### 7.4 Why 60/40 Compliance Formula

**Decision:** `Overall Score = (Facing Compliance x 0.6) + (OOS Score x 0.4)`

**Rationale:**
- Facing compliance (are the right products in the right positions with the right facings?) is the primary planogram objective.
- OOS (is the product present at all?) is a harder failure state and gets weighted separately.
- 60/40 reflects industry practice: availability (OOS) is a threshold condition; facing compliance is the optimization target.
- The formula is transparent and explainable to field reps and managers.

### 7.5 Why Revenue-Weighted Copilot Actions

**Decision:** Rank corrective actions by estimated monthly revenue impact (INR).

**Rationale:**
- Reps face 5-10 potential fixes per visit. Without ranking, they pick the easiest, not the most important.
- Revenue impact gives managers and reps a shared language: "fixing this OOS is worth ~5,200/month."
- Urgency tier (High/Medium/Low) is derived from impact: High >3,000 INR/month, Medium 500-3,000 INR/month, Low <500 INR/month.
- Formula: OOS impact = `MRP x planogram_facings x 30 x 0.65`; Shortage impact = `(planned - actual) x MRP x 30 x 0.3`.

---

## 8. Non-Functional Requirements

| Requirement | Target |
|---|---|
| AI analysis latency | <5 seconds per scene (Gemini) |
| Screen navigation | <500ms transition |
| Offline tolerance | Full visit can be captured offline; sync on reconnect (P1) |
| Image quality | Minimum 720p JPEG; quality issues flagged by AI |
| Mobile viewport | Optimized for 375px width (iPhone SE minimum) |
| Browser support | Chrome on Android (primary), Safari on iOS (secondary) |
| Session persistence | localStorage (survives browser refresh, not device wipe) |

---

## 9. Open Questions

| # | Question | Owner | Status |
|---|---|---|---|
| Q1 | Should planogram compliance scoring run client-side or server-side in production? | Engineering | Open |
| Q2 | What is the GPS tolerance for geofenced check-in? 50m, 100m, 200m? | Product | Open |
| Q3 | Which distributor system does the order need to integrate with for GT channel? | Business | Open |
| Q4 | Should the Copilot chat history persist across visits or be session-scoped? | Product | Open |
| Q5 | Is the AI feedback data (correct/wrong marks) sufficient for fine-tuning or do we need structured labeling? | AI team | Open |
