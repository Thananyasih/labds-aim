# Separator

## Purpose

A thin line that divides content into groups, horizontally or vertically.

## When to use

- Between sections of a panel, menu or settings page.
- Between inline items, such as links in a footer (vertical).

## When not to use

| Situation                            | Use instead                          |
| ------------------------------------ | ------------------------------------ |
| Dividing items inside a DropdownMenu | DropdownMenu's own separator.        |
| Grouping content into a box          | Card                                 |
| Adding space only                    | Spacing (margin or gap), not a line. |

## Props and variants

| Prop          | Values                   | Default      | What it does                                                        |
| ------------- | ------------------------ | ------------ | ------------------------------------------------------------------- |
| `orientation` | `horizontal`, `vertical` | `horizontal` | `horizontal` fills the width. `vertical` fills the parent's height. |
| `className`   | Extra styles             | –            | One-off overrides, such as margin.                                  |

A vertical separator needs a parent with a height, such as a flex row.

Screen readers announce it as a separator. TODO: there's no option to hide a purely decorative line from them.

## Tokens used

| Token      | Where       |
| ---------- | ----------- |
| `--border` | Line colour |

## Example

From the "Vertical" story:

<!-- prettier-ignore -->
```tsx
<div className="flex h-5 items-center gap-4 text-sm">
  <span>Docs</span>
  <Separator orientation="vertical" />
  <span>Blog</span>
  <Separator orientation="vertical" />
  <span>Support</span>
</div>
```
