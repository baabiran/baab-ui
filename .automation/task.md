# BAAB Automation Task Queue

## Queue rules

Only tasks with status `READY` may be executed. Execute one task at a time, in order. Never work directly on `master`. Create a dedicated branch for every task and open a pull request targeting `master`. Never merge a pull request automatically.

## Active task

### AUTO-001 — Design a zero-cost GitHub task runner proof of concept

**Status:** READY  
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
