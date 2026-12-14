<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Git sweeper

At the beginning of each opsx iteration, invoke `.github/agents/git-sweeper.agent.md` (mode: `preflight`) to detect and commit uncommitted changes made outside the opsx cycle. At the end of each opsx iteration, invoke it again (mode: `commit`) to save the iteration. The agent classifies files, skips opspec artifacts and secrets, proposes commits for user approval, and calls `project-overview` after preflight commits.

## Bilingual code comments

After each `/opsx-apply` iteration, invoke `.github/agents/bilingual-comments.agent.md` to add or update bilingual (Russian/English) comments in changed source files. The agent must not modify application logic. Run `npm run lint` after the agent finishes.

## Test author

After each `/opsx-apply` iteration, invoke `.github/agents/test-author.agent.md` to create or update tests based on implemented code and OpenSpec criteria. The agent does not modify application code. E2E tests require Chromium; unit tests allow empty sets.

## Project overview

After each `/opsx-propose`, `/opsx-apply`, or `/opsx-archive` iteration, invoke `.github/agents/project-overview.agent.md` to check whether `ABOUT.md` and `ABOUT_RU.md` still match the implemented project. Update both together when needed; never describe proposed or unfinished work as implemented.

## Migration Agent

When a project migration is requested, invoke `.github/agents/migration-agent.agent.md` to read `migrations/config.json`, execute migration steps sequentially, and output results to parallel directories (`../migrations/<migration-id>/`). The agent never modifies the source project — all outputs go to the configured output directory. Steps run in order: analyze → routes → components → tests → agents → config → verify.

## API Type Syncer

When the backend API changes, invoke `.github/agents/api-type-syncer.agent.md` to check API availability at `127.0.0.1:8000` and update TypeScript types in `src/types/api.ts` from the live OpenAPI spec. The agent fails immediately on the first error, reports the exact step and root cause, and does not modify application logic or `src/types/api.ts` after a failed check.
