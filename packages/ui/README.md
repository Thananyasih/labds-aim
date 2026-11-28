# @thananyasih/lab-ds

A React design system with 25 accessible components, built on [Base UI](https://base-ui.com) primitives, styled in the shadcn/ui `base-luma` look, and themed with Tailwind CSS v4 tokens. Light and dark mode are included.

Works in any React 19 app. In Next.js App Router, components can be imported from Server Components; the interactive ones are already marked `"use client"`.

## Install

```bash
npm install @thananyasih/lab-ds
```

or `pnpm add @thananyasih/lab-ds`, or `yarn add @thananyasih/lab-ds`.

Peer dependencies, which your app provides: `react` 19, `react-dom` 19 and `tailwindcss` 4.

## Stylesheet setup

Once per app, in the CSS file that imports Tailwind (in Next.js, `app/globals.css`):

```css
@import "tailwindcss";
@import "@thananyasih/lab-ds/styles.css";

/* Let Tailwind find the few utility classes used inside the package (e.g. sr-only) */
@source "../node_modules/@thananyasih/lab-ds/dist";
```

Adjust the `@source` path so it's relative to that CSS file.

`styles.css` brings in:

- the design tokens: colours, radius and fonts for light (`:root`) and dark (`.dark`);
- the semantic Tailwind utilities built from them, such as `bg-primary`, `text-muted-foreground` and `rounded-4xl`;
- the compiled styles of every component.

To theme your own UI with the tokens but not load the component styles, import `@thananyasih/lab-ds/tokens.css` instead.

**Font:** components use `var(--font-sans)`. Define it, for example with `next/font`:

```tsx
// app/layout.tsx
import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}
```

**Dark mode:** add the `dark` class to an ancestor, usually `<html>` (for example with `next-themes` and `attribute="class"`).

## Example

```tsx
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
} from "@thananyasih/lab-ds"

export function EditProfile() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Edit profile
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Changes are saved when you press Save.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" defaultValue="Mali" />
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <Button>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
```

- **Compose with `render`, not `asChild`.** Base UI parts take a `render` prop to swap the element, as `DialogTrigger` does above.
- **Override with `className`.** Tailwind utilities passed through `className` win over a component's own styles.
- **Types are exported alongside each component**, e.g. `import type { ButtonProps, ButtonVariant } from "@thananyasih/lab-ds"`.
- **Import from the package root only**, never from files inside `dist/`.

## Components

Accordion, Alert, AlertDialog, Avatar, Badge, Button, Card, Checkbox, Dialog, DropdownMenu, Input, Label, Popover, Progress, RadioGroup, Select, Separator, Sheet, Skeleton, Slider, Switch, Table, Tabs, Textarea, Tooltip.

Each component has a usage guide (purpose, when to use, props and variants, tokens, accessibility notes and an example) in the package at `dist/docs/<Name>.md`. The full list of exports, types, entry points and tokens is in `dist/README.md`, with a machine-readable copy in `dist/manifest.json`.

## Accessibility

Components follow the WAI-ARIA Authoring Practices through Base UI (roles, keyboard support, focus management). Colour tokens meet WCAG 2.2 AA contrast, and animations stop when the operating system's "reduce motion" setting is on. Each usage guide covers labelling and other things your app is responsible for.

## License

MIT
