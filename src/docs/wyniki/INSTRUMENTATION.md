# Wyniki — Instrumentation Spec

How the store is measured, and why each piece exists. Written as a spec because the
measurement design drives real code constraints — several product decisions in `DECISIONS`
exist purely to make a number trustworthy.

---

## 1. The four questions the instrumentation must answer

1. How many people landed, began checkout, and paid — and from which source?
2. Which CTA position produced the sale?
3. Did every paid order get its confirmation email and its invoice?
4. Is there any order that was paid but never fulfilled?

Anything that does not serve one of these is not instrumented.

## 2. Dispatch rules

There is exactly **one** module that touches any analytics global. Components import typed
helpers; no component calls a vendor global directly. This is enforced by convention and
stated in the repo guidance.

Three dispatch targets, deliberately not unified:

| Target | Role | Why separate |
|---|---|---|
| Product analytics (GA4) | Funnel + ecommerce reporting | Standard event shapes |
| Session replay (Clarity) | Qualitative "what went wrong" | Different data model entirely |
| Ad platform (Meta) | Conversion signal for bidding | Only accepts its own fixed event vocabulary, so it cannot be routed through the shared event helper |

A tag manager container also loads, independently. Adding its ID loads the container and
nothing more — every tag inside it must be configured in that dashboard. This is written down
because it is a common and expensive misunderstanding: the env var alone sends nothing.

## 3. Event taxonomy

Business and funnel events (13) plus page view are logged. The five Web Vitals metrics go to
the analytics vendor only — high frequency, low value as individual rows.

Ecommerce events follow the vendor's standard item-array shape rather than a bespoke one, so
built-in funnel and revenue reports work without custom configuration.

### Page views
The analytics vendor is initialised with automatic page views **off**. The framework does
client-side route transitions, so page views are fired manually on navigation instead. Left
on, the automatic behaviour would count the first load and nothing after it.

### CTA tracking
Each buy button reports its own location — hero, product, sticky bar, final call to action,
desktop nav, mobile nav — inline before invoking its handler. One global click counter would
make "which CTA converts best" unanswerable, which is the entire reason the events exist.

### Purchase
- Fires from the confirmation URL only.
- Value comes from the amount **captured in the database**, in rupees — never recomputed on
  the client from a price constant, which would silently misreport if pricing ever changed
  mid-session or a discount applied.
- Guarded twice against double-firing (see `DECISIONS` D-05).
- Carries the payment id as event id so a later server-side conversion for the same sale
  deduplicates.

## 4. Attribution model

**First-touch**, captured on the landing URL, persisted client-side, replayed on every
subsequent event. Never re-read from the query string at event time — later events fire on
clean URLs, so doing so would credit the purchase to nothing (see `DECISIONS` D-04).

Source resolution is a fallback chain: explicit campaign source → an explicit "untagged ad"
bucket when only a click id is present → referrer host. The remaining parameters are kept as
structured data alongside.

**Privacy constraint:** only the path is persisted, never the raw query string. Attribution is
extracted into its own columns; the query string itself is discarded.

## 5. First-party event log

Events are additionally written to our own table via a server route.

- The user id is resolved **server-side from the session**, never accepted from the client
  body — the same rule that governs order ownership.
- Guests are correlated within a session by an anonymous identifier generated once and stored
  locally.
- A friendly page name is derived server-side from the path. A client-supplied page label is
  not trusted, and the mapping lives in exactly one place.
- CTA location is promoted out of the generic parameter blob into its own column purely so
  analysis can group on it directly.

## 6. Deployment hazard (documented because it already bit)

The event insert names every column explicitly. If the migration adding the attribution
columns has not been applied, the database rejects the entire row — and the route still
returns success. **First-party logging dies silently while everything appears healthy.**

The migration must therefore be applied *before* the code that depends on it is deployed.
This ordering is recorded in the migration itself, not left to memory.

## 7. Asset discipline

The wordmark renders through the framework's image component with an explicit size hint. A
plain image tag would ship the full 1133×419 source to display a 32–48px header mark on every
page; without the size hint, the browser picks a candidate far larger than the mark is ever
displayed at. Small, and exactly the kind of thing that quietly costs every visitor.
