# CLAUDE.md

Guidance for Claude Code when working in this repository.

Obsidian vault: C:\Users\TushantChaudhary\Tushant_Claude_Projects\New folder\portfolio\Obsidian_Portfolio

Read `Obsidian_Portfolio/00 Dashboard/Home.md` first. All durable project knowledge lives
there: decisions (ADRs), feature notes, the design system, and a log of CSS traps already
hit in this codebase. Do not re-derive it from the source.

## Commands

```bash
npm run dev      # Vite dev server on :5173
npm run build    # production build
```

Start the dev server **detached**, not as a tracked background task; the task runner kills
it at turn boundaries:

```bash
(nohup npm run dev > /dev/null 2>&1 &)
```

## Architecture

Single-page React 18 + Vite 5. No UI component library, no CSS files. Framer Motion is used
for animation physics only.

```
src/
  App.jsx              every section, all content arrays, both theme objects (~1,200 lines)
  HeroObjects.jsx      six floating PM-artefact cards in the hero
  PipelineDiagram.jsx  AI Career Agent architecture diagram
  assets/              portrait, project screenshots (WebP)
  docs/<project>/      markdown PM artefacts, imported with Vite's ?raw suffix
```

### Content lives in arrays at the top of App.jsx

| Array | Drives |
|---|---|
| `PROJ` | Projects section. Employed work only (Vision Group, Snapdeal). |
| `AI_P` | Building with AI section. Independently built projects. |
| `PM_ARTIFACTS` | Doc-viewer contents, keyed by **project title**. |
| `EXP`, `TOOLKIT`, `CERTS`, `RETROS` | Experience, toolkit, certifications, writing. |

The Projects vs Building with AI split is deliberate. See ADR-005 in the vault.

## Conventions

**Colour.** Never hardcode a hex. Both themes are objects in `App.jsx` (`c` light, `hc` dark
hero) and are threaded to components as props. `HeroObjects.jsx` and `PipelineDiagram.jsx`
previously carried private palettes that silently ignored theme changes; keep them aligned.

**Type.** Manrope everywhere. JetBrains Mono is retained **only** for genuine code (inline
code, fenced blocks). Metadata labels use Manrope 500, not mono.

**Docs.** Markdown in `src/docs/` is inlined at build time via `?raw`, so every doc ships to
every visitor whether or not a modal opens. If the doc set grows, move it to a lazy chunk.

**Doc modal contract.** `setActiveDoc({ projectTitle, ...doc })`. Passing `project` instead
of `projectTitle` makes the lookup return `undefined` and crashes the whole tree to a white
screen, because there is no error boundary inside `AnimatePresence`.

**Honesty rules encoded in the UI.** Unbuilt projects render "Concept, not yet built" rather
than a screenshot placeholder. A tool with no interface gets a diagram of its real
architecture, never a mocked-up UI.

## Gotchas already hit (full detail in the vault's CSS Layout Traps note)

- `aspect-ratio` only holds while both axes are free. Pairing it with `max-height` silently
  breaks the ratio; constrain width instead.
- `flex-shrink: 0` on a fixed-width column needs a matching stacking rule at the width where
  it stops fitting.
- `justify-content: flex-end` accumulates slack at the **start** of the container.
- A smaller aspect ratio is **taller**. To shorten an image slot, widen the ratio.
- When scripting edits to multi-line inline style objects, verify by parsing the object.
  A duplicate `fontWeight` key silently wins and defeats the edit.
- Mobile height is dominated by `line-height`, not padding. Check leading first.

## Environment

- Windows Python cannot read Git Bash `/tmp`. Copy to the session scratchpad first.
- The console is cp1252. Printing box-drawing characters or em dashes raises
  `UnicodeEncodeError` and can abort a script before it writes its file.
- The automated Chrome tab is often `visibilityState: hidden`, which throttles
  `requestAnimationFrame` and `IntersectionObserver` to zero. Scroll-linked animation cannot
  be verified there without real input events.

## Repo hygiene

`.gitignore` covers root-level `*.mp4` and `Gemini_Generated_Image_*.png`. Source media in
the project root is not part of the build and must not be committed; roughly 66 MB would
otherwise enter git history permanently.
