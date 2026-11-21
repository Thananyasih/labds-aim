# @thananya/lab-ds

React + TypeScript design system built on shadcn/ui (`base-luma` style), Base UI primitives and Tailwind CSS v4.

Components: `Badge`, `Button`, `Dialog` (+ parts), `Input`, `Label`, and the `cn` helper.

## Install

```bash
pnpm add @thananya/lab-ds
```

Peer dependencies: `react` 19, `react-dom` 19, `tailwindcss` 4.

## Setup

In your app's main CSS file (the one that imports Tailwind), e.g. `app/globals.css` in Next.js:

```css
@import "tailwindcss";
@import "@thananya/lab-ds/styles.css";

/* Let Tailwind find the few utility classes used inside the package (e.g. sr-only) */
@source "../node_modules/@thananya/lab-ds/dist";
```

Adjust the `@source` path so it is relative to that CSS file.

`styles.css` gives you the design tokens (`:root` / `.dark`), the semantic Tailwind utilities (`bg-primary`, `text-muted-foreground`, `rounded-4xl`, …) and the components' styles.

Fonts: the components use `var(--font-sans)`. Define it, e.g. with `next/font` (`Inter({ variable: "--font-sans" })` on `<html>`).

## Usage

```tsx
import { Button } from "@thananya/lab-ds"

export function Example() {
  return <Button variant="outline">Click me</Button>
}
```

Compose with Base UI's `render` prop (not `asChild`):

```tsx
<DialogTrigger render={<Button variant="outline" />}>Open</DialogTrigger>
```

Pass Tailwind utilities through `className` to override a component's styles.

Dark mode: add the `dark` class to an ancestor element (usually `<html>`, e.g. with `next-themes` `attribute="class"`).
