<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Pull request descriptions

Every PR description uses this format:

```md
<Short description of what is implemented, fixed, or refactored.>

## Added

- ...

## Updated

- ...

## Deleted

- ...
```

- Keep the summary to 1–3 sentences.
- List files, features, or behavior under each heading.
- Write `- None` under a heading with nothing to list.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Commit messages

- One short subject line, prefixed with the issue number: `#46 Add application header UI`.
- No body, no trailers (`Co-Authored-By`, session links, etc.).

# Attribution

- No AI attribution, generated-by footers or session links in commits, PR descriptions or comments.
