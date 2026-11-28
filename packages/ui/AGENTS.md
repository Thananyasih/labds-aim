# AGENTS.md

Guidance for AI coding agents (Claude Code, Codex, Cursor, etc.) working in this repo.

## What this is

`@aimthyy/lab-ds` is the design system: tokens and components live here, and this repo is their single source of truth. It's published on the public npm registry (npmjs.com) under the MIT license. **Only the owner decides when to publish: never run `npm publish` or bump the version unless asked.** Versions are managed with Changesets: add a changeset (`npm run changeset`) in every PR that changes the package, and never edit `version` by hand. Pushes to `develop` build a beta snapshot tarball in CI; the owner publishes it with `--tag beta`. See `RELEASING.md` at the repo root. Its main consumers are Next.js (App Router) apps, but the package has no Next.js dependency and is built with Vite.

The first consumer is the DSAI-adv Next.js app (`~/Desktop/DSwithAI/DSAI-adv`). It installs this repo as a local `file:` dependency and has no component copies of its own; see "Consumers" below. Storybook lives in `apps/storybook`; see "Documentation and Storybook" below.

Stack: React 19 · TypeScript 6 · Base UI (`@base-ui/react`) · Tailwind CSS v4 · CSS Modules · `cn` · Vite 8 library mode · Vitest + Testing Library · ESLint + Prettier · pnpm 10.

## Commands

Run these from the repo root. pnpm is pinned in `packageManager` and is also a root devDependency, so `npm run <script>` from the root works without a global pnpm (Node 25+ no longer ships corepack). If `pnpm` isn't on PATH, use `npm run <script>` or `npx -y pnpm@10.18.0 <cmd>`. Install dependencies with pnpm only (`npx -y pnpm@10.18.0 install`), never `npm install`, which would ignore `pnpm-lock.yaml`.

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
| Storybook (dev, :6006) | `pnpm storybook`                                             |
| Build Storybook        | `pnpm build-storybook`                                       |

`prepublishOnly` runs typecheck, lint, test and build in that order.

## Architecture

- `src/components/<Name>/`: one PascalCase folder per component, holding `<Name>.tsx` (markup and semantic props only, no Tailwind classes), `<Name>.module.css` (all styling, written with `@apply`), `index.ts`, `<Name>.stories.tsx` and `<Name>.md` (the usage doc). Rules for the TSX and CSS are in "Component conventions" below; rules for the stories and doc are in "Documentation and Storybook".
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
- **Accessibility defaults (WCAG 2.2):**
  - Form controls and fields show their edge with `border-control-border` at rest (3:1 against the page, WCAG 1.4.11), not `border-transparent`. Focus uses `border-ring` (also 3:1) plus the `ring-ring/30` halo.
  - Every module with animations or transitions ends with a `@media (prefers-reduced-motion: reduce)` block that sets `animation: none !important; transition: none !important` on the animated classes.
  - Check new colour pairs against WCAG before adding tokens: 4.5:1 for text, 3:1 for control edges and focus indicators.
- **Starting from shadcn:** this repo has no `components.json`, so `shadcn add` doesn't install here. Read the registry source with `npx shadcn@latest view <name>` and port it into the folder layout above: classes into the module, `cva` variants into `data-*` selectors, imports of other components as relative paths (`../Button`).
- **New component checklist:** export it from `src/index.ts`, add `<Name>.stories.tsx` and `<Name>.md` (see "Documentation and Storybook"), then `pnpm build` and commit the updated `CATALOG.md`.

### Styles: three files, three jobs

- `src/styles/tokens.css`: the design tokens (`:root`, `.dark`, `@theme inline`, the `dark` custom variant and the base layer), copied from the app's `globals.css`. It ships **raw** and the consumer's Tailwind compiles it, so it must never `@import "tailwindcss"`. A new token needs a raw variable in both `:root` and `.dark`, plus an `@theme inline` mapping. This is the only copy of the tokens: consumer apps import them through `styles.css`.
- `src/styles/build.css`: **build-time only**. Every module does `@reference "../../styles/build.css"`. It pulls in Tailwind with `theme(inline)`, `tw-animate-css`, `shadcn/tailwind.css` (the `data-open:`/`data-closed:` variants) and the tokens. Because of `theme(inline)`, the compiled CSS contains literal values instead of `var(--spacing)` etc., so it only depends on our tokens, `--font-sans` and Tailwind's `--tw-*` internals.
- `src/styles/styles.css`: the **public stylesheet** (`@aimthyy/lab-ds/styles.css`). It imports `./tokens.css` and `./components.css`. Those resolve only in `dist/`, where `vite build` writes `components.css` and the build script copies the other two.

### Packaging rules

These are easy to break, and the break only shows up in consuming apps:

- `react`, `react-dom` and `tailwindcss` are **peerDependencies**, also listed in devDependencies for local work. `vite.config.ts` derives `external` from `dependencies` and `peerDependencies`, so a new runtime dependency is excluded from the bundle automatically. Never bundle React into the package: it causes "invalid hook call" errors for consumers.
- CSS Modules are compiled at build time. Class names are `lab-ds-[name]__[local]_[hash]`, baked into the JS. All module CSS goes into the single `dist/components.css`, and the JS files don't import CSS.
- The build uses `preserveModules`, so each source file becomes one file in `dist/`. This keeps every component's `"use client"` directive, which Rolldown preserves on its own. Don't add a directive plugin, because it doubles the directive. Never put `"use client"` in `src/index.ts`, because Next.js Server Components import through it.
- Don't import `next/*`. The package has to work in any React 19 app.
- Types come from `vite-plugin-dts` using `tsconfig.build.json`, which leaves out tests and `src/test`. `src/css-modules.d.ts` types the `*.module.css` imports.
- Stay on TypeScript 6.0. TypeScript 7 (the native compiler) breaks `typescript-eslint` (which supports versions below 6.1) and `vite-plugin-dts`.

## Documentation and Storybook

Each component's Docs page in Storybook is built from three sources by `apps/storybook/.storybook/DocsPage.tsx`:

| Docs page section | Comes from                                                                                  |
| ----------------- | ------------------------------------------------------------------------------------------- |
| Usage             | Generated: install, stylesheet, the import line and a Next.js note, read from `<Name>.tsx`. |
| Guidelines        | `<Name>.md`, rendered as-is.                                                                |
| Props, Stories    | `<Name>.stories.tsx` (Storybook autodocs).                                                  |

Storybook reads the `.md` and `.tsx` files straight from `packages/ui`, so there's one copy of each. Don't copy docs into `apps/storybook`.

### Rules for `<Name>.md`

- **Audience:** designers and AI agents building UI. Leave out implementation details (exports, data attributes, CSS utilities, file internals). Mark anything you're unsure about as `TODO:` instead of guessing.
- **Structure:** one `# Name` title, then `##` sections: Purpose (one line), When to use, When not to use, Props and variants (only ones that exist), Tokens used, Example. Optional sections (Anatomy, Writing guidance, Accessibility, Sources) go between them. The Docs page drops the `#` title and nests every `##` under its "Guidelines" heading, so don't add a second `#`.
- **Plain Markdown only:** tables, lists and fenced code. No MDX, JSX or raw HTML, except a `<!-- prettier-ignore -->` line directly before a `tsx` code block, so Prettier doesn't add a stray `;` before JSX.
- **Example:** copy it from a story. If the story changes, update the Example; if you change the Example, change the story too.
- **Install and import:** don't write install or import instructions in the `.md`. The Docs page's Usage section already shows them, generated from the code.

### When to update what

| You changed…                                         | Also update                                                                                                                                                                     |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A component's props, variants, sizes, states, tokens | `<Name>.md` (Props and variants, Tokens used) and `<Name>.stories.tsx` (controls, a story for the new option).                                                                  |
| `<Name>.md`                                          | Run `pnpm storybook` and check the component's Docs page renders the change (tables, lists, code). Then `pnpm format:check`.                                                    |
| The Example in `<Name>.md`                           | The story it came from, so both stay the same.                                                                                                                                  |
| A story used as an Example                           | The Example in `<Name>.md`.                                                                                                                                                     |
| A component's exports                                | Keep them in one `export { … }` and one `export type { … }` at the end of `<Name>.tsx`: the Usage section's import line is read from those. Then `pnpm build` for `CATALOG.md`. |
| The Docs page layout or sections                     | `apps/storybook/.storybook/DocsPage.tsx`, and this section of AGENTS.md.                                                                                                        |
| A new component                                      | Add `<Name>.stories.tsx` and `<Name>.md`. Its Docs page picks them up automatically; no Storybook config change.                                                                |

Before finishing, run `pnpm build-storybook` as well as the other checks.

### Writing stories

- Stories sit next to the component and use `@storybook/react-vite`. Title them `Components/<Name>`, matching the folder name, or the Docs page can't find the `.md` and source.
- Follow the existing pattern: Playground, variant/size stories, States with `play` tests, and a Dark mode story (`globals: { theme: "dark" }`). The theme comes from the `theme` global (the toolbar's Light/Dark switcher, default light). `apps/storybook/.storybook/CanvasTheme.tsx` applies it: in story view it sets `.dark` on `<html>`; on Docs pages it sets `.dark` only on that story's canvas, so one dark story can't turn the whole page dark. Don't wrap stories in your own `dark` class, and don't toggle `<html>` from a story. Every canvas uses the `--background` token with a dot grid (`preview.css`); don't set story backgrounds by hand.
- Use `satisfies Record<Variant, …>` lists so typecheck fails when a variant is added or removed without updating the stories.
- In `play` tests, check state (`data-open`, `aria-expanded`, `aria-checked`), not visibility. Popups fade in, and browsers pause animations and `requestAnimationFrame` in hidden tabs. Query portalled content (Dialog, Select, Tooltip) with `screen`, not `canvas`.
- Simulated key events don't trigger Base UI's focus-visible or arrow-to-select behaviour. Test those with hover or Space, and check real keyboard behaviour by hand.

## Branches and merging

`main` and `develop` are protected by GitHub rulesets, with no bypass for anyone, admins included. Never push to them directly, force-push or delete them. Work on a feature branch and open a pull request into `develop` (or into `main` for a release). A PR can merge only when:

- the **Check components** CI job (`.github/workflows/ci.yml`) has passed;
- the branch is up to date with its target;
- every review conversation is resolved.

## Consumers

DSAI-adv (`~/Desktop/DSwithAI/DSAI-adv`) depends on `"@aimthyy/lab-ds": "file:../../labds-aim/packages/ui"`, with `install-links=true` in its `.npmrc`. npm therefore installs a **copy** of this package (only `files`, i.e. `dist/`), and its dependencies resolve from the app. A symlink would load this repo's own `node_modules/react` alongside the app's and break hooks ("invalid hook call").

A copy doesn't update itself. After changing anything here, run `npm run ds:update` in DSAI-adv: it runs `pnpm build` here, removes the old copy, and reinstalls. A plain `npm install` there keeps the stale copy. Restart DSAI-adv's dev server if it doesn't pick up the change.

## Release tooling

Versioning uses Changesets and CI runs on GitHub Actions (`.github/workflows/ci.yml` and `beta-snapshot.yml`). Ask the user before changing either.
