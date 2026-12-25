# Architecture

A two-minute read. Checked against the code on 25 December 2026.

## What it does

This is a free course site on building LLM agents: 6 academies, 74 chapters, and one playground per academy. Next.js renders every page to static files at build time, and GitHub Pages serves them, so there is no server, database, login or API key. The playgrounds are scripted: turning context components on or off picks a hand-written response and score in the browser, and no model is called.

## The path from content to reader

```mermaid
flowchart TD
    subgraph build["Build time: GitHub Actions, on push to main"]
        data["src/lib/*data.ts<br/>chapter lists, examples, checklists"] --> pages["src/app/*-academy/page.tsx<br/>maps chapter id to component"]
        lessons["src/components/*<br/>lesson text and layout"] --> pages
        data --> lessons
        results["measure/results.json<br/>committed token counts"] --> lessons
        scen["src/lib/scenarios/<br/>20 scripted scenarios"] --> play["playground pages"]
        pages --> out["next build, static export to out/"]
        play --> out
    end
    out --> gh["GitHub Pages"]
    gh --> browser["Reader's browser"]
    subgraph client["In the browser: playground only"]
        toggle["Toggle a component<br/>React state holds the enabled set"] --> find["findBestResponse()<br/>exact match, else nearest"]
        find --> show["Scripted answer, score,<br/>issues and strengths"]
    end
    browser --> toggle
```

## Files that matter

- `src/lib/academies.ts`: the registry behind the homepage cards. It takes each academy's chapter list from the same data its page renders.
- `src/app/tool-use-mcp-academy/page.tsx`: a typical academy page. It maps chapter ids to lesson components; the other five follow the same pattern.
- `src/lib/playground-data.ts`: the scenario types and `findBestResponse()`, the only decision logic in the playgrounds.
- `src/components/playground/context-playground.tsx`: the playground's state, the build-order animation and the "scripted demo" notice.
- `measure/trim-tool-output.mjs`: the one real measurement. It counts tokens before and after trimming a synthetic tool result.
- `next.config.ts`: `output: "export"` and the base path, which together make this a static site.

## Design decisions and their trade-offs

- **Static export instead of a server.** Hosting needs no secrets and there is no backend to run or secure. The cost is no accounts, no saved progress and no live model calls.
- **Scripted playgrounds instead of live models.** They are free, repeatable and need no key. The cost is that they illustrate a point and prove nothing: each scenario has 6 components, so 64 combinations, but only 7 to 10 written responses.
- **Nearest match for the unwritten combinations.** Every combination shows something. Across all 20 scenarios, 162 of 1,280 combinations have their own response; the rest reuse another one, and the page does not say so. In 277 of them the reader sees the "nothing enabled" response even though something is enabled.
- **Content in TypeScript, not a CMS or MDX.** The compiler checks the shape of the content, and a change is an ordinary pull request. The cost is that editing needs a developer, and much of the lesson text sits inside the components.
- **One page per academy, with chapters looked up by id.** Each academy is a single scrollable page. The lookup is not type-checked: a chapter id with no component would render its heading and no body. All 74 ids resolve today, but no test guards that.
- **Measured numbers imported, not retyped.** The Designing Tools lesson reads `measure/results.json`, and a test recomputes it, so the lesson cannot drift from the script. The same numbers in the README are typed by hand and have no such check.

## Not built

- **The enterprise edition.** `enterprise/api/routes.ts` holds types and notes, with no route handlers.
- **The content provider switch.** `src/lib/content-provider.ts` defines static and API-backed providers, but no page uses it; pages import their data directly.
- **Progress tracking, accounts and search.**

## Not measured

- **Learning or answer quality.** Every playground score and token count is hand-written. The trimming measurement shows fewer tokens on one synthetic input, not better answers.
- **Interface behaviour.** The two automated tests cover only the trimming measurement. CI also runs lint, type checking and a build, but there are no component or browser tests.
- **Release safety.** The deploy workflow builds the site but does not wait for CI, so a failing lint, type check or test would not by itself stop a deploy.
