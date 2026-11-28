# Button

Triggers an action. Built on [Base UI Button](https://base-ui.com/react/components/button) and renders a `<button>` by default.

```tsx
import { Button } from "@thananyasih/lab-ds"
```

Not a client component (no `"use client"`), so you can render it directly from a Next.js Server Component. Event handlers like `onClick` still need a Client Component.

## Props

| Prop                    | Type                                             | Default     | Description                                                                                                                             |
| ----------------------- | ------------------------------------------------ | ----------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`               | `ButtonVariant`                                  | `"default"` | Visual style. Rendered as `data-variant`.                                                                                               |
| `size`                  | `ButtonSize`                                     | `"default"` | Height, padding and icon size. Rendered as `data-size`.                                                                                 |
| `className`             | `string`                                         | –           | Extra classes, merged with `cn`. Tailwind utilities here override the component's styles. Base UI's function form isn't supported here. |
| `render`                | `ReactElement \| (props, state) => ReactElement` | –           | Render another element (e.g. a link) with the button's props and styles. See [Render as a link](#render-as-a-link).                     |
| `nativeButton`          | `boolean`                                        | `true`      | Set to `false` when `render` returns something other than a `<button>`.                                                                 |
| `disabled`              | `boolean`                                        | `false`     | Disables interaction and dims the button.                                                                                               |
| `focusableWhenDisabled` | `boolean`                                        | `false`     | Keeps the button in the tab order while disabled.                                                                                       |

All other native `<button>` attributes (`type`, `onClick`, `aria-*`, …) are passed through.

Types `ButtonProps`, `ButtonVariant` and `ButtonSize` are exported from the package.

## Variants

| `variant`     | Use for                                      |
| ------------- | -------------------------------------------- |
| `default`     | The primary action (`bg-primary`).           |
| `secondary`   | Secondary actions.                           |
| `outline`     | Low-emphasis actions with a border.          |
| `ghost`       | Toolbar and icon actions, no background.     |
| `destructive` | Deleting or other irreversible actions.      |
| `link`        | An action that should look like a text link. |

```tsx
<Button>Save</Button>
<Button variant="outline">Cancel</Button>
<Button variant="destructive">Delete</Button>
```

## Sizes

| `size`    | Height | Notes     |
| --------- | ------ | --------- |
| `xs`      | 24px   | Text `xs` |
| `sm`      | 32px   |           |
| `default` | 36px   |           |
| `lg`      | 40px   |           |
| `icon-xs` | 24×24  | Icon-only |
| `icon-sm` | 32×32  | Icon-only |
| `icon`    | 36×36  | Icon-only |
| `icon-lg` | 40×40  | Icon-only |

## Icons

Put an SVG icon (e.g. from `lucide-react`) inside the button. Icons are sized automatically (16px, or 12px for `xs` and `icon-xs`) unless they already have a `size-*` class.

Mark the icon's position with `data-icon` so the padding on that side is tightened:

```tsx
import { ArrowRightIcon, PlusIcon } from "lucide-react"

<Button><PlusIcon data-icon="inline-start" />Add</Button>
<Button>Next<ArrowRightIcon data-icon="inline-end" /></Button>
```

Icon-only buttons need an accessible name:

```tsx
<Button size="icon-sm" variant="ghost" aria-label="Add">
  <PlusIcon />
</Button>
```

## Render as a link

Use `render` (not `asChild`). Set `nativeButton={false}` when the rendered element is not a `<button>`:

```tsx
import Link from "next/link"

;<Button nativeButton={false} render={<Link href="/docs" />}>
  Docs
</Button>
```

## Composition

Other Base UI triggers take a `Button` through their own `render` prop:

```tsx
<DialogTrigger render={<Button variant="outline" />}>Open</DialogTrigger>
```

## States

| State    | How to trigger                           | Effect                                                          |
| -------- | ---------------------------------------- | --------------------------------------------------------------- |
| Hover    | –                                        | Background shifts per variant.                                  |
| Focus    | Keyboard focus                           | 3px `ring` focus ring.                                          |
| Active   | Pressing                                 | Moves down 1px (not on buttons with `aria-haspopup`).           |
| Disabled | `disabled`                               | 50% opacity, no pointer events.                                 |
| Invalid  | `aria-invalid`                           | `destructive` border and ring.                                  |
| Expanded | `aria-expanded` (set by menus, popovers) | `outline`, `secondary` and `ghost` keep their hover background. |

Dark mode (a `dark` class on an ancestor) adjusts `outline`, `ghost`, `destructive` and the invalid state.

## Styling

- Styles live in `Button.module.css`, inside `@layer components`, so any Tailwind utility passed through `className` wins: `<Button className="w-full">`.
- Use semantic tokens (`bg-primary`, `text-muted-foreground`) when overriding, so light and dark themes keep working.
- Target the element with `[data-slot="button"]`, and a variant or size with `[data-variant="…"]` / `[data-size="…"]`.

## Files

| File                | Contents                               |
| ------------------- | -------------------------------------- |
| `Button.tsx`        | Markup and props. No Tailwind classes. |
| `Button.module.css` | All styling, written with `@apply`.    |
| `Button.test.tsx`   | Vitest + Testing Library tests.        |
| `index.ts`          | Re-exports `Button.tsx`.               |
