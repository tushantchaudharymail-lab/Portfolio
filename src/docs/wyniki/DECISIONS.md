# Wyniki — Decision Log

Each entry is a decision that could reasonably have gone the other way, with the reason it
did not. Ordered by how much they shaped the product.

---

## D-01 · The order confirmation is a page, not a step in the modal

**Decision:** After payment, hard-navigate to a single static URL (`/order-confirmed`)
rather than swapping the checkout modal to a success state.

**Why:** Meta's pixel fires its page view on document load and has no hook into an App
Router client-side transition. A conversion that never changes the URL is therefore
*invisible to Meta Ads* — and a purchase Meta cannot see is a purchase that cannot train
the bidder or be attributed to spend. A real URL is what makes a Meta custom conversion and
a destination-style GA4 funnel possible at all.

**Consequences accepted:**
- The navigation must be a full document load, not a soft push. A soft transition would land
  on the URL without the pixel ever seeing it, defeating the entire point. This is
  load-bearing and marked as such in the code so nobody "optimises" it later.
- The URL carries **no order id**. It must be byte-identical on every sale for Meta to match
  it, and the pixel transmits the full page URL — an order id in the path is an order id
  Meta holds, and one that leaks again via the `Referer` header on any outbound click.

**Follow-on problem this created:** the page shows the buyer's name, email, address and
amount, and now has no order id to authorise against. Solved by D-02.

---

## D-02 · Receipt access is a signed cookie, not a URL parameter

**Decision:** Payment verification issues a short-lived, httpOnly, HMAC-signed cookie. The
confirmation page reads only that. Anything else — no cookie, expired, forged — falls through
to a generic panel with no order data and no conversion event.

**Why:** An order id alone must never unlock personal data. Since D-01 removed the id from the
URL entirely, the cookie is the only input the page has, which is the desired property: the
page cannot be made to render someone else's receipt by guessing.

The signing key is domain-separated with a prefix so a receipt token can never be confused
with a payment signature, despite sharing the underlying secret.

---

## D-03 · One email chokepoint, after a silent production failure

**Decision:** All mail goes through a single internal `sendEmail()` function. Calling the
provider SDK directly from a route is prohibited.

**Why:** The provider's send call does **not throw** on an API error — it resolves with an
error object. A bare `await` inside a `try/catch` therefore looks like success for every
server-side rejection: unverified domain, invalid sender, revoked key, rate limit.

**That is how three paid orders in July 2026 sent no confirmation email while the logs stayed
completely clean.** Money was taken, nothing was sent, and nothing looked wrong.

**The fix is structural, not a patch:**
1. One function collapses all three failure shapes (no transport, returned error, thrown
   exception) into a single explicit result.
2. Failures are written to database **columns**, not just logs — "paid but not fulfilled"
   becomes a standing SQL query instead of an archaeology exercise.
3. Any write that marks "customer has been told" is gated on the send having actually
   succeeded. Stamping an idempotency marker after a failed send permanently suppresses the
   retry — the customer never learns their order shipped, and the row lies about it.
4. The ops alert is sent **even when the buyer's copy failed**, with the failure flagged in
   its subject line. That failure is precisely the thing ops needs to know.

---

## D-04 · Traffic attribution is first-touch, captured once

**Decision:** Read campaign parameters and referrer from the **landing** URL once, persist
them, and replay them on every subsequent event. Never re-read the query string at event time.

**Why:** Later events fire on clean URLs. Reading attribution at event time would credit the
landing page view to the ad and credit the purchase to nothing — precisely inverting the
attribution that matters. Stored attribution is never clobbered by a later visit and never
written empty.

A click id with no campaign tag resolves to an explicit "untagged" source rather than being
silently dropped, so untagged ad traffic is visible as a known category instead of vanishing
into direct.

---

## D-05 · Double-firing a purchase is a defect, not a cosmetic bug

**Decision:** Two independent guards against a repeated conversion — an in-memory ref (covers
React re-renders and Strict Mode double-invocation) and a persisted per-order key (covers
reload, back-navigation, tab restore).

**Why:** A double-fired purchase inflates reported ad revenue *and* teaches the ad platform's
bidder a conversion rate that is wrong. It corrupts spend decisions, not just a dashboard.

The conversion also carries the payment id as its event id, so a future server-side
conversion event for the same sale deduplicates rather than double-counting.

---

## D-06 · Mid-funnel events exist to escape the learning phase

**Decision:** Fire a checkout-initiation conversion alongside the analytics event, even
though only purchases matter commercially.

**Why:** A purchase-optimised campaign needs enough conversion volume to exit the ad
platform's learning phase. At current order rates, purchases alone are too sparse. This is an
acquisition-mechanics decision, not an analytics one.

---

## D-07 · Guest order ownership matches only on verified identity

**Decision:** Guest orders are linked to an account only from authenticated identity —
never from a self-asserted phone number typed into a checkout form or a profile.

**Why:** Matching on self-asserted data is an IDOR: anyone could claim another person's order
history by typing their phone number. The same rule is applied to the analytics event log,
where the user id is resolved server-side from the session and never trusted from the client.

---

## D-08 · Row-level security on, with no user-facing policies

**Decision:** Order and event tables have RLS enabled and **zero** permissive policies —
service-role access only. The account page reads orders through the privileged server client,
not the user's own client.

**Why:** A permissive read policy is one mistake away from exposing every order. Keeping the
data plane closed and routing reads through reviewed server code means the blast radius of a
policy error is zero, because there are no policies.

---

## D-09 · First-party event log complements the analytics vendor

**Decision:** Business and funnel events are additionally written to our own database table,
alongside (not instead of) the third-party analytics.

**Why:** Vendor analytics answers aggregate questions well and specific ones badly. Owning the
event rows means funnel questions become SQL, and the CTA location gets its own column
specifically so it can be grouped on directly.

High-frequency performance metrics are deliberately excluded — they are already covered by the
vendor and add no analytical value at the row level.

---

## D-10 · Deferred to keep the launch surface small

| Deferred | Reason |
|---|---|
| Phone-OTP login | Adds an SMS provider dependency and per-attempt cost before any proven volume |
| Multi-SKU catalogue | One product; a catalogue is scope with no buyer today |
| Real customer reviews | Cannot be authentic before real sales exist; seeded examples are labelled |
