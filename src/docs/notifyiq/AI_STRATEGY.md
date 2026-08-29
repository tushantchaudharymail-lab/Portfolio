# AI Strategy: NotifyIQ

**Author:** Tushant Chaudhary
**Date:** April 2026

---

## 1. Why Gemini

Google Gemini was selected over OpenAI GPT-4o and Anthropic Claude for this prototype for three reasons:

1. **Free tier generosity:** Gemini 2.5 Flash has a generous free quota, making the prototype usable by portfolio evaluators without cost.
2. **JSON mode:** `responseMimeType: 'application/json'` in `generationConfig` produces clean, parse-ready output without markdown code fences.
3. **Model family depth:** Three distinct production models (2.5-flash, 2.0-flash, 1.5-flash) allow a meaningful cascade without hitting the same quota limits at each tier.

---

## 2. Model Selection Rationale

| Model | Role | Why |
|---|---|---|
| `gemini-2.5-flash` | Primary | Fastest time-to-first-token; handles structured JSON well; high quota |
| `gemini-2.0-flash` | First fallback | Stable, production-grade; slightly older but highly reliable |
| `gemini-1.5-flash` | Final fallback | Proven in production since 2024; broadest availability |

`gemini-2.5-pro` was considered for primary but rejected: it is slower and more expensive, and copywriting + segmentation do not require its reasoning depth. The prompt tasks are well within flash-tier capability.

---

## 3. Cascade Logic

The cascade is implemented at the service layer, not the component layer. Each of the three AI functions (copy, time, segments) has its own independent cascade. This means:

- Copy might be served by `gemini-2.5-flash`
- Time might fall to `gemini-2.0-flash` (if 2.5 is rate-limited)
- Segments might fall to `gemini-1.5-flash`

This is intentional: it maximizes throughput by not blocking all three calls on a single model's availability.

**Cascade implementation:**
```javascript
async function callWithCascade(buildPrompt, brief) {
  let lastError;
  for (const modelId of ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash']) {
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({
        model: modelId,
        generationConfig: { responseMimeType: 'application/json' },
      });
      const result = await model.generateContent(buildPrompt(brief));
      const text = result.response.text();
      return { data: JSON.parse(text), modelUsed: modelId };
    } catch (err) {
      lastError = err;
      // no rethrow: loop continues to next model
    }
  }
  throw lastError;
}
```

---

## 4. Prompt Design Principles

### 4.1 Persona priming

Each prompt opens with a role declaration tuned to the task:
- Copy: "expert notification copywriter for retail and e-commerce brands in India"
- Timing: "mobile marketing analyst specializing in notification timing for Indian retail consumers"
- Segments: "CRM strategist for a retail brand with a mobile-first user base in India"

This is not cosmetic. Gemini's instruction-following improves measurably when the model has a concrete professional identity to inhabit. The Indian context anchor is deliberate: it steers the model away from US-centric shopping behavior patterns (e.g., Friday afternoon vs. Sunday evening in India).

### 4.2 Strict output contracts

Every prompt ends with an explicit JSON schema instruction: field names, types, constraints (max character lengths, array lengths, value ranges). Vague prompts produce vague structure. Explicit contracts make the output parse-safe.

### 4.3 Constraint enforcement in the prompt, not post-processing

Title max 65 chars and body max 150 chars are stated as rules inside the prompt. The UI still shows a visual warning if the model violates them (models do occasionally exceed stated limits), but the prompt is the first and primary enforcement layer.

### 4.4 No chain-of-thought in production calls

The prompts do not include "think step by step" or `<thinking>` blocks. These increase latency and token usage. The tasks are well-defined enough that direct response is faster and equally accurate.

---

## 5. Confidence Score Design

The AI is asked to self-report a confidence score (0-100) on each recommendation. This is not calculated externally.

**Why self-reported confidence:**
- The model has access to implicit reasoning about why a suggestion might be weak (insufficient context, unusual goal/product combination, low training signal for niche segments)
- Calculating confidence externally would require labeled historical send data, which this prototype does not have

**Interpretation guidance shown in UI:**
- 80-100: Strong signal, use as-is or with minor edits
- 60-79: Moderate confidence, review carefully
- Below 60: Low confidence, treat as a starting point only

**Limitation:** LLM self-reported confidence is not calibrated probability. It is the model's expressed uncertainty, which correlates with but does not equal true precision. This is documented in the UI tooltip.

---

## 6. Failure Modes and Mitigations

| Failure | Probability | Mitigation |
|---|---|---|
| AI generates invalid JSON | Low (5-10% on 1.5-flash without JSON mode) | Strip markdown fences; retry once before cascading |
| AI exceeds character limits | Low-moderate | UI displays visual warning; does not truncate (user decides) |
| Confidence scores always high (90+) | Moderate | Prompt instructs model to be conservative and penalize low-context inputs |
| Segments too generic ("all users") | Low-moderate | Prompt instructs model to use behavioral specifics and estimated sizing |
| Rate limit (429) | Moderate under heavy use | Cascade to next model immediately |

---

## 7. Future AI Enhancements (Out of Scope for v1)

These are documented here for product roadmap purposes:

- **Feedback loop:** Accept "sent / not sent" signals per variant; fine-tune prompt context with historical campaign performance
- **Brand voice injection:** Let users paste 3 past notifications as style examples; include in system prompt as few-shot examples
- **Multi-language:** Add `language: 'Hindi'` field to brief; prompt model to generate in Hindi with English transliteration option
- **Competitive context:** Accept competitor notification screenshot; prompt model to generate differentiated copy
- **Segment size calibration:** Accept user's CRM segment sizes; convert "12-18% of user base" to absolute numbers
