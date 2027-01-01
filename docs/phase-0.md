# Phase 0 · Frontend handoff

Run `bun run dev` and open the [local preview](http://127.0.0.1:5173/docs/preview.html). It is a separate Vite entry under docs. The production build still serves the workspace shell. All findings, checks and decisions are examples. Leaving review clears the simulated decision. There are no requests to the API and no export or execution capability.

## Reviewed screens

| Screen | Sample interaction | Handoff |
| --- | --- | --- |
| Dashboard | Open Ledger (Python) or Parcel (TypeScript). | Keep project, finding title, file and line range together. Use a project-specific accessible button name. Stack the fields on narrow screens. |
| Evidence | Check Ledger’s discount at `pricing.py:4–7` or Parcel’s shipping fee at `shipping.ts:3–5`. | Show the full synthetic commit and numbered source. Identify the span in text as well as by highlighting it. Keep horizontal scrolling inside the code region. |
| Patch review | Compare the proposed inclusive boundary against the original. Request changes or approve the sample. | Show changed paths, unified diff, digest, validation and decision separately. A real rejection requires a reason. Only an owner can approve or separately request export. |

The [sample data](samples.ts) uses the exact source bytes and Git diffs from the [backend inventory](https://github.com/Faraz-cell21/code-moderator-be/blob/main/docs/contracts/fixtures.md). Snapshot UUIDs are stand-ins. Update both repositories independently if a sample changes. Recheck SHA, file bytes, symbol, inclusive span, diff and digest together.

## API decisions

Use the backend [v1 dictionary](https://github.com/Faraz-cell21/code-moderator-be/blob/main/docs/contracts/api.md). Generate types from implemented OpenAPI routes starting in Phase 1. Keep PascalCase DTO names and snake_case JSON keys. Treat UUIDs, SHAs and cursors as opaque strings. Preserve required nullable fields. Add optional fields compatibly under `/api/v1`. Review breaking changes together and introduce a new major path.

| View | DTOs | Binding |
| --- | --- | --- |
| Dashboard | `Page<Project>`, `Analysis`, `Page<Finding>` | Use `latest_analysis_id` only to open a report. A new snapshot never rewrites earlier evidence. Show rule and analyzer version or model and provider. |
| Evidence | `Evidence`, `Snapshot`, `SourceFile`, `Snippet` | Resolve exact path to a file ID under the cited snapshot. Compare SHA before showing source. Lines start at one and both endpoints count. |
| Review | `Execution`, `Diff`, `Page<Check>`, `Digest`, `Decision` | Bind decisions to `diff_sha256`. Clear approval on change. Block export on missing required checks or failed validation. Preserve skipped and not-configured labels. |
| Failures | `ErrorEnvelope` | Show safe message and request ID. Display field details next to their controls. Never log source or credentials. |

## Accessibility and state decisions

- Focus the heading on forward navigation. Tab into the scrollable source or diff and then the actions. Shift+Tab reaches the back control. Returning restores the triggering button. For dialogs, focus the least destructive action and restore focus on close.
- Announce loading and decisions with a polite status region. Mark the updating region busy and prevent duplicate submission. Show empty results separately from a failed request with retry.
- Focus an error summary for failed submissions. Keep form input for correction. On 401 clear user caches and return to sign-in. On 403 explain the unavailable action. On 404 hide missing evidence and on 409 refetch before allowing a new decision.
- Preserve source and diff text, including plus and minus signs. Keep focus visible and provide keyboard alternatives to future graphs and editors.

## Review evidence

Inspected all three screens in Chromium at 390 and 1280 pixels. `bun run check` verifies both source hashes and patch digests, decision reset, lint, formatting, types and production build. `bun run test:e2e` checks keyboard order, return focus, page width and absence of API or external HTTP requests at both sizes. Live error handling, validation and approval are later [phase work](README.md).
