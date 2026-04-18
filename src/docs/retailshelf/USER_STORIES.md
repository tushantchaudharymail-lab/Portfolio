# RetailShelfAI — User Stories

**Convention:** `US-{MODULE}-{SEQ}`
**Modules:** AUTH, BEAT, VISIT, CAP, COMP, COP, ORD, NOTIF

---

## US-AUTH-001: Field Rep Login with Persistent Session

**As a** field rep,
**I want to** sign in once and stay logged in across app restarts,
**so that** I don't lose my session mid-visit if I switch apps or the phone screen turns off.

**Acceptance Criteria:**

1. Given I am on the login screen, When I enter a valid email and password, Then I am navigated to the Home screen and my session is persisted in localStorage.
2. Given I have a persisted session, When I reopen the app, Then I am taken directly to the Home screen without re-entering credentials.
3. Given I enter an invalid email or wrong password, When I tap Sign In, Then an inline error message is shown ("Invalid email or password") and no navigation occurs.
4. Given I am logged in, When I tap Sign Out from the Profile page, Then my session is cleared and I am redirected to the Login screen.
5. Given I toggle "Show password", When I tap the eye icon, Then the password field switches between masked and plain text.

**Edge Cases:**
- Empty email field: show "Email is required" before API call
- Empty password field: show "Password is required" before API call
- Session corrupted in localStorage: treat as logged out, redirect to login

**API Contract:**
```
POST /api/v1/auth/login
Body: { email: string, password: string }
Response 200: { repId: string, token: string, expiresAt: number (EPOCH ms) }
Response 401: { error: "INVALID_CREDENTIALS" }
```

---

## US-BEAT-001: View and Navigate Daily Beat Plan

**As a** field rep,
**I want to** see today's prioritized store list with distance and visit status,
**so that** I can plan my route efficiently and track progress through my beat.

**Acceptance Criteria:**

1. Given I open the Beat Plan page, When the page loads, Then I see a list of stores ordered by priority (closest/highest priority first) with name, address, distance in km, and status badge (Pending/In Progress/Done).
2. Given I have visited some stores, When I view the beat plan, Then the summary bar shows "X of Y stores visited" and completion percentage.
3. Given I tap a store card with Pending status, When I navigate to that store, Then a new visit is started and the store status changes to "In Progress".
4. Given a store is "Done", When I view its card, Then I cannot restart the visit and the card shows a green done badge.
5. Given I apply a filter (All/Pending/In Progress/Done), When I select a filter, Then only stores matching that status are shown.

**Edge Cases:**
- Beat plan empty for today: show "No stores assigned for today" state
- All stores done: show a celebration/completion card
- Distance unavailable (no GPS): show "--" instead of distance

**API Contract:**
```
GET /api/v1/reps/{repId}/beat-plan?date={YYYY-MM-DD}
Response 200: { date: string, outlets: BeatPlanOutlet[] }
Response 404: { error: "NO_BEAT_PLAN" }
```

---

## US-VISIT-001: Store Check-in and Visit Initiation

**As a** field rep,
**I want to** check in to a store and begin a structured visit workflow,
**so that** my time at the store is tracked and all capture data is linked to the correct outlet.

**Acceptance Criteria:**

1. Given I tap a store on the beat plan, When the StoreVisitPage loads, Then I am automatically checked in, the visit start time is recorded, and I see the store name/address in the header.
2. Given I am checked in, When I tap "Complete Visit", Then the visit is marked Done, outlet status updates to "Done" on the beat plan, and I am navigated back to the beat plan.
3. Given an active visit exists (I navigated away), When I return to the Home page, Then an "Active Visit" card is shown with "Resume" button.
4. Given I have an in-progress visit, When I tap a different store on the beat plan, Then I see a warning: "You have an active visit at [Store X]. Complete it first."
5. Given I complete a visit with 0 scenes captured, When I tap Complete Visit, Then a confirmation dialog asks "Complete without any captures?" before proceeding.

**Edge Cases:**
- GPS out of range (>200m from store): show warning but allow override for supervisor-approved exceptions
- Network unavailable at check-in: cache check-in locally, sync when connected

**API Contract:**
```
POST /api/v1/sessions
Body: { repId: string, outletCode: string, startTime: number (EPOCH ms), lat?: number, lng?: number }
Response 201: { sessionId: string, outletCode: string, startTime: number }
Response 409: { error: "ACTIVE_SESSION_EXISTS", existingSessionId: string }
```

---

## US-CAP-001: Scene Photo Capture with Camera

**As a** field rep,
**I want to** photograph a shelf using my phone camera within the app,
**so that** I can submit visual proof of shelf state without switching apps.

**Acceptance Criteria:**

1. Given I tap the camera icon on the Capture tab, When the camera opens, Then I see a live viewfinder with a shelf framing guide overlay and options to flip camera and capture.
2. Given I tap Capture, When the photo is taken, Then the scene is added to the scene list with a "Queued" status and AI analysis starts immediately in the background.
3. Given camera permission is denied, When I try to open the camera, Then I see a "Camera access denied" message with a fallback button to upload from gallery.
4. Given I select a scene type (Cooler/Ambient/POP/Price Tag), When I capture a photo, Then the scene is tagged with that scene type.
5. Given I have already captured 3 scenes, When I try to add a 4th, Then I see "Maximum 3 scenes per visit" and the camera button is disabled.

**Edge Cases:**
- Camera crashes mid-capture: show "Camera unavailable, use gallery" fallback
- Image file size >10MB: compress to JPEG quality 80 before upload
- Scene captured with no planogram selected: analysis proceeds without compliance check

**API Contract:**
```
POST /api/v1/sessions/{sessionId}/scenes
Body: { sceneType: 1|2|3|4, captureTime: number (EPOCH ms), imageBase64: string, planogramId?: string }
Response 201: { sceneUid: string, status: "Queued" }
Response 413: { error: "IMAGE_TOO_LARGE" }
```

---

## US-CAP-002: AI Analysis with Human-in-the-Loop Feedback

**As a** field rep,
**I want to** review and correct AI-detected products on the shelf,
**so that** compliance data is accurate before it is submitted.

**Acceptance Criteria:**

1. Given a scene is captured, When Gemini analysis completes (<5 seconds), Then the Analysis Result page shows detected products with name, brand, facings, confidence (High/Medium/Low), OOS flag, and price if visible.
2. Given a product is correctly detected, When I tap the checkmark, Then the detection is marked "Confirmed" and persists in the scene record.
3. Given a product detection is wrong, When I tap the X (wrong), Then it is flagged as incorrect. When I tap Remove, Then it is deleted from the scene.
4. Given AI quality issues exist (blurry, bad angle), When the scene opens, Then a yellow banner lists the issues before the product list.
5. Given the AI cascade fell back to a secondary model, When I view the result, Then a badge shows "Analyzed by: gemini-2.5-flash (attempt 3)" for transparency.
6. Given I tap Retry Analysis, When the re-analysis completes, Then the product list refreshes with the new result (preserving my previous feedback if unchanged).

**Edge Cases:**
- AI returns 0 products detected: show "No products detected. Retake photo?" with retry option
- All 5 models fail: show error state "AI unavailable, save scene manually" and allow submission with manual notes
- Confidence "low" for all detections: show a warning "Low confidence results, review carefully"

**API Contract:**
```
POST /api/v1/scenes/{sceneUid}/analysis-feedback
Body: { corrections: [{ productName: string, action: "confirmed"|"flagged"|"removed" }] }
Response 200: { sceneUid: string, correctedCount: number }
```

---

## US-COMP-001: Planogram Compliance Check

**As a** field rep,
**I want to** see how the shelf I just photographed compares to the planogram,
**so that** I know exactly which products are short, OOS, or correctly placed before I leave the store.

**Acceptance Criteria:**

1. Given I have selected a planogram before capture, When scene analysis completes and I confirm the Q&A, Then the Planogram Compliance page opens automatically.
2. Given the compliance page loads, When I view the score ring, Then it shows the overall score (0-100) color-coded: red (<60), amber (60-80), green (>80).
3. Given the SKU breakdown table loads, When I review each row, Then I see the SKU name, planned facings, detected facings, and a status badge (Compliant/Short/OOS/Extra).
4. Given a product is OOS (0 detected facings), When I view the visual planogram layout, Then that slot is highlighted red.
5. Given a product has fewer facings than planned, When I view the SKU row, Then the status is "Short" and the visual slot is amber.

**Edge Cases:**
- No planogram selected: skip compliance page entirely, proceed to next scene or idle
- Detected product has no planogram match (extra SKU): mark as "Extra" (blue badge) and include in score penalty
- Score = 0 (all SKUs OOS): show alert "Critical: No planogram products detected. Retake photo?"

**API Contract:**
```
GET /api/v1/planograms/{planogramId}
Response 200: { planogramId, name, blocks: PlanogramBlock[] }

POST /api/v1/sessions/{sessionId}/scenes/{sceneUid}/compliance
Body: { planogramId: string, detectedSkus: DetectedSKU[] }
Response 200: { overallScore: number, facingCompliance: number, oosScore: number, skuBreakdown: SKUComplianceRow[] }
```

---

## US-COP-001: Copilot Revenue-Ranked Corrective Actions

**As a** field rep,
**I want to** see a prioritized list of what to fix at this store before I leave,
**so that** I take the action with the highest revenue impact, not just the easiest one.

**Acceptance Criteria:**

1. Given I open the RetailAI tab after capturing at least 1 analyzed scene, When the tab mounts, Then action generation starts automatically (no button press required).
2. Given generation completes, When I view the action panel, Then I see 3-5 action cards ranked by estimated monthly revenue impact (highest first) in INR.
3. Given I tap "How to fix" on an action card, When it expands, Then I see step-by-step in-store instructions specific to that action.
4. Given an action has impact >3,000 INR/month, When I view its badge, Then it shows "High" urgency in red.
5. Given I tap Refresh, When generation completes, Then action cards update based on the latest scenes and orders captured.
6. Given I type a message in the chat, When I send it, Then the copilot responds in context of the current visit data (scenes, detections, orders, Q&A answers).

**Edge Cases:**
- 0 scenes captured: show "Capture at least one scene to generate actions"
- AI returns malformed JSON: show "Unable to generate actions. Try refreshing." with retry
- All actions have Low urgency: still display them, note "No high-priority issues found"

**API Contract:**
```
POST /api/v1/copilot/actions
Body: { sessionId: string, scenes: CapturedScene[], orderItems: OrderItem[] }
Response 200: { actions: CopilotAction[], summary: string, modelUsed: string }

POST /api/v1/copilot/chat
Body: { sessionId: string, history: ChatMessage[], message: string }
Response 200: { reply: string, modelUsed: string }
```

---

## US-ORD-001: Distributor Order Capture During Visit

**As a** field rep,
**I want to** capture a distributor order while I am in the store,
**so that** I can use the AI's OOS findings to drive restocking without switching tools.

**Acceptance Criteria:**

1. Given I open the Order tab, When it loads, Then I see all active SKUs grouped by category (Beverages, Snacks, Biscuits, Tobacco, Personal Care) with name, pack size, and MRP.
2. Given I tap "+" next to a SKU, When the quantity increments, Then the running total (items count and INR value) updates in the sticky header.
3. Given I tap "-" on a SKU with quantity 0, When I tap it, Then nothing happens (minimum 0, no negative quantities).
4. Given I have added at least 1 item, When I tap Place Order, Then a success card confirms "Order placed" with total value and item count, and the button is disabled to prevent duplicate submission.
5. Given the order is placed, When I view the Reports tab, Then the Orders section shows "1 order placed, X items, INR Y total."

**Edge Cases:**
- Order placed with no items: button is disabled, show tooltip "Add at least 1 item"
- Rep navigates away mid-order: order items are preserved in VisitContext until visit is completed
- Same visit, two order attempts: second attempt shows "Order already submitted" state

**API Contract:**
```
POST /api/v1/sessions/{sessionId}/orders
Body: { repId: string, outletCode: string, items: [{ skuId: string, quantity: number, unitPrice: number }], totalValue: number, createdAt: number (EPOCH ms) }
Response 201: { orderId: string, status: "Submitted", totalValue: number }
Response 409: { error: "ORDER_ALREADY_SUBMITTED" }
```
