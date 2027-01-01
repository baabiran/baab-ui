# BAAB Automation Task Queue

## Queue rules

Only tasks with status `READY` may be executed. Execute one task at a time, in order. Never work directly on `master`. Create a dedicated branch for every task and open a pull request targeting `master`. Never merge a pull request automatically.

## Previous active task

### AUTO-001 — Design a zero-cost GitHub task runner proof of concept

**Status:** BLOCKED  
**Priority:** P0  
**Target repository:** baabiran/baab-ui  
**Execution constraint:** No paid Kilo Cloud, no paid model/API, no external hosting, and no requirement to keep the user's Windows PC powered on for the final hosted workflow.

#### Objective

Investigate and implement the smallest safe proof of concept for processing repository tasks using GitHub-hosted automation and Kilo CLI, using only genuinely free services/tiers. Do not assume that Kilo CLI can run headlessly in GitHub Actions or that a free model is available; verify both before implementation.

#### Required investigation

1. Inspect current Kilo CLI documentation and installed CLI capabilities relevant to non-interactive/headless execution, authentication, provider/model selection, and GitHub integration.
2. Determine whether Kilo can be invoked in GitHub Actions without an interactive login and without a paid Kilo Cloud task.
3. Identify whether a genuinely free model/provider can be called from that environment, including rate limits and data handling.
4. Check GitHub Actions free-minute/storage limits applicable to this repository's visibility and account type.
5. If any required step needs a payment method, paid credit, subscription, or unverified secret, stop and document it. Do not trigger paid usage.

#### Implementation scope

Only if the investigation proves a no-cost path:
- Add a minimal, manually triggered GitHub Actions workflow (`workflow_dispatch`) that reads the active task.
- Restrict execution to a dedicated task branch and create a pull request; never push to or merge into `master`.
- Use least-privilege GitHub permissions.
- Add concurrency protection so only one task runs at a time.
- Add a hard timeout and bounded retries.
- Do not expose secrets in logs or task reports.
- Do not execute arbitrary shell commands embedded in task files without validating them against a strict allowlist.
- Record run URL, task ID, model/provider, test results, and resulting PR in a report.
- Keep a human approval gate before any merge.

If no fully free and safe path exists, do not implement a misleading or nonfunctional workflow. Produce a concise report explaining the exact blocker and the cheapest genuinely free alternative.

#### Acceptance criteria

- No Kilo Cloud Agent is started.
- No paid model/API or paid credits are used.
- `master` remains unchanged.
- Every code change is isolated in a task branch and proposed through a PR.
- Any implemented workflow passes YAML validation and relevant repository checks.
- The report clearly distinguishes verified capabilities from assumptions.

#### Required final report

Create `.automation/reports/AUTO-001.md` with investigation results and documentation links, exact commands and configuration, free-tier constraints, files changed, tests and results, PR URL and commit SHA if applicable, and an explicit statement whether the workflow is genuinely usable without payment.

Do not start AUTO-002 until AUTO-001 is reviewed and marked DONE.

## Active task

### BAABUI-001 — Stabilize Persian-first controls and publish the single-page Playground

**Status:** READY  
**Priority:** P0  
**Target repository:** baabiran/baab-ui

#### Objective
Complete the first practical BAAB UI 1.0 verification milestone and make the Playground available as a single-page online reference.

#### Required work
1. Inspect the current `master` implementation and the existing branch `fix/playground-fa-rtl-inputs`; port only still-valid fixes. Do not overwrite current workflows or regress newer components.
2. Finish Checkbox, Switch, TextField and NumberField controlled/uncontrolled behavior for Persian and English locales, including typing, pasting, and stable cursor behavior.
3. Create one cohesive, responsive Playground page with a clear navigation/section structure for Foundation, Forms, Data & Navigation, Date/Time, Files & Conversation, and CMS specialist components. Keep all demos on one page; use anchors/tabs/sections rather than multiple demo routes.
4. The page must demonstrate `fa`/RTL/Persian digits/Jalali defaults and a live switch to `en`/LTR/Latin digits/Gregorian. Show interaction results and control states, not static screenshots.
5. Remove MUI-specific props/types/imports from Playground examples. Playground must consume only BAAB public API.
6. Implement and verify the MUI public-boundary checks described in `docs/BAAB-UI-ROADMAP.md`; private allowlisted adapter imports remain permitted.
7. Configure GitHub Pages deployment for the Playground. Verify repository Pages settings support GitHub Actions deployment, then provide the actual published URL only after a successful deployment.
8. Update `docs/COMPONENT-STATUS.md` and README with only verified results and the live URL.

#### Required validation
- Run `npm ci`, `npm run typecheck`, `npm test`, `npm run build`, and `npm run build -w baab-ui-playground`.
- Add/retain behavioral tests for Persian/English digits, controlled/uncontrolled checkbox and switch, number parsing, locale switching, and RTL/LTR.
- Run the GitHub Actions CI and Pages workflow; do not claim browser verification from a build alone.
- If a browser E2E runner is unavailable, report the limitation and leave browser verification pending for the owner.

#### Safety and delivery
- Use a dedicated branch and PR; never modify master directly or auto-merge.
- Do not start a dev server unless browser verification is explicitly part of the task and the owner has requested it.
- Commit and push only after all automated checks pass. Include exact commands, results, commit SHA, PR URL, deployment URL and remaining manual browser checks.
- Do not start BAABUI-002 until BAABUI-001 is reviewed and approved.

