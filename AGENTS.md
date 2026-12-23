# Portfolio

Keep Next.js routes static. Render MDX with `next-mdx-remote/rsc` and keep page components on the server. Pass only needed fields to client islands, never the project body. Use `@/*` imports, React 19 ref props and Next Image.

- Keep content visible in the initial HTML. Use CSS `Reveal` (`.reveal` / `.fade`) for entrances and `.link-*` or `group-hover:` for hover. Reserve Motion for `next/dynamic` islands like the promo player and lightbox.
- Only themes and shortcuts belong in the root layout. No providers that fetch or connect on load. Keep `components/dev/style-lab.tsx` development-only.
- Load Intern (`--font-sans`, vendored) and Geist Mono (`--font-mono`, labels and numbers) in the layout. Use full-strength `text-muted-foreground` for readable text, opacity only for decoration.
- Projects use MDX frontmatter and body. Blog posts require `title`, `description` and `date`. Use `status: draft` to withhold a post.
- Only upload media when requested. `bun run upload-media <slug>` sends `media-staging/<slug>/` to ImageKit. ImageKit credentials are upload-only. The contribution chart can use an optional GitHub token.

Use `bun run dev`, `bun run build` and `bun run start`. Run `bun run lint` for Ultracite/Biome, `bun run lint:fix` before committing and `bun x ultracite doctor` for setup issues.
