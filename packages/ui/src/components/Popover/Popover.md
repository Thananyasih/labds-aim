# Popover

## Purpose

A small floating panel, opened by a button, that holds extra content or a short form next to what it relates to.

## When to use

- For quick settings or details related to one control (edit a size, pick filters).
- When the content is interactive, such as inputs or buttons.

## When not to use

| Situation                                       | Use instead     |
| ----------------------------------------------- | --------------- |
| A short text hint on hover                      | Tooltip         |
| A list of actions to choose from                | DropdownMenu    |
| A task that needs full attention or a long form | Dialog or Sheet |
| A confirmation before a destructive action      | AlertDialog     |

## Anatomy

1. **Popover:** wraps the trigger and the panel.
2. **PopoverTrigger:** the button that opens it (usually rendered as a Button).
3. **PopoverContent:** the floating panel.
4. Optional **PopoverHeader** with **PopoverTitle** and **PopoverDescription**.

## Props and variants

PopoverContent is 288px wide.

| Prop (PopoverContent) | Values                           | Default  | What it does                           |
| --------------------- | -------------------------------- | -------- | -------------------------------------- |
| `side`                | `top`, `right`, `bottom`, `left` | `bottom` | Which side of the trigger it opens on. |
| `align`               | `start`, `center`, `end`         | `center` | Alignment along that side.             |
| `sideOffset`          | Number (px)                      | 4        | Gap between trigger and panel.         |
| `className`           | Extra styles                     | –        | One-off overrides, such as width.      |

It flips to the other side when there isn't room. Escape or a click outside closes it. Add a **PopoverClose** button when the panel holds a form, so touch and screen reader users have a clear way out.

Give every popover a PopoverTitle (or an `aria-label` on PopoverContent); screen readers use it to name the panel. Open it on click, not on hover only: hover doesn't work on touch screens or from the keyboard.

## Tokens used

| Token                               | Where                                |
| ----------------------------------- | ------------------------------------ |
| `--popover`, `--popover-foreground` | Background and text.                 |
| `--muted-foreground`                | Description.                         |
| `--foreground`                      | Thin outline (5%, 10% in dark mode). |
| `--radius`                          | Corners (2.2 × `--radius`).          |

## Example

From the "Playground" story:

<!-- prettier-ignore -->
```tsx
<Popover>
  <PopoverTrigger render={<Button variant="outline" />}>
    Edit size
  </PopoverTrigger>
  <PopoverContent>
    <PopoverHeader>
      <PopoverTitle>Dimensions</PopoverTitle>
      <PopoverDescription>Set the width of the layer.</PopoverDescription>
    </PopoverHeader>
    <div className="grid gap-2">
      <Label htmlFor="popover-width">Width</Label>
      <Input id="popover-width" defaultValue="100%" />
    </div>
  </PopoverContent>
</Popover>
```
