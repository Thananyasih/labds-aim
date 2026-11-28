# Skeleton

## Purpose

A pulsing grey shape that stands in for content while it loads.

## When to use

- When content takes a moment to load and you know roughly its shape (a profile row, a card, a paragraph).
- To keep the layout from jumping when the real content arrives.

## When not to use

| Situation                                   | Use instead                     |
| ------------------------------------------- | ------------------------------- |
| A task with a known amount done (an upload) | Progress                        |
| A button waiting for its action to finish   | TODO: no Spinner component yet. |
| Content that loads instantly                | Nothing; show content.          |

## Props and variants

The Skeleton has no size or shape of its own. Set them with `className`, matching the content it replaces.

| Prop        | Values       | Default | What it does                                               |
| ----------- | ------------ | ------- | ---------------------------------------------------------- |
| `className` | Extra styles | –       | Size and shape, e.g. `h-4 w-48` or `size-12 rounded-full`. |

Shapes to match: text lines (`h-4`, varied widths), avatars (`rounded-full`), images (`rounded-3xl`).

Screen readers skip the Skeleton itself (it's hidden from them). Put `aria-busy="true"` on the region that will hold the content, and remove it when the content arrives.

## Tokens used

| Token      | Where                               |
| ---------- | ----------------------------------- |
| `--muted`  | Shape colour.                       |
| `--radius` | Default corners (1.8 × `--radius`). |

## Example

From the "ProfileRow" story:

<!-- prettier-ignore -->
```tsx
<div aria-busy="true" className="flex items-center gap-4">
  <Skeleton className="size-12 rounded-full" />
  <div className="grid gap-2">
    <Skeleton className="h-4 w-48" />
    <Skeleton className="h-4 w-32" />
  </div>
</div>
```
