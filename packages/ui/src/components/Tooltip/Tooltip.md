# Tooltip

## Purpose

A small label that appears when people hover over or focus an element, to name or briefly explain it.

## When to use

- To name an icon-only button, such as "Add to library" on a + button.
- To add a short, non-essential hint, such as a keyboard shortcut.

## When not to use

| Situation                                          | Use instead                                                                    |
| -------------------------------------------------- | ------------------------------------------------------------------------------ |
| Information people must see to complete a task     | Show it on the page, e.g. hint text.                                           |
| Interactive content (links, buttons)               | Popover                                                                        |
| Long explanations                                  | Hint text or a help page.                                                      |
| Elements that can't be focused, such as plain text | Make the explanation visible instead. Keyboard and touch users can't reach it. |
| Error messages                                     | Error text below the field.                                                    |

## Anatomy

1. **TooltipProvider:** wraps a page or section and shares the opening delay between tooltips.
2. **Tooltip:** one tooltip.
3. **TooltipTrigger:** the element it describes, usually a Button.
4. **TooltipContent:** the label, with a small arrow.

## Props and variants

There are no visual variants. The tooltip is inverted (dark on light pages, light on dark pages) and at most 320px wide.

**TooltipProvider:** `delay` (how long before it opens on hover, default 400ms, so tooltips don't flash as the pointer crosses the page).

**Tooltip:** `defaultOpen` / `open` and `onOpenChange`.

**TooltipContent**

| Prop                         | Values                           | Default  | What it does                                                          |
| ---------------------------- | -------------------------------- | -------- | --------------------------------------------------------------------- |
| `side`                       | `top`, `right`, `bottom`, `left` | `top`    | Which side of the trigger it appears on. It flips if there's no room. |
| `align`                      | `start`, `center`, `end`         | `center` | Alignment along that side.                                            |
| `sideOffset` / `alignOffset` | Pixels                           | 4 / 0    | Fine-tunes the position.                                              |

Behaviour: opens on hover and on keyboard focus; Escape or moving away closes it.

Writing: a few words, no full stop for a name ("Add to library"). The trigger's own accessible name (e.g. `aria-label`) should say the same thing, because screen readers may not read the tooltip.

Tooltips don't open on touch screens, and some screen readers skip them, so never put needed information only in a tooltip. For an info icon that explains something, use a Popover. Don't put a tooltip on a disabled button: it can't be focused, so keyboard users never see it; show the reason on the page instead.

## Tokens used

| Token          | Where                       |
| -------------- | --------------------------- |
| `--foreground` | Background and arrow.       |
| `--background` | Text.                       |
| `--radius`     | Corners (1.4 × `--radius`). |

## Example

From the stories' shared setup (the "Playground" story):

<!-- prettier-ignore -->
```tsx
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger
      render={<Button variant="outline" size="icon" aria-label="Add" />}
    >
      <PlusIcon />
    </TooltipTrigger>
    <TooltipContent>Add to library</TooltipContent>
  </Tooltip>
</TooltipProvider>
```
