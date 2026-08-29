# Technical Specification: NotifyIQ

**Version:** 1.0
**Date:** April 2026
**Author:** Tushant Chaudhary

---

## 1. Architecture Overview

NotifyIQ is a fully client-side single-page application. There is no backend, database, or authentication server. All AI calls go directly from the browser to the Google Generative AI API using the user's own API key.

```
Browser (React SPA)
  |
  ├── Campaign Brief Form (state: brief)
  |
  ├── Gemini Service Layer
  |     ├── generateCopyVariants(brief)  ─── HTTP POST → ai.googleapis.com
  |     ├── generateSendTimes(brief)     ─── HTTP POST → ai.googleapis.com
  |     └── generateSegments(brief)      ─── HTTP POST → ai.googleapis.com
  |           (each call has independent cascade: 2.5-flash > 2.0-flash > 1.5-flash)
  |
  └── Recommendation Dashboard
        ├── CopyVariants tab
        ├── SendTimeOptimizer tab
        └── SegmentRecommender tab
```

**Why client-side only:** Portfolio demos require zero infrastructure. The API key is held in React state (never stored in localStorage or cookies) and lives only for the session duration.

---

## 2. Tech Stack

| Layer | Choice | Version |
|---|---|---|
| UI Framework | React | 18.x |
| Build Tool | Vite | 5.x |
| Styling | Tailwind CSS | 3.x |
| AI SDK | @google/generative-ai | 0.21.x |
| No router | Single screen with step state | - |
| No state library | useState / useCallback only | - |

---

## 3. Component Architecture

```
App.jsx
  state: { step, apiKey, demoMode, brief, recommendations, isLoading, error, activeTab }

  ApiKeySetup
    props: onStart(apiKey), onDemoMode()
    renders: key input + demo button

  CampaignBriefForm
    props: onGenerate(brief), isLoading, demoMode
    renders: 4-field form + generate button

  RecommendationDashboard
    props: brief, recommendations, isLoading, demoMode, onRegenerate, modelUsed
    renders: tab bar + active tab content

    CopyVariants
      props: variants[], isLoading
      renders: 4 variant cards

      ConfidenceBar
        props: score (0-100)
        renders: colored bar + percentage + label

    SendTimeOptimizer
      props: timings[], isLoading
      renders: 3 time-window cards

    SegmentRecommender
      props: segments[], isLoading
      renders: 4-5 segment cards
```

---

## 4. State Machine

```
step: 'setup' → 'brief' → 'loading' → 'results'
                                  ↑_______________|  (regenerate)
                    ↑___________|  (switch to live mode from demo)
```

State transitions:
- `setup → brief`: onStart() or onDemoMode()
- `brief → loading`: onGenerate() fires all 3 AI calls
- `loading → results`: all 3 promises resolve (or reject)
- `results → loading`: onRegenerate()
- `results → setup`: "Switch to Live Mode" in demo mode

---

## 5. Gemini Service: geminiService.js

### 5.1 Model Cascade

```javascript
const MODELS = [
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-1.5-flash',
];

async function callWithCascade(promptFn, brief) {
  let lastError;
  for (const modelId of MODELS) {
    try {
      const result = await promptFn(modelId, brief);
      return { data: result, modelUsed: modelId };
    } catch (err) {
      lastError = err;
      // continue to next model
    }
  }
  throw lastError;
}
```

### 5.2 JSON Enforcement Strategy

For `gemini-2.5-flash` and `gemini-2.0-flash`: use `generationConfig.responseMimeType = 'application/json'`. This forces the model to return raw JSON without markdown fences.

For `gemini-1.5-flash` (fallback): `responseMimeType` may not be supported; extract JSON by stripping ` ```json ` and ` ``` ` fences before `JSON.parse`.

```javascript
function extractJSON(text) {
  const stripped = text
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  return JSON.parse(stripped);
}
```

### 5.3 Three Prompt Functions

#### generateCopyVariants(modelId, brief)

**Prompt template:**
```
You are an expert notification copywriter for retail and e-commerce brands in India.

Campaign Brief:
- Name: {brief.name}
- Product/Offer: {brief.description}
- Goal: {brief.goal}
- Channel: {brief.channel}

Generate exactly 4 notification copy variants in these styles: Urgency, FOMO, Benefit-led, Curiosity.

Rules:
- Title: maximum 65 characters (strict)
- Body: maximum 150 characters (strict)
- Use Indian retail context and natural language
- Emoji must be a single character relevant to the offer

Return a JSON array of exactly 4 objects with fields:
style, emoji, title, body, confidence (integer 0-100), reasoning (one sentence explaining the confidence score).
```

**Response shape:**
```typescript
interface CopyVariant {
  style: 'Urgency' | 'FOMO' | 'Benefit-led' | 'Curiosity';
  emoji: string;
  title: string;        // max 65 chars
  body: string;         // max 150 chars
  confidence: number;   // 0-100
  reasoning: string;
}
```

---

#### generateSendTimes(modelId, brief)

**Prompt template:**
```
You are a mobile marketing analyst specializing in notification timing for Indian retail consumers.

Campaign Brief:
- Product/Offer: {brief.description}
- Goal: {brief.goal}
- Channel: {brief.channel}

Recommend the top 3 optimal send-time windows for this campaign.

Consider: Indian time zones (IST), shopping behavior patterns, channel-specific open-rate data.

Return a JSON array of exactly 3 objects with fields:
timeWindow (string, e.g. "Tuesday-Thursday, 7:30-9:00 AM IST"),
confidence (integer 0-100),
expectedOpenRate (string, e.g. "8-12%"),
reasoning (2-3 sentences).
Ordered by confidence descending.
```

**Response shape:**
```typescript
interface SendTimeRec {
  timeWindow: string;
  confidence: number;
  expectedOpenRate: string;
  reasoning: string;
}
```

---

#### generateSegments(modelId, brief)

**Prompt template:**
```
You are a CRM strategist for a retail brand with a mobile-first user base in India.

Campaign Brief:
- Product/Offer: {brief.description}
- Goal: {brief.goal}
- Channel: {brief.channel}

Identify 5 audience segments most likely to respond positively to this campaign.

Return a JSON array of exactly 5 objects with fields:
name (string),
matchScore (integer 0-100, likelihood this segment converts),
estimatedSize (string, e.g. "12-18% of user base"),
characteristics (array of exactly 3 short behavior descriptors),
reasoning (1-2 sentences).
Ordered by matchScore descending.
```

**Response shape:**
```typescript
interface Segment {
  name: string;
  matchScore: number;
  estimatedSize: string;
  characteristics: string[];  // exactly 3
  reasoning: string;
}
```

---

## 6. Error Handling Matrix

| Error Scenario | Detection | User Experience |
|---|---|---|
| All models 429 (rate limit) | All cascade attempts throw 429 | Error card: "AI quota exceeded. Try again in a minute." |
| All models 503 (service down) | All cascade attempts throw 503 | Error card: "AI service unavailable. Retry?" |
| Invalid API key (403) | First model throws 403 | Error card: "Invalid API key. Check your Gemini key." |
| JSON parse failure | JSON.parse throws | Retry same model once; if fails again, cascade to next |
| Network offline | fetch throws TypeError | Error card: "No internet connection." |
| Partial failure (1 of 3 calls) | One promise rejects | That tab shows error state; other tabs render normally |

---

## 7. Data Flow: Full Sequence

```
User clicks "Generate Recommendations"
    |
    v
App sets isLoading = true for all 3 tabs
    |
    v
Promise.allSettled([
  generateCopyVariants(brief),
  generateSendTimes(brief),
  generateSegments(brief)
])
    |
    ├── On fulfilled: update recommendations.copy / .time / .segments
    ├── On rejected: set recommendations.[tab].error = message
    |
    v
App sets isLoading = false
    |
    v
RecommendationDashboard re-renders with results
```

`Promise.allSettled` (not `Promise.all`) ensures one failing call does not block the other two.

---

## 8. Mock Data Structure (Demo Mode)

```javascript
// mockData.js
export const DEMO_BRIEF = {
  name: 'Summer Clearance Sale',
  description: 'End-of-season sale on ethnic wear and footwear, up to 60% off, for Vision Group loyalty members.',
  goal: 'Promote',
  channel: 'Push',
};

export const DEMO_RECOMMENDATIONS = {
  copy: [ /* 4 CopyVariant objects */ ],
  time: [ /* 3 SendTimeRec objects */ ],
  segments: [ /* 5 Segment objects */ ],
};
```

---

## 9. Security Considerations

- API key held in React state only; never written to localStorage, sessionStorage, cookies, or logs
- No server-side logging of user input
- No third-party analytics included in the prototype
- Content Security Policy: not applicable for Vite dev mode; production build would need CSP headers

---

## 10. Build and Deploy

**Local development:**
```bash
cd prototype
npm install
npm run dev
# Visit http://localhost:5173
```

**Production build:**
```bash
npm run build
# dist/ folder can be deployed to any static host (Vercel, Netlify, GitHub Pages)
```

No environment variables needed: the API key is entered at runtime by the user.
