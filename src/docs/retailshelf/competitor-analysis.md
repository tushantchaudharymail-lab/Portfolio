# Vision Group Retail -- Competitor Analysis (April 2026)

## 1. Competitive Landscape Map

| Capability | Vision Group | Trax + FORM (Merged) | ParallelDots ShelfWatch | Yoobic | StayinFront | Repsly | Wiser Solutions |
|---|---|---|---|---|---|---|---|
| **Image Recognition** | Store360, 95%+ accuracy | 96% accuracy, 55 patents, 10+ yrs training data | 98% accuracy, ShelfGPT for rapid AI training | Photo-based task verification | IR at SKU/brand/category level | AI photo recognition | Crowdsourced shoppers + AI |
| **On-Device/Offline IR** | Not confirmed | Not confirmed | Yes -- on-device SKU recognition offline | No | No | No | No (crowdsourced) |
| **Planogram Compliance** | Yes (Store360) | Yes | Yes, real-time KPIs | No (task-level only) | Yes (Interactive Shelf) | Basic photo capture | Yes |
| **OOS Detection** | Yes, 22% reduction claimed | Yes, auto void detection | Yes, real-time alerts | No | Yes | Yes | Yes via shoppers |
| **Share of Shelf** | Yes | Yes | Yes | No | Yes | Yes | Yes |
| **Price Tag Detection** | Yes | Yes | Yes | No | Yes | No | Yes (14B+ prices tracked) |
| **Beat Plan / Route** | Yes (prototype built) | FORM has task routing | No | Route planning | Dynamic Routing | Visit scheduling + GPS | Shopper deployment |
| **Field Force Mobile App** | Yes (prototype) | Yes | Yes | Yes (mobile-first) | TouchCG mobile CRM | Yes | Shopper app |
| **Order Capture** | Yes (prototype) | Not primary | No | Data collection forms | Yes, sophisticated pricing | Yes | No |
| **Push Notifications** | Spec done, eng pending | FORM has comms layer | Not confirmed | Yes, built-in comms | Not confirmed | In-app messaging | No |
| **IoT / Smart Sensors** | Yes -- cooler health, stock, location (1.5M+ assets) | No | No | No | No | No | No |
| **Autonomous Retail** | Yes -- AI-powered coolers | No | No | No | No | No | No |
| **Product Data Platform** | Product.AI -- 1M+ GS1 SKUs, digital twins | No | No | No | No | No | No |
| **Store Manager Copilot/AI Agent** | No | No | No | Yes -- AI Copilot with prioritized recommendations | No | No | No |
| **Training/Learning** | No | No | No | Yes -- integrated learning | No | No | No |
| **CRM/ERP Integration** | Salesforce, HubSpot | Salesforce connector | ERP, CRM, SFA integrations | Enterprise integrations | Salesforce, SAP | Various integrations | Retailer data feeds |
| **Competitive Shelf Analysis** | Not confirmed | Yes (competitor SKU tracking) | Not confirmed | No | Yes (competitor IR) | No | Yes (category-wide) |
| **Scale** | 55+ countries, Coca-Cola/L'Oreal/Nestle | 750+ customers globally | CPG-focused, India strong | 350+ retail brands | Global CPG | Mid-market | 600K+ stores, 14B+ products |

---

## 2. Vision Group's Strengths (Moats)

| Strength | Detail |
|---|---|
| **Full-stack retail platform** | Only player combining IR + IoT + Autonomous Retail + Product Data Platform in one ecosystem |
| **IoT differentiation** | 1.5M+ connected assets (coolers, fridges) -- Trax, ParallelDots, Repsly have zero IoT play |
| **Product.AI** | 1M+ GS1-compliant SKU database with digital twins -- nobody else has a standalone product data layer |
| **Autonomous coolers** | Unique category -- no direct competitor in AI-managed autonomous retail |
| **Enterprise clients** | Coca-Cola, L'Oreal, Nestle validates enterprise-grade trust |
| **Proven outcomes** | 22% OOS reduction, 600K+ field hours saved -- quantified ROI |

---

## 3. Gaps vs. Competitors -- What Vision Group Should Improve

### Critical Gaps

| Gap | Who Does It Better | Impact | Recommendation |
|---|---|---|---|
| **On-Device Offline IR** | ParallelDots (offline SKU recognition) | Field reps in GT/rural India often have poor connectivity. Images queue but don't analyze until sync. | Build on-device inference (TFLite/ONNX) for basic SKU detection. Cloud IR for full analysis. |
| **AI Copilot / Recommendations** | Yoobic (Store Manager Copilot) | Managers get no prioritized "do this next" insights from Vision Group. Data without prescription. | Build a "Field Rep Copilot" -- after IR analysis, auto-prioritize corrective actions ranked by revenue impact. |
| **Rapid AI Training (ShelfGPT equivalent)** | ParallelDots (80-85% accuracy in minutes, 97% in 1-3 hours) | New SKU onboarding is slow if it requires backend retraining. Client onboarding friction. | Invest in few-shot / zero-shot SKU recognition. Let clients upload reference images and get working IR in hours, not weeks. |
| **Competitor Shelf Tracking** | Trax, StayinFront, Wiser | Vision Group tracks own-brand compliance but competitor share-of-shelf intelligence is unclear. | Add competitor SKU detection -- facings, share-of-shelf vs. category -- critical for CPG sales teams. |

### Moderate Gaps

| Gap | Who Does It Better | Recommendation |
|---|---|---|
| **Frontline Comms & Learning** | Yoobic (task + comms + training unified) | The notification system (spec done) partially addresses this. Consider adding a knowledge base / micro-training module for reps. |
| **Crowdsourced Audits** | Wiser (nationwide shopper network) | Not Vision Group's model, but consider partnerships with audit agencies for coverage where field reps don't visit. |
| **Dynamic Routing / Optimization** | StayinFront (AI-optimized routing) | Beat plan exists in prototype, but it's static priority-based. Add travel-time optimization and AI-suggested visit reordering. |
| **Price Intelligence at Scale** | Wiser (14B+ products daily) | Vision Group detects price tags in-store but doesn't aggregate competitive pricing intelligence. Consider a pricing analytics layer. |

### Nice-to-Have

| Gap | Who Does It Better | Recommendation |
|---|---|---|
| **Photo Quality Enforcement** | ParallelDots (blur detection, angle/eye-level alignment) | CaptureTab has quality flags in types but no real-time enforcement during capture. Add pre-capture quality checks. |
| **Custom Forms / Surveys** | Repsly (custom form builder) | Currently no structured data collection beyond IR + orders. Add configurable survey forms per visit type. |

---

## 4. What RetailShelfAI Prototype Covers vs. Gaps

| Prototype Feature | Production-Ready? | Gap to Close |
|---|---|---|
| Beat Plan + Route | Mock data only | Needs real routing API, GPS-based optimization |
| Check-in / Visit flow | Functional | Needs GPS verification, geofencing |
| Camera Capture + Scene Types | Functional (4 types) | No real-time quality enforcement (blur/angle detection) |
| Gemini AI Analysis | Working (9-model cascade) | Should use Vision Group's own IR engine (Store360), not Gemini |
| OOS Detection | Via Gemini prompt | Needs planogram-aware comparison, not just visual detection |
| Order Capture | Functional | No pricing engine, no distributor integration |
| Notifications | Mock list only | Backend spec exists (14 decisions, 20 rules) -- needs implementation |
| Planogram Compliance | Types defined, no UI | Major gap -- need side-by-side planogram vs. actual view |
| Compliance Scoring | Types defined (`ComplianceRecord`) | No scoring logic or results UI built yet |
| Upload to RE (backend) | Not connected | API spec documented (UploadSessionSceneimage-RE) but not wired |

---

## 5. Strategic Recommendations (Prioritized)

**P0 -- Ship Now (differentiators under threat)**
1. **Planogram compliance UI** -- Types are defined. Competitors all have this. Build the side-by-side actual-vs-planned view with SKU-level breakdown.
2. **Wire RE upload** -- The UploadSessionSceneimage-RE API spec is documented. Connect the prototype capture flow to Store360 backend.
3. **Notification system** -- Spec is locked (14 decisions, 20 rules). Engineering should start. Competitors (Yoobic, FORM) already have this.

**P1 -- Build Next (competitive parity)**
4. **On-device offline IR** -- ParallelDots has this. GT/rural India coverage depends on it.
5. **Real-time capture quality** -- Blur detection, angle check before allowing submit. ParallelDots does this at capture time.
6. **Dynamic route optimization** -- StayinFront's AI routing is a sales differentiator.

**P2 -- Strategic Bets (market differentiation)**
7. **Field Rep Copilot** -- "Fix these 3 things at this store, ranked by revenue impact." Nobody except Yoobic has AI-driven action prioritization, and theirs is manager-facing, not rep-facing.
8. **Competitive shelf intelligence** -- Track competitor facings/share-of-shelf alongside own-brand. Trax and Wiser do this; Vision Group should too.

---

## 6. Key Market Signal

The **Trax + FORM merger (Feb 2026)** is the biggest competitive shift. It creates a single platform combining FORM's task execution with Trax's 10+ years of IR training data and 55 patents. This is the primary threat to Vision Group's position.

Vision Group's IoT + Autonomous Retail stack has zero direct competition from any of these players. That's a genuine moat. The risk is treating it as separate from the core retail execution play instead of integrating cooler-level data into the same field rep workflow.

ParallelDots' ShelfGPT (rapid AI training from raw images) is a game-changer for client onboarding speed. Vision Group should watch this closely or build an equivalent.

---

## Sources

- [Trax + FORM Merger Announcement](https://www.prnewswire.com/news-releases/form-and-trax-retails-image-recognition-merge-to-create-an-industry-leader-in-retail-execution-insight-and-performance-across-consumer-goods-and-retail-brands-302678952.html)
- [Trax Image Recognition](https://traxretail.com/solutions/trax-image-recognition/)
- [ParallelDots ShelfWatch](https://www.paralleldots.com/shelfwatch)
- [ParallelDots Features & Pricing 2026](https://www.softwaresuggest.com/paralleldots-shelfwatch)
- [Yoobic Platform](https://yoobic.com/)
- [Yoobic Task Management](https://yoobic.com/task-management/)
- [StayinFront Retail Execution](https://www.stayinfront.com/consumer-goods-crm/sales-force-automation-solutions/mobile-retail-execution/)
- [StayinFront ROP Platform](https://www.stayinfront.com/cg-solutions-rop/)
- [Repsly Product Features](https://www.repsly.com/lp-features)
- [Wiser Shelf Intelligence](https://www.wiser.com/shelf-intelligence-wiser-solutions/)
- [Wiser In-Store Execution](https://www.wiser.com/products/in-store-execution/)
- [Vision Group Retail](https://visiongroupretail.com/)
- [Vision Group Store360](https://visiongroupretail.com/products/store360)
- [Vision Group IoT](https://visiongroupretail.com/products/iot)
- [Vision Group Product.AI](https://visiongroupretail.com/solutions/product-ai)
- [Retail Shelf Monitoring Edge AI Guide 2026](https://www.camthink.ai/blog/retail-shelf-monitoring-edge-ai-guide/)
- [FORM AI for Off-Premise](https://www.form.com/ir-off-premise/)
