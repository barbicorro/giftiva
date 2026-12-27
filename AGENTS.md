# Rules of this repository

These rules are for everyone who changes the code, people and agents.

## Before you write code

- Read [Architecture](docs/architecture.md) for the layers and [Design system](docs/design-system.md) for anything that is on a screen.
- Use what exists before you create something: the components in `src/shared/ui`, the native classes of Tailwind and the ways to do things listed in the architecture. Do not hardcode a size, a color or a text that already has a place.
- Solve the cause of a problem. If a clean solution needs a bigger change, say so before you do it.

## Texts of the app

- Every text is one short sentence in Rioplatense Spanish, without a final period, a slogan or an explanation nobody asked for. Errors follow the same rule.
- Say "agregar" and not "anotar", "amigos" and not "gifters", and "eliminar" and not "borrar".
- Every action that changes something confirms it with a short notice.

## Database

- Never change the production database without an explicit approval for each migration.
- A migration that already ran is never edited. Add a new one, with its tests next to it.
- Permissions live in the database. A new table needs row level security and its policies in the same migration.
- Never use or ask for the secret key.

## Git and pull requests

- Work on a branch from `main`, without worktrees. Name it with the type of change of the template and a short description, such as `feature/gift-from-link`, and never with the name of an AI tool. Open a pull request only when someone asks for it.
- Run `pnpm check` and `pnpm build` before you push.
- Fill in the [template](.github/pull_request_template.md). Add screenshots if something on a screen changes, phone first, and leave a box empty if you did not check it.
- Write in simple and natural language, in whole paragraphs or short lists, without em dashes.
- Never add a signature, a link or a co-author of an AI tool to a commit, a pull request or a comment.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
