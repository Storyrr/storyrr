## What does this change?

<!-- What it does and why. Link the issue it closes: "Closes #123". -->

## How was it tested?

<!-- What you ran or clicked through. Screenshots for a change to the interface. -->

## Checklist

- [ ] The title follows [Conventional Commits](https://www.conventionalcommits.org/) (`feat(requests): …`, `fix(kavita): …`): it becomes a line of the release notes.
- [ ] `bun run check` passes.
- [ ] New user-facing text goes through the message catalog, in `en`, `fr`, `de` and `es`.
- [ ] A database change comes with its migration (`bun run db:generate`).
