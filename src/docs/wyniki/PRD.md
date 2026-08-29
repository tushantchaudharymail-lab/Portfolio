# Wyniki — Product Requirements

**Status:** Live at wyniki.in · Single-SKU D2C storefront taking real payments
**Owner:** Tushant Chaudhary — product, spec, instrumentation, launch

---

## 1. Problem

A physical product (Wyniki Elemento Dark, a graphene + carnauba spray polish) needed a
direct sales channel in India. Marketplaces take margin, own the customer relationship, and
give the seller no first-party behavioural data — which makes paid acquisition unmeasurable.

The requirement was not "a website". It was a channel that could:

1. Take money compliantly in India (UPI, cards, netbanking, COD)
2. Issue a legally valid GST tax invoice per order
3. Attribute a sale back to the ad that produced it
4. Fulfil and notify without a human watching a dashboard

Everything below follows from those four, in that order of difficulty.

## 2. Scope

**In scope (MVP):** single SKU, guest checkout, account creation, Razorpay checkout,
GST invoice generation, transactional email, courier handoff, first-party analytics,
legal pages (privacy, returns, shipping, terms).

**Explicitly out of scope:** catalogue/multi-SKU, phone-OTP login, subscriptions,
reviews sourced from real buyers (seeded examples are labelled as such until 30 days of
real sales exist).

## 3. Users

| Who | Needs | Design consequence |
|---|---|---|
| First-time buyer from an ad | Buy in under a minute, no account | Guest checkout stays open; account is optional and offered *after* payment |
| Returning buyer | Find past orders, track shipment | Guest orders auto-link to an account on later sign-in |
| Seller (ops) | Know instantly that an order came in, and if anything failed | Ops alert email fires even when the buyer's own email fails |
| Seller (growth) | Know which ad and which button produced the sale | First-touch attribution + per-CTA event tracking |

## 4. Key requirements

### 4.1 Checkout
- Guest checkout must never be gated behind account creation. Login is email/password +
  Google only; **no phone OTP in the MVP** (it adds an SMS provider dependency and a cost
  per attempt for a store with no proven volume).
- Phone is captured as an identifier — optional at signup, required at checkout, stored
  10-digit. Supabase Auth stores E.164, so all cross-comparison goes through one
  normalisation helper rather than ad-hoc string handling.

### 4.2 Payment integrity
- Payment confirmation is verified server-side by HMAC-SHA256 signature with a constant-time
  compare. An order only reaches `paid` after that check.
- Orders left at `created` must never render as confirmed and must never fire a conversion
  event. **Only a captured payment counts** — anywhere in the system.

### 4.3 Tax compliance (India)
- MRP ₹599 is GST-inclusive; taxable value is derived, not added on top.
- HSN 3405, GST 18%. Buyer in the seller's state (Uttar Pradesh) → CGST 9% + SGST 9%.
  Any other state → IGST 18%.
- Invoice numbers follow the Indian financial-year format `WYN/YYYY-YY/XXXXX`, allocated by
  a database sequence so numbering can never collide or repeat under concurrency.
- The invoice PDF is generated server-side at payment verification and attached to the
  buyer's confirmation email.

### 4.4 Notification
- Every customer-facing send goes through **one** email function. Direct calls to the mail
  provider's SDK are prohibited. See `DECISIONS` — this rule exists because of a live
  incident, not as a style preference.
- Any database write that records "we told the customer" must be gated on the send actually
  having succeeded.

### 4.5 Measurement
- A `purchase` conversion fires exactly once per order, from a real URL, with the value taken
  from the amount actually captured in the database — never recomputed on the client.
- Every buy button reports its own location, so "which CTA converts" is answerable rather
  than being one undifferentiated click count.
- Traffic attribution is **first-touch**, captured on the landing URL and replayed on every
  later event.

## 5. Success criteria

The store is judged on whether the seller can answer these without opening code:

1. How many people landed, began checkout, and paid — and from which source?
2. Which CTA position produced the sale?
3. Did every paid order get its confirmation email and its invoice?
4. Is there any order that was paid but never fulfilled?

Question 3 and 4 are deliberately phrased as standing SQL queries, not as dashboards —
failures are persisted to columns so they can be queried, because a log line is invisible
until someone thinks to go looking for it.

## 6. Known gaps

- Meta's base pixel fires a page view only on full document load and has no App Router hook,
  so page views of soft-navigated routes are still missing from Meta. Conversion events are
  unaffected (they fire from a real URL load).
- A GA4 custom dimension for CTA location must be registered manually in the GA4 admin;
  code cannot do it.
- Seeded review copy must be replaced with verified reviews after the first 30 days of sales.
