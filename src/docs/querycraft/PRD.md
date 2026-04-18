# Product Requirements Document: QueryCraft

**Version:** 1.0
**Author:** Tushant Chaudhary
**Date:** April 2026
**Status:** Prototype Complete

---

## 1. Problem Statement

SQL Server is the dominant database in retail, enterprise, and finance. The people who best understand the data (product managers, business analysts, ops managers) often cannot write T-SQL. They depend on a developer or data team to translate their questions into queries, creating a bottleneck that slows decisions.

Existing AI tools (ChatGPT, Copilot) offer some help, but fall short in two specific ways:

1. They produce generic ANSI SQL, not SQL Server-specific T-SQL syntax.
2. They require the user to manually describe their schema in natural language, which is error-prone and inconsistent.

QueryCraft removes both friction points: paste your actual schema (in any format), describe what you want in plain English, get executable T-SQL.

---

## 2. Target Users

**Primary: Schema-aware, SQL-blind analyst or PM**

- Owns or works closely with a SQL Server database
- Understands the data model (tables, columns, relationships)
- Cannot write T-SQL confidently
- Needs answers fast without depending on engineering

Example persona: A retail ops manager who needs daily revenue by store but can't write a GROUP BY query.

**Secondary: Developer rapid-prototyping queries**

- Knows SQL but wants to get a starting point fast
- Will review and optimize the generated query before running it in production

---

## 3. Feature Requirements

| # | Feature | Requirement | Rationale |
|---|---|---|---|
| F1 | NL to T-SQL | Generate a single valid SELECT query from a plain English question + pasted schema | Core value proposition |
| F2 | Free-form schema input | Accept CREATE TABLE statements, annotated column lists, stored procedure signatures, sample rows, or any mix | Real schemas arrive in messy formats; DDL enforcement gates adoption |
| F3 | Query refinement | Paste a SQL Server error message or describe a correction; get the query fixed in context | SQL errors are inevitable; fixing in-context is faster than re-prompting from scratch |
| F4 | Multi-model fallback | Automatically try 4 Gemini models in sequence on quota or overload errors | Prototype resilience: free-tier quotas are low and unpredictable |
| F5 | Session-only state | All inputs live in sessionStorage; nothing persisted server-side | Zero GDPR/data-residency surface; stateless deploy |
| F6 | SQL safety guard | Server-side regex blocks INSERT/UPDATE/DELETE/DROP/TRUNCATE/ALTER/CREATE/EXEC/MERGE/BULK before the SQL reaches the client | Defense in depth on top of prompt-level instruction |
| F7 | Mobile responsive | Two-tab layout on mobile (Table Definition / Query); split pane on desktop | Demos happen on phones; field users are real |
| F8 | Stale output warning | Surface an amber indicator when inputs have changed since last generation | Prevents users from copying a query based on old inputs |

---

## 4. Non-Functional Requirements

| Requirement | Target |
|---|---|
| Query generation latency | Under 5 seconds for a single-table SELECT on Gemini 2.5 Flash |
| SQL accuracy | Correct T-SQL syntax on the first pass for straightforward single-table queries |
| Zero server-side persistence | No schema, query, or user data written to any database or log |
| Deploy complexity | Single `npx vercel` command + one env var |

---

## 5. Explicit Cuts

These features were considered and deliberately excluded from v1. Each cut has a reason.

| Cut | Reason |
|---|---|
| Authentication | Stateless tool with no server-side data; auth adds ops burden with no privacy benefit |
| Persistent query history | Storing schemas server-side creates compliance risk (real column names, table structures are sensitive); localStorage-only history is a v2 option |
| Multi-schema tab / JOIN builder | Valuable for complex queries but significantly increases prompt complexity; deferring to v2 via a freeform Context textarea |
| Anthropic Claude API | Gemini free tier is sufficient for prototype; Claude costs real money in development and adds a paid dependency before the tool has proven value |
| DDL-enforced schema input | Annotated text and informal descriptions are what users actually have; strict DDL parsing gates 80% of real use cases |
| Streaming SQL output | SQL queries are short (seconds to complete); streaming adds implementation complexity for no perceptible user benefit |
| Query execution / preview | Running the query requires a database connection, credentials management, and network access that are out of scope for a generate-and-copy tool |

---

## 6. UX Decisions

**Two-panel layout (not a wizard)**

A wizard forces linear flow. QueryCraft users need to iterate: paste schema, write query, see result, go back and add a column, re-generate. A persistent two-panel layout supports this iteration without navigation overhead.

**Enter to submit, Shift+Enter for newline**

Standard pattern for AI query tools (Slack, ChatGPT). Reduces friction for the primary action.

**Refinement inside the result modal**

Placing the refinement input inside the result modal keeps the previous SQL in view while the user types their correction. This is intentional: the user can reference what went wrong without switching context.

**Stale output indicator**

When a user edits their schema or query after generating SQL, the previous result is still visible but marked amber ("Old Output"). This prevents copy-paste errors without forcing the user to re-generate immediately.

---

## 7. Success Metrics (Prototype Stage)

- A first-time user with a real schema can generate a correct SELECT query without instructions
- The refinement loop resolves a SQL Server syntax error in one pass
- Zero schema data persisted server-side (verified by network inspection)
- Deploys to Vercel in under 2 minutes from clone

---

## 8. Roadmap (v2 Candidates)

Items are ordered by user impact, not implementation complexity.

| Priority | Feature | Notes |
|---|---|---|
| P0 | Context textarea | Describe JOIN logic, column value semantics, table relationships in plain English. Injected verbatim into system prompt. |
| P0 | Sample data tab | Paste example rows to improve type inference and value-level understanding |
| P1 | Query history (localStorage) | Last 10 queries, client-side only, cleared on session end |
| P1 | Copy-to-SSMS format | Formatted output with GO statements, compatible with SQL Server Management Studio paste |
| P2 | Switch to Claude API | Higher reasoning quality on complex multi-table queries; warrants cost at product-market fit stage |
| P2 | Schema library (localStorage) | Save named schemas locally for repeat use without re-pasting |
