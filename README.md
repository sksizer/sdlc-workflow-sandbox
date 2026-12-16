# sdlc-workflow-sandbox

A throwaway project for real runs of the workflows in
[sksizer/sdlc-workflow](https://github.com/sksizer/sdlc-workflow). A workflow may commit, push, open
a pull request, merge and release here. Nothing here is kept.

| Thing | What it is for |
| --- | --- |
| `src/slug.ts` | One small function, with a known bug (issue 1) and a wanted feature (issue 2) |
| `main` | Passes its checks, so a wait for checks can end well |
| Branch `broken` | Has a failing test, for a run that fixes and retries |
| `.github/workflows/check.yml` | Type check and tests on every pull request |

Run the checks with `bun install`, then `bun run typecheck` and `bun test`.
A line added by a test of the open-pr workflow.
