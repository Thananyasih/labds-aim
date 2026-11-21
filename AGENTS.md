# AGENTS.md

Guidance for AI coding agents (Claude Code, Codex, Cursor, etc.) working in this repo.

## What this is

`@thananya/lab-ds` is the design system: tokens and components live here, and this repo is their single source of truth. It will go to the public npm registry (npmjs.com) under the MIT license. **Publishing is planned for Week 4; don't publish before then.** Its main consumers are Next.js (App Router) apps, but the package has no Next.js dependency and is built with Vite.

The first consumer is the DSAI-adv Next.js app (`~/Desktop/DSwithAI/DSAI-adv`). It installs this repo as a local `file:` dependency and has no component copies of its own; see "Consumers" below. Storybook isn't set up yet.

Stack: React 19 · TypeScript 6 · Base UI (`@base-ui/react`) · Tailwind CSS v4 · CSS Modules · `cn` · Vite 8 library mode · Vitest + Testing Library · ESLint + Prettier · pnpm 10.

## Commands

Run these from the repo root. pnpm is pinned in `packageManager`. If `pnpm` isn't on PATH, use `npx -y pnpm@10.18.0 <cmd>` instead. Consumer apps may use npm, but don't run npm here.

| Task                   | Command                                                      |
| ---------------------- | ------------------------------------------------------------ |
| Install                | `pnpm install`                                               |
| Build the library      | `pnpm build`                                                 |
| Type-check             | `pnpm typecheck`                                             |
| Lint                   | `pnpm lint`                                                  |
| Format / check format  | `pnpm format` / `pnpm format:check`                          |
| All tests              | `pnpm test` (`pnpm test:watch` for watch mode)               |
| One test file          | `pnpm vitest run src/components/Button/Button.test.tsx`      |
| One test by name       | `pnpm vitest run -t "render prop"`                           |
| Check tarball contents | `pnpm build && npm pack --dry-run` (pnpm has no `--dry-run`) |

`prepublishOnly` runs typecheck, lint, test and build in that order.

## Architecture

- `src/components/<Name>/`: one PascalCase folder per component, holding `<Name>.tsx` (markup and semantic props only, no Tailwind classes), `<Name>.module.css` (all styling, written with `@apply`) and `index.ts`. Rules for both files are in "Component conventions" below.
- Import components from each other with relative paths (e.g. `../Button`). There is no `@/` alias here.
- `src/index.ts`: the public API. Anything not exported here is private. Adding, renaming or removing an export here changes the public API, so treat it as a semver decision.
- `src/lib/utils.ts` re-exports `cn` from the `cn` package (a clsx + tailwind-merge replacement).
- `scripts/catalog.mjs` runs at the end of `pnpm build`. It writes the package's table of contents from the built output: `dist/README.md`, `dist/manifest.json` and a committed copy at `CATALOG.md`. Never edit those by hand. After adding or changing a component, export or token, run `pnpm build` and commit the updated `CATALOG.md`.
- `src/test/setup.ts`: Vitest setup with jest-dom matchers. Vitest globals are enabled, and test settings live in `vite.config.ts`. `css: false` means CSS Modules class names are not real in tests, so assert on `data-*` attributes instead.

### Component conventions

- **Base UI, not Radix.** shadcn's `base-luma` style is built on `@base-ui/react`. Compose with the `render` prop, not `asChild`: `<DialogTrigger render={<Button variant="outline" />}>Open</DialogTrigger>`. Check Base UI's API for props (e.g. `DialogPrimitive.Root.Props`), not Radix docs.
- **TSX:**
  - Variants are semantic props rendered as data attributes (`variant="outline"` → `data-variant="outline"`, `size` → `data-size`), typed as string unions (`ButtonVariant`, `ButtonSize`). No `cva`, and no variant tables in the TSX.
  - The root gets `className={cn(styles.button, className)}`, so callers can override with Tailwind utilities.
  - Keep the `data-slot="..."` attributes (parent selectors may target them).
  - Use semantic utilities (`bg-primary`, `text-muted-foreground`, `rounded-lg`), never raw colors, so light and dark both work.
- **`*.module.css`:**
  - Line 1 must be `@reference "../../styles/build.css";`, or `@apply` can't see the tokens, `tw-animate-css`, or shadcn's custom variants (`data-open:` etc.).
  - Put every rule inside `@layer components { … }`. That's what lets a caller's `className` utilities (in `@layer utilities`) beat the component's styles. Unlayered module CSS would win over them.
  - Select variants with `.button[data-variant="outline"]`. CSS Modules needs a local class in every selector.
  - **Never `@apply dark:*`, `group-*` or `peer-*` in a module.** They compile to `.dark` / `.group` / `.peer` class selectors, which CSS Modules hashes, so the rule silently never matches. Write `:global(.dark) & { … }`, `:global(.group)[data-disabled="true"] & { … }` or `:global(.peer):disabled ~ & { … }` instead. Pseudo-class and attribute variants (`hover:`, `focus-visible:`, `aria-invalid:`, `data-open:`, `md:`) are safe to `@apply`.
  - **Animations:** CSS Modules also hashes animation names. `@apply animate-in` / `animate-out` (tw-animate-css) only works if the module declares its own `@keyframes enter` / `exit`. Copy them from `Dialog.module.css`.
- **Starting from shadcn:** this repo has no `components.json`, so `shadcn add` doesn't install here. Read the registry source with `npx shadcn@latest view <name>` and port it into the folder layout above: classes into the module, `cva` variants into `data-*` selectors, imports of other components as relative paths (`../Button`).
- **New component checklist:** export it from `src/index.ts`, then `pnpm build` and commit the updated `CATALOG.md`.

### Styles: three files, three jobs

- `src/styles/tokens.css`: the design tokens (`:root`, `.dark`, `@theme inline`, the `dark` custom variant and the base layer), copied from the app's `globals.css`. It ships **raw** and the consumer's Tailwind compiles it, so it must never `@import "tailwindcss"`. A new token needs a raw variable in both `:root` and `.dark`, plus an `@theme inline` mapping. This is the only copy of the tokens: consumer apps import them through `styles.css`.
- `src/styles/build.css`: **build-time only**. Every module does `@reference "../../styles/build.css"`. It pulls in Tailwind with `theme(inline)`, `tw-animate-css`, `shadcn/tailwind.css` (the `data-open:`/`data-closed:` variants) and the tokens. Because of `theme(inline)`, the compiled CSS contains literal values instead of `var(--spacing)` etc., so it only depends on our tokens, `--font-sans` and Tailwind's `--tw-*` internals.
- `src/styles/styles.css`: the **public stylesheet** (`@thananya/lab-ds/styles.css`). It imports `./tokens.css` and `./components.css`. Those resolve only in `dist/`, where `vite build` writes `components.css` and the build script copies the other two.

### Packaging rules

These are easy to break, and the break only shows up in consuming apps:

- `react`, `react-dom` and `tailwindcss` are **peerDependencies**, also listed in devDependencies for local work. `vite.config.ts` derives `external` from `dependencies` and `peerDependencies`, so a new runtime dependency is excluded from the bundle automatically. Never bundle React into the package: it causes "invalid hook call" errors for consumers.
- CSS Modules are compiled at build time. Class names are `lab-ds-[name]__[local]_[hash]`, baked into the JS. All module CSS goes into the single `dist/components.css`, and the JS files don't import CSS.
- The build uses `preserveModules`, so each source file becomes one file in `dist/`. This keeps every component's `"use client"` directive, which Rolldown preserves on its own. Don't add a directive plugin, because it doubles the directive. Never put `"use client"` in `src/index.ts`, because Next.js Server Components import through it.
- Don't import `next/*`. The package has to work in any React 19 app.
- Types come from `vite-plugin-dts` using `tsconfig.build.json`, which leaves out tests and `src/test`. `src/css-modules.d.ts` types the `*.module.css` imports.
- Stay on TypeScript 6.0. TypeScript 7 (the native compiler) breaks `typescript-eslint` (which supports versions below 6.1) and `vite-plugin-dts`.

## Consumers

DSAI-adv (`~/Desktop/DSwithAI/DSAI-adv`) depends on `"@thananya/lab-ds": "file:../../labds-aim"`, with `install-links=true` in its `.npmrc`. npm therefore installs a **copy** of this package (only `files`, i.e. `dist/`), and its dependencies resolve from the app. A symlink would load this repo's own `node_modules/react` alongside the app's and break hooks ("invalid hook call").

A copy doesn't update itself. After changing anything here, run `npm run ds:update` in DSAI-adv: it runs `pnpm build` here, removes the old copy, and reinstalls. A plain `npm install` there keeps the stale copy. Restart DSAI-adv's dev server if it doesn't pick up the change.

## Not decided yet

Ask the user before choosing either of these: the release/versioning tool (e.g. Changesets) or the CI provider.
