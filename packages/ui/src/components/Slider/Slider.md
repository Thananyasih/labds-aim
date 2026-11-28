# Slider

## Purpose

A control for picking a number, or a range between two numbers, by dragging a thumb along a track.

## When to use

- When an approximate value is fine and seeing it on a scale helps (volume, brightness, a price range).
- With two thumbs for a minimum and maximum.

## When not to use

| Situation                            | Use instead          |
| ------------------------------------ | -------------------- |
| An exact number must be typed        | Input                |
| Showing progress people can't change | Progress             |
| Choosing among a few named options   | RadioGroup or Select |

## Props and variants

The slider fills its container's width (or height, when vertical).

| Prop           | Values                   | Default      | What it does                                           |
| -------------- | ------------------------ | ------------ | ------------------------------------------------------ |
| `defaultValue` | A number or two numbers  | –            | Starting value. Two numbers show two thumbs (a range). |
| `value`        | A number or two numbers  | –            | The value, when the page controls it.                  |
| `min`, `max`   | Numbers                  | 0, 100       | The ends of the track.                                 |
| `step`         | Number                   | 1            | How much one arrow-key press changes the value.        |
| `orientation`  | `horizontal`, `vertical` | `horizontal` | A vertical slider needs a parent with a height.        |
| `disabled`     | `true`, `false`          | `false`      | Fades the slider and blocks changes.                   |
| `className`    | Extra styles             | –            | One-off overrides.                                     |

With no `value` or `defaultValue`, the slider shows one thumb at `min`. Name a range's thumbs with `getAriaLabel` (e.g. "Minimum price", "Maximum price"), and use `getAriaValueText` for values with units.

Label it: give the slider an `aria-label` or a visible label, and show the current value as text when the exact number matters.

## Tokens used

| Token       | Where                                     |
| ----------- | ----------------------------------------- |
| `--input`   | Track (90% opacity).                      |
| `--primary` | Filled range.                             |
| `--ring`    | Thumb hover and focus ring (30% opacity). |

The thumb is white with a light shadow in both themes.

## Example

From the "Range" story:

<!-- prettier-ignore -->
```tsx
<Slider
  defaultValue={[20, 80]}
  getAriaLabel={(index) => (index === 0 ? "Minimum price" : "Maximum price")}
  getAriaValueText={(formatted) => `${formatted} THB`}
/>
```
