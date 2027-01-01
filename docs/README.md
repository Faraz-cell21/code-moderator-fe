# Frontend delivery plan

The application shell and Phase 0 review are complete. Phases 1–10 are planned. Follow them in order, with phases 4 and 5 running independently after phase 3. Complete both before phase 6. Deployment is a separate decision.

Use the [API contract](https://github.com/Faraz-cell21/code-moderator-be/blob/main/docs/contracts/api.md) and [acceptance matrix](https://github.com/Faraz-cell21/code-moderator-be/blob/main/docs/contracts/acceptance.md) in the backend repository. The [backend plan](https://github.com/Faraz-cell21/code-moderator-be/blob/main/docs/README.md) lists integration work by phase. Record component and browser results for each feature, including keyboard navigation and error states.

Keep server state in TanStack Query, forms in React Hook Form and Zod, and session credentials in HttpOnly cookies. Clear project caches when identity changes. Add UI dependencies as features need them.

## Phase 0 · Baseline and decisions

§§ 17, 22, 24 · [Reviewed preview and handoff](phase-0.md) · `docs`, `tests/unit` · Fixture inventory and API dictionary

- [x] Sketch dashboard, evidence navigation and review flow with fixture data.
- [x] Agree on DTO naming, accessible states, focus order and API versioning before generating clients.
- [x] Record reviewed mockups and handoff decisions.

## Phase 1 · Foundation and identity

FR-01 · `src/app`, `src/features/auth`, `src/features/projects` · Session, Workspace, Project, ErrorEnvelope

- [ ] Add Router, Query, generated API types, Tailwind, shadcn/ui, Hook Form and Zod. Implement sign-in and project creation.
- [ ] Handle 401, pending submission, empty lists and session expiry. Include keyboard labels and focus restoration.

## Phase 2 · Import and discovery

FR-02 · `src/features/repositories`, `src/lib/sse.ts` · Upload, Snapshot, SourceFile, Job, Event

- [ ] Implement local upload with size checks, progress, cancel, retry and exact SHA display.
- [ ] Show language counts, skipped paths and actionable import errors. Reconnect with Last-Event-ID and deduplicate rows.

## Phase 3 · Symbols and dependency graph

FR-03, FR-04 · `src/components/code`, `src/components/graphs` · Snippet, Symbol, Edge, Dependency

- [ ] Build a paginated tree and read-only Monaco source view with symbol navigation and line highlighting.
- [ ] Lazy-load React Flow, provide a table alternative and distinguish confirmed edges from estimates.

## Phase 4 · Hybrid search and Q&A

FR-06 · `src/features/chat`, `src/components/code` · Question, Message, Retrieval, Evidence

- [ ] Build conversation history, filter controls, streaming answer view and evidence links.
- [ ] Show lexical-only mode, external consent, insufficient evidence and jump-to-line with commit confirmation.

## Phase 5 · Assessment and reporting

FR-05, FR-10.3 · `src/features/findings`, `src/features/analysis` · AnalysisRequest, Finding, Annotation, JobRef

- [ ] Build severity and path filters, an evidence drawer and dismissal form with required reason.
- [ ] Label inference, tool coverage, stale findings and report generation failures. Download only authorized artifacts.

## Phase 6 · Plans and approvals

FR-07 · `src/features/plans` · Plan, Task, Verdict, Version

- [ ] Implement plan editor with keyboard ordering, task scope, risk, check profiles and dependency visualization.
- [ ] Expose validation issues inline, handle version conflicts and show explicit approval and rejection dialogs.

## Phase 7 · Isolated implementation

FR-08 · `src/features/executions` · Start, Execution, ToolEvent, Event

- [ ] Add execution confirmation with SHA, affected paths and limits. Separate read-only and write-capable states.
- [ ] Show timeline, sanitized tool summaries, cancellation and fresh retry with attempt links.

## Phase 8 · Validation, review and export

FR-09 · `src/features/review`, `src/components/diff` · Check, Diff, Decision, Digest

- [ ] Build Monaco unified diff with file navigation, status details, review feedback and explicit export.
- [ ] Show skipped, missing and failed checks distinctly. Discard approval state on changed digest.

## Phase 9 · Hardening and recovery

FR-10, NFR-01–12 · `src/features/settings`, `tests/e2e` · Provider, Settings, Health, Job

- [ ] Add redacted diagnostics, usage and coverage views, reconnect UX and accessibility regression tests.
- [ ] Run Playwright failure flows and check keyboard navigation, small screens and empty or slow states.

## Phase 10 · Local portfolio release

FR-02.2, FR-09.5, § 22 · `docs`, `tests/e2e` · Local walkthrough and optional Publish contract

- [ ] Polish walkthrough from import to patch review, add screenshots and document local setup.
- [ ] Prepare a static build checklist and read-only demo view with sample traces. Check source maps and assets for secrets.
