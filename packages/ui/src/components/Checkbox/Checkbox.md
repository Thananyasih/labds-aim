# Checkbox

## Purpose

A box people tick to turn a single option on or off, or to pick several options from a list.

## When to use

- For one on/off choice that takes effect when a form is submitted, such as "Accept terms and conditions".
- For choosing any number of options from a short list.

## When not to use

| Situation                                           | Use instead |
| --------------------------------------------------- | ----------- |
| A setting that applies immediately (no Save button) | Switch      |
| Choosing exactly one option from a list             | RadioGroup  |
| Choosing one option from a long list                | Select      |

## Props and variants

There are no visual variants and no size options. The box is 16px, with a larger invisible area around it that also responds to clicks.

| Prop                                               | Values                       | Default | What it does                                  |
| -------------------------------------------------- | ---------------------------- | ------- | --------------------------------------------- |
| `defaultChecked` / `checked` and `onCheckedChange` | true / false, plus a handler | false   | Starting state, or a state the app controls.  |
| `disabled`                                         | true / false                 | false   | Dims to 50%. It can't be changed.             |
| `required`                                         | true / false                 | false   | Must be ticked before the form submits.       |
| `name` / `value`                                   | Text                         | –       | What the form sends when ticked.              |
| `aria-invalid`                                     | true / false                 | false   | Shows the error state: a red border and ring. |
| `className`                                        | Extra styles                 | –       | One-off overrides.                            |

TODO: Base UI supports an "indeterminate" (partly ticked) state, but it has no distinct look or story here.

States: unticked (soft filled box), ticked (filled with the primary colour and a white tick), focus (focus-colour ring), disabled (50% opacity), invalid (red border and ring). Dark mode follows automatically.

Labelling: wrap the checkbox and its text in a Label, so clicking the text toggles it and screen readers announce the text. Space toggles it from the keyboard.

## Tokens used

| Token                               | Where                              |
| ----------------------------------- | ---------------------------------- |
| `--input`                           | Unticked background (90% opacity). |
| `--primary`, `--primary-foreground` | Ticked background and tick.        |
| `--ring`                            | Focus border and ring.             |
| `--destructive`                     | Error border and ring.             |

The corner radius is a fixed 5px, not a token.

## Example

From the "With Label" story:

<!-- prettier-ignore -->
```tsx
<Label>
  <Checkbox />
  Accept terms and conditions
</Label>
```
