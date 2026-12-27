# BAAB Automation — Permanent Agent Instructions

## Source of truth
- GitHub repository content is the durable source of truth.
- `.automation/task.md` contains the ordered task queue.
- `.automation/status.md` records current execution state.
- `.automation/reports/` stores immutable task reports.

## Repository safety
- Never modify `master` directly.
- Use one branch and one pull request per task.
- Never merge a PR, delete a branch, force-push, or rewrite history automatically.
- Never modify repositories other than the explicitly named target repository.
- Do not overwrite user changes or silently discard uncommitted work.

## Execution
- Execute only one task at a time.
- Execute only tasks explicitly marked `READY`.
- Validate task ID and repository name before starting.
- If requirements are ambiguous, credentials are missing, or a paid service is required, stop and report the blocker.
- Never enable paid usage, purchase credits, or switch to a paid model automatically.
- Never use `--auto` or blanket permission approval for untrusted tasks.
- Do not run development servers unless a task explicitly requires it.

## Quality
- Inspect the existing implementation before editing.
- Run relevant behavioral tests, type checks, and production build.
- A successful build alone is not sufficient when behavior changes.
- If tests fail, do not claim success and do not open a PR as ready for review.
- Record exact commands and outcomes in the task report.

## Completion
- Push changes only to the task branch.
- Open a PR targeting `master`.
- Include task ID, summary, test results, and unresolved risks in the PR.
- Mark a task as awaiting review; never mark it DONE or start the next task until a human reviewer approves it.
