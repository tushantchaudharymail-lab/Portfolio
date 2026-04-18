# We Built a Feature That Did Exactly What We Designed. We Still Killed It.

**A null A/B test on Snapdeal's review UX taught me the difference between speed of decision and quality of decision.**

---

There is a particular kind of A/B test result that feels like failure but is actually a gift.

Primary metric: flat. Secondary metrics: moved exactly as predicted. One guardrail: broken.

We spent five weeks on this test. Two weeks building, three weeks in-market. The feature did everything we said it would do. Users spent less time in reviews, reached Add-to-Cart faster, and clicked fewer individual reviews. The mechanism worked. The outcome did not. And if it had moved just 1.5% in our direction, we would have shipped it, the damage would have shown up a quarter later, and we would never have traced it back.

This is the story of that test.

---

## The Problem We Thought We Were Solving

The brief from category managers was "better review UX." That is a vague enough ask to justify almost anything, which is usually a warning sign.

The more specific observation underneath it: SKUs with 500+ reviews were not converting proportionally better than low-review SKUs in the same category. On paper, more social proof should mean more conversions. The data said otherwise.

We had three supporting signals:

- Median time spent in the reviews section on mobile: 8.4 seconds
- Only 11% of users who scrolled to reviews read past the first 3
- Post-purchase survey: 34% of buyers said reviews "influenced" their decision, but qualitative follow-ups showed most could not recall specifics

The interpretation that formed, quickly and without much resistance, was: users can't digest the volume. Reviews are failing because of cognitive overload. Give users a summary and they'll absorb the signal, make faster decisions, and convert.

That interpretation was half right.

---

## The Hypothesis

Auto-generating a pros/cons summary above the review list will reduce cognitive load, accelerate decision-making, and lift Add-to-Cart rate by 2.5% or more.

Secondary belief: Time-to-ATC would drop because users would not need to scroll-read individual reviews to form a judgment.

We built it. An NLP pipeline extracted frequent noun-phrases and sentiment from reviews, clustered them, and ranked by frequency. Minimum threshold of 50 reviews to trigger the module.

```
┌─────────────────────────────────────┐
│ What buyers are saying (482 reviews)│
├─────────────────────────────────────┤
│ Pros                                │
│ · Comfortable fit (mentioned 127x)  │
│ · Good fabric quality (89x)         │
│ · True to size (64x)                │
│                                     │
│ Cons                                │
│ · Color slightly different (41x)    │
│ · Stitching issues (23x)            │
└─────────────────────────────────────┘
```

The test ran across mobile web and Android app, on Fashion, Home, and Electronics accessories SKUs with 50 or more reviews. 2.1 million sessions per arm, powered for a 1.2% relative lift detection.

---

## The Results

| Metric | Control | Variant | Delta | Significant |
|---|---|---|---|---|
| ATC Rate | 7.14% | 7.11% | -0.4% | No |
| Time to ATC (median) | 47 sec | 44 sec | -6.4% | Yes |
| Reviews Scroll Depth | 62% | 38% | -38.7% | Yes |
| Individual Review Clicks | 23% | 9% | -60.8% | Yes |
| Checkout Completion | 4.42% | 4.38% | -0.9% | No |
| Return Rate (30-day) | 7.1% | 7.9% | +11.3% | Yes |

Null on the primary. The feature worked exactly as designed. And one guardrail broke.

---

## What the Null Actually Said

The standard move here is to call it a loss, document the learnings, move on.

We did not do that, because the results were too internally consistent to ignore. Every mechanism we predicted worked. If the hypothesis was correct and the mechanism functioned, why was the conversion outcome flat?

We dug into three segments.

**High-consideration categories: Electronics accessories, Home decor.**
ATC was down 1.8% here, not significant in isolation, but directional. We ran qualitative interviews with 24 users and the reason surfaced quickly. The summary felt "too neat" for decisions where they wanted to verify specific scenarios. A user evaluating a power bank wanted to know if it survived being dropped. The summary said "durable (67x)." That did not answer the question. They read the summary, did not trust it, scrolled anyway, and left with less conviction than if they had just started with the review list.

**Low-consideration categories: Fashion basics, kitchenware.**
ATC was up 0.9%, also not significant. Users here accepted the summary and moved on faster. But this is where the return rate finding landed. The 30-day return rate jump came almost entirely from this segment: +18% relative increase in Fashion returns. Users were making faster decisions with thinner conviction, and the outcomes of those decisions were worse.

**The cons section was amplifying the wrong signal.**
Heatmaps showed disproportionate attention on the Cons block. Users who might have skimmed three positive reviews and converted were now anchoring on "Color slightly different (41x)" even when 441 reviews did not mention color at all. The summary gave structural equality to a minority signal. We had accidentally built a doubt machine.

---

## The Real Mistake: Conflating Two Different Things

The hypothesis had confused speed of decision with quality of decision.

The feature optimized for speed. Users reached ATC 6 seconds faster. That is exactly what we said would happen. But the purchases made through the fast path had a higher return rate, which means those users made worse matches. They bought the wrong product faster.

Here is what we had missed: reviews on a product detail page are not purely an information-transfer mechanism. They are a conviction-building mechanism. The user who reads 7 reviews, pauses on the one mentioning durability, reads the seller response, and then adds to cart, is not inefficient. That user is building the confidence required to keep the purchase.

Compressing reviews destroyed the conviction-building step while preserving the information-transfer step. We had been measuring only the latter.

The ATC rate stayed flat because the users who were going to buy still bought. The return rate went up because the users who were uncertain got funneled into a fast path that bypassed the process that would have either confirmed or killed their intent.

---

## What We Built Instead

We killed the always-on summary module. The final call had three parts:

**Summary moved to tap-to-expand.** Not default-shown. Users who wanted the fast path could take it. Users who wanted to read reviews were not visually funneled into a shortcut. This gave us the mechanism without the forced behavior.

**Cons section restructured.** Instead of frequency counts, it became "Things to check before buying" with links to specific reviews mentioning those issues. This converted a negative-signal amplifier into a diligence tool. Users anchoring on "Color slightly different" could now read the actual review and make an informed call.

**Category-specific treatment.** Fashion basics got a lighter summary covering fit and sizing only, since those were the attributes actually driving returns. Electronics kept reviews-first. The assumption that one UX pattern fits all consideration levels was the original error.

We also added review-section engagement depth as a tracked metric on the PDP dashboard. It had never been instrumented as a leading indicator for return rate. That was a gap. Now it is not.

Follow-up test on the tap-to-expand version: ATC flat (expected), return rate back to baseline, review engagement up 14%. We shipped it.

---

## Two Things I Took From This

**Null results with moving sub-metrics are more informative than clean wins.**

If the primary metric had moved 1.5% positive, we would have shipped the original feature. The return rate damage would have appeared in a quarterly business review, attributed to seasonality or category mix, and never traced back. The null forced us to actually interrogate the secondary metrics. That is where the finding was.

I have since become more skeptical of tests where everything moves in the predicted direction except the primary metric. That pattern usually means the mechanism worked and the hypothesis was wrong. Those are the most useful tests to investigate carefully, because the gap between mechanism and outcome is telling you something real about what users actually need.

**Be suspicious of features that work on the mechanism but not the outcome.**

Every intermediate metric moved exactly as predicted. The feature was doing what we built it to do. It just turned out that the thing we built it to do was not worth doing.

That is a harder mistake to catch than a feature that simply does not work. A broken mechanism is easy to diagnose. A working mechanism in service of the wrong goal requires you to question the goal, which means questioning the hypothesis, which means questioning the framing you walked in with.

The review summary was built on the premise that users were failing because they could not process volume. The actual problem was that some users needed to process the volume. The faster path was not the right path. We had optimized for the metric without understanding what the metric was actually measuring.

---

*Tushant Chaudhary is a Product Manager at Vision Group Retail Technologies, where he owns AI-driven modules on a field intelligence platform serving 8K+ daily users. Previously at Snapdeal, where he led personalization, subscriptions, and conversion optimization across 400K monthly users.*

*Connect on [LinkedIn](https://linkedin.com/in/tushant08) or reach out at tushant4902@gmail.com.*
