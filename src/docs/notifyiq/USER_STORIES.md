# User Stories: NotifyIQ

**Module:** NQ (NotifyIQ)
**Author:** Tushant Chaudhary
**Date:** April 2026

---

## US-NQ-001: API Key Setup

**Title:** Configure Gemini API Key or Enter Demo Mode

As a **new user**, I want to enter my Gemini API key or launch Demo Mode, so that I can start generating recommendations without needing a backend account.

**AC:**
1. Given I open the app for the first time, When the setup screen appears, Then I see an API key input field and a "Use Demo Mode" option.
2. Given I enter a valid API key, When I click "Start", Then the app navigates to the campaign brief form.
3. Given I click "Use Demo Mode", When the mode activates, Then a banner confirms demo mode is active and the brief form pre-populates with a sample campaign.
4. Given I enter a blank API key and click Start, When validation runs, Then an inline error "API key is required" appears and the form does not proceed.

**Edge Cases:**
- Malformed API key (wrong prefix): show error only after first AI call fails, not at input time (cannot validate format client-side reliably)
- API key with trailing whitespace: trim before use

**API Contract:** N/A (client-side only)

---

## US-NQ-002: Campaign Brief Submission

**Title:** Submit Campaign Brief for AI Processing

As a **campaign manager**, I want to fill in a brief campaign form, so that the AI has enough context to generate relevant recommendations.

**AC:**
1. Given I am on the brief form, When I fill all required fields and click "Generate Recommendations", Then a loading state activates and three parallel AI calls begin.
2. Given I leave Campaign Name empty, When I click Generate, Then an inline error "Campaign name is required" prevents submission.
3. Given I leave Product/Offer empty, When I click Generate, Then an inline error prevents submission.
4. Given the form is in loading state, When the first AI response returns, Then that tab's content is immediately rendered (progressive disclosure).
5. Given a successful submission, When all three responses return, Then the Results Dashboard renders with the Copy tab active by default.

**Edge Cases:**
- Product description over 300 chars: disable submit, show character count in red
- Very short description (under 20 chars): allow submit but append a UI hint "More detail improves recommendations"

**API Contract:** (internal state transition, no HTTP call)

---

## US-NQ-003: Copy Variant Generation

**Title:** View AI-Generated Notification Copy Variants

As a **campaign manager**, I want to see 4 copy variants for my notification, so that I can pick the best one or blend them.

**AC:**
1. Given the AI call completes, When the Copy tab renders, Then exactly 4 variants are shown (Urgency, FOMO, Benefit-led, Curiosity).
2. Given a variant is rendered, When I view it, Then I see: style badge, emoji, title, body, confidence bar with percentage, one-sentence reasoning.
3. Given a variant's title exceeds 65 characters, When rendered, Then a yellow "Over limit" label appears on that variant's title.
4. Given I click "Copy" on a variant, When the action completes, Then the button label changes to "Copied!" for 2 seconds, and the clipboard contains "{emoji} {title}: {body}".
5. Given the AI returns fewer than 4 variants, When rendering, Then placeholder cards with "Not generated" fill the remaining slots.

**Edge Cases:**
- Null body from AI: show "No body generated" placeholder
- Confidence score outside 0-100: clamp to range before display

**API Contract:**
```
Gemini Prompt Output (JSON array):
[
  {
    "style": "Urgency | FOMO | Benefit-led | Curiosity",
    "emoji": "string (single char)",
    "title": "string (max 65 chars)",
    "body": "string (max 150 chars)",
    "confidence": number (0-100),
    "reasoning": "string"
  }
]
```

---

## US-NQ-004: Send Time Optimization

**Title:** View AI-Recommended Send Times

As a **growth PM**, I want the AI to recommend optimal send time windows, so that I can justify send-time decisions with data rather than gut feel.

**AC:**
1. Given the send time AI call completes, When the Time tab renders, Then exactly 3 time-window cards are shown, ordered by confidence descending.
2. Given a card is rendered, When I view it, Then I see: time window label, confidence score, expected open-rate range, and a 2-3 sentence reasoning block.
3. Given the top recommendation has confidence below 60, When rendered, Then a yellow "Low confidence" badge appears on that card.
4. Given I click "Copy" on a time card, When the action completes, Then the clipboard contains the time window text.

**Edge Cases:**
- AI returns duplicate time windows: deduplicate before render
- Channel = SMS: reasoning should reference SMS-specific open patterns (driven by prompt context)

**API Contract:**
```
Gemini Prompt Output (JSON array):
[
  {
    "timeWindow": "string (e.g. Tuesday-Thursday, 7:30-9:00 AM IST)",
    "confidence": number (0-100),
    "expectedOpenRate": "string (e.g. 8-12%)",
    "reasoning": "string"
  }
]
```

---

## US-NQ-005: Segment Recommendation

**Title:** View AI-Recommended Audience Segments

As a **growth PM**, I want to see which user segments the AI recommends for this campaign, so that I can target precisely rather than blast the entire list.

**AC:**
1. Given the segment AI call completes, When the Segments tab renders, Then 4-5 segment cards are shown ordered by match score descending.
2. Given a segment card renders, When I view it, Then I see: segment name, match score bar, estimated size, 3 characteristic tags, and AI reasoning.
3. Given a segment's match score is 80 or above, When rendered, Then the score bar and badge are green.
4. Given a segment's match score is 60-79, When rendered, Then the score bar is amber.
5. Given a segment's match score is below 60, When rendered, Then the score bar is red and a "Low fit" label appears.

**Edge Cases:**
- Estimated size as percentage range: parse and display as-is (do not convert to absolute numbers since we have no user base data)
- AI returns segment with no characteristics: show empty tags section, no crash

**API Contract:**
```
Gemini Prompt Output (JSON array):
[
  {
    "name": "string",
    "matchScore": number (0-100),
    "estimatedSize": "string (e.g. 12-18% of user base)",
    "characteristics": ["string", "string", "string"],
    "reasoning": "string"
  }
]
```

---

## US-NQ-006: Model Cascade Failover

**Title:** Seamless AI Model Fallback on Failure

As a **user**, I want the app to automatically switch to a backup AI model when the primary fails, so that I never see an error due to a model being unavailable.

**AC:**
1. Given `gemini-2.5-flash` returns a 429 or 503, When the service catches the error, Then it retries immediately with `gemini-2.0-flash` without user notification.
2. Given `gemini-2.0-flash` also fails, When the service catches the error, Then it retries with `gemini-1.5-flash`.
3. Given all three models fail, When the final error is caught, Then a user-visible error card appears with a "Retry" button.
4. Given any model succeeds, When the response returns, Then the footer shows "Powered by {model name}".

**Edge Cases:**
- Partial failure: Copy call uses 2.5-flash, Time call falls to 2.0-flash - each call tracks its own model independently
- Network offline: all models fail instantly; error message says "Check your internet connection"

---

## US-NQ-007: Regenerate Recommendations

**Title:** Regenerate All Recommendations for Same Brief

As a **campaign manager**, I want to regenerate recommendations without re-entering my brief, so that I can explore alternative AI suggestions.

**AC:**
1. Given I am viewing results, When I click "Regenerate", Then all three AI calls run again with the same brief.
2. Given regeneration is in progress, When loading, Then all three tabs show skeleton loaders.
3. Given regeneration completes, When results update, Then previous results are replaced and the active tab stays selected.

**Edge Cases:**
- Regeneration started while previous call still in flight: cancel previous calls (or ignore stale responses via request ID check)

---

## US-NQ-008: Demo Mode Full Flow

**Title:** Explore NotifyIQ Without an API Key

As a **portfolio evaluator** or **new user**, I want to see fully populated recommendations without an API key, so that I can evaluate the tool before committing to an account.

**AC:**
1. Given I activate Demo Mode, When the brief form loads, Then it is pre-filled with: Campaign Name "Summer Clearance Sale", Description "End-of-season sale on ethnic wear and footwear, up to 60% off, for Vision Group loyalty members", Goal "Promote", Channel "Push".
2. Given I click Generate in Demo Mode, When processing completes, Then mock recommendations are shown within 1 second (no AI call made).
3. Given Demo Mode is active, When I view any tab, Then a purple "Demo Mode" banner is visible at the top.
4. Given I want to switch to live mode, When I click "Switch to Live Mode", Then the API key setup screen reappears.
