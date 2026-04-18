# RetailShelfAI — Product Roadmap

**Author:** Tushant Chaudhary, CPTO
**Date:** April 2026
**Horizon:** 12 months post-prototype

This roadmap prioritizes by impact and dependency, not by quarter. Each item includes the business rationale and estimated effort so engineering and product can make tradeoff decisions together.

---

## Current State (Prototype)

The prototype validates the core hypothesis: a field rep with a phone + AI can conduct a structured compliance audit, place a distributor order, and receive revenue-ranked corrective actions in under 15 minutes.

**What works today:**
- Full visit loop (beat plan, check-in, capture, Q&A, orders, reports, copilot)
- AI shelf analysis via Gemini 5-model cascade
- Planogram compliance scoring at SKU level
- Revenue-weighted corrective actions
- Multi-turn Copilot chat

**What is mocked:**
- Authentication (no real SSO/OTP)
- Data persistence (in-memory, resets on refresh)
- Backend API (all data is local mock)
- GPS check-in (no geofence validation)
- Push notifications (static list, no real-time)

---

## P0: Backend Integration (Now, 0-3 months)

These items are blockers for any production pilot. Without them, the app cannot be used beyond demo.

| Feature | Business Impact | Effort | Dependency |
|---|---|---|---|
| Real Authentication (OTP/SSO) | Security requirement; prevents unauthorized access to compliance data | M | Identity provider setup |
| Scene Upload API | Without server persistence, captured data is lost on browser close | M | Storage backend (S3/blob) |
| Beat Plan API | Reps' daily routes change daily; static mock cannot work in production | S | Route planning service |
| GPS-Verified Check-in | Prevents ghost visits; required for compliance audit integrity | M | Backend geofence validation |
| Push Notifications Backend | OOS alerts lose value if they arrive hours late | L | Event bus + WebSocket server |
| Planogram API | Planograms change with promotions; static mock goes stale within days | S | Planogram management system |

**P0 output:** A production-deployable pilot-ready build that can run 5-10 field reps in a single zone with real data persistence.

---

## P1: Reliability and Scale (Next, 3-6 months)

These items are required before rolling out to all field reps. Without them, the app breaks under real-world conditions (poor connectivity, high visit volumes).

| Feature | Business Impact | Effort | Dependency |
|---|---|---|---|
| Offline-First (IndexedDB + sync) | Field reps in GT/Tier-2 cities often have 2G connectivity; losing captured data mid-visit destroys adoption | L | P0 backend APIs |
| Real-Time Capture Quality Enforcement | Blurry or badly angled photos degrade AI confidence; catching this before submission saves re-visit costs | M | Native camera API |
| Dynamic Route Optimization | Static priority-based routing wastes 10-15 min/day in travel time; AI reordering by traffic + visit urgency recovers this | L | Maps API + route engine |
| Backend Compliance Scoring | Client-side scoring is not auditable; managers cannot trust scores computed on the device | M | P0 backend + planogram API |
| Rep Performance Dashboard | Reps need personal feedback loops (weekly scores, peer benchmarks) to sustain adoption | M | P0 backend + analytics DB |
| Distributor Order Integration (GT) | Order captured in the app has no value if a rep still has to WhatsApp it separately | L | Distributor ERP / API |

**P1 output:** A stable, offline-capable product suitable for 100+ rep rollout across multiple zones.

---

## P2: Intelligence Layer (Later, 6-9 months)

These items differentiate RetailShelfAI from basic compliance audit tools and create compounding data value.

| Feature | Business Impact | Effort | Dependency |
|---|---|---|---|
| Manager Territory Heatmap | Zone managers currently have no real-time view of compliance across their territory; heatmap replaces weekly PDF reports | M | P0 backend + compliance scoring |
| Competitor Shelf Intelligence | Detecting competitor facings alongside own-brand is a key unmet need vs. Trax and StayinFront; creates category-level share-of-shelf metric | L | Extended AI prompt + SKU database |
| Predictive OOS Alerts | Alerting after OOS occurs is reactive; predicting 48-72 hrs ahead based on sell-through velocity allows proactive replenishment | L | Historical visit data + velocity model |
| Ghost Visit Detection | Reps checking in without captures or with anomalously short visits skew compliance metrics; detection enables coaching | M | P0 GPS + visit duration data |
| Return on Visit (ROV) Score | Composite score (compliance delta + order value + copilot actions resolved) gives managers a single rep productivity metric | M | P1 compliance scoring + orders |

**P2 output:** RetailShelfAI becomes a territory intelligence platform, not just a capture tool. Manager adoption begins here.

---

## P3: Platform (Strategic, 9-12 months)

These items establish long-term competitive moats and leverage Vision Group's unique assets.

| Feature | Business Impact | Effort | Dependency |
|---|---|---|---|
| On-Device IR Model (TFLite) | Eliminates Gemini API dependency; enables offline analysis with <500ms latency; blocks competition from replicating on API cost alone | XL | Training dataset (from feedback loop) + ML team |
| ShelfGPT Equivalent | New SKU onboarding currently requires days of training data; few-shot learning cuts this to <24 hrs for new product launches | XL | P3 on-device model |
| Autonomous Cooler Loop Closure | Vision Group operates 1.5M+ connected coolers; closing the loop (OOS detected > cooler auto-order > delivery) is a unique platform capability no competitor has | XL | IoT platform + cooler firmware API |
| Distributor-to-Shelf Loop (GT) | India GT is a 3-tier distribution chain; automating the order-to-delivery tracking at this granularity is an industry-first | XL | Distributor system integration |

**P3 output:** RetailShelfAI becomes the operating system for retail execution in India, powered by proprietary on-device AI and Vision Group's connected asset network.

---

## Competitive Positioning by Priority

| Competitor Parity Gap | Addressed By |
|---|---|
| On-device offline IR (ParallelDots) | P3-001 On-Device IR Model |
| Dynamic route optimization (StayinFront) | P1 Dynamic Route |
| Manager Copilot (Yoobic) | P2 Manager Heatmap |
| Competitor shelf tracking (Trax, Wiser) | P2 Competitor Intelligence |
| GPS-verified check-in (Repsly) | P0 GPS Check-in |
| Price intelligence at scale (Wiser) | P2 Competitor Intelligence |

Full competitive analysis: [`docs/competitor-analysis.md`](competitor-analysis.md)

---

## What We Deliberately Skipped

- **Crowdsourced shoppers (Wiser model):** Vision Group's moat is field rep network + IoT, not crowd. Crowdsourcing would dilute both.
- **Enterprise CRM integration (StayinFront model):** Adds 6-12 months of integration work that delays core value delivery. Address in P3 only when pilot proves ROI.
- **Custom hardware (handheld scanners):** The phone-first approach is the right call for India where reps already carry Android devices.
