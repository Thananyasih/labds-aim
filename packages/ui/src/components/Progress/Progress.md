# Progress

## Purpose

A bar that shows how much of a task is done, such as an upload or a setup checklist.

## When to use

- For tasks where you know how far along they are (a percentage).
- When the amount is unknown but work is happening, use `value={null}`.

## When not to use

| Situation                                     | Use instead |
| --------------------------------------------- | ----------- |
| Content that is loading and has a known shape | Skeleton    |
| Letting people choose a value                 | Slider      |

## Anatomy

1. **Progress:** the wrapper; the bar is added automatically.
2. Optional **ProgressLabel:** what the progress is for, at the top left.
3. Optional **ProgressValue:** the percentage, at the top right.

## Props and variants

The bar fills its container's width.

| Prop         | Values           | Default | What it does                            |
| ------------ | ---------------- | ------- | --------------------------------------- |
| `value`      | 0–100, or `null` | –       | How much is done. `null` means unknown. |
| `min`, `max` | Numbers          | 0, 100  | The range of `value`.                   |
| `className`  | Extra styles     | –       | One-off overrides.                      |

Without a ProgressLabel, give the bar an `aria-label` so screen readers can say what it's for. With `value={null}`, a short bar slides across the track (it stays still when the device asks for reduced motion). Use `getAriaValueText` when the number needs words, e.g. "3 of 10 files".

## Tokens used

| Token                | Where        |
| -------------------- | ------------ |
| `--muted`            | Track.       |
| `--primary`          | Filled part. |
| `--muted-foreground` | Value text.  |

## Example

From the "Playground" story:

<!-- prettier-ignore -->
```tsx
<Progress value={60}>
  <ProgressLabel>Uploading</ProgressLabel>
  <ProgressValue />
</Progress>
```
