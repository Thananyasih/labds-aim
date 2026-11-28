# Switch

## Purpose

A toggle for a setting that turns on or off straight away.

## When to use

- For settings that take effect immediately, without a Save button, such as "Airplane mode" or "Email notifications".

## When not to use

| Situation                                           | Use instead          |
| --------------------------------------------------- | -------------------- |
| A choice that only applies when a form is submitted | Checkbox             |
| Choosing one of several options                     | RadioGroup or Select |
| An action, such as "Delete"                         | Button               |

## Props and variants

There are no visual variants.

| Prop                                               | Values                       | Default   | What it does                                  |
| -------------------------------------------------- | ---------------------------- | --------- | --------------------------------------------- |
| `size`                                             | `default`, `sm`              | `default` | `default` is 44×20px; `sm` is 28×16px.        |
| `defaultChecked` / `checked` and `onCheckedChange` | true / false, plus a handler | false     | Starting state, or a state the app controls.  |
| `disabled`                                         | true / false                 | false     | Dims to 50%. It can't be changed.             |
| `name` / `value`                                   | Text                         | –         | What the form sends when on.                  |
| `aria-invalid`                                     | true / false                 | false     | Shows the error state: a red border and ring. |
| `className`                                        | Extra styles                 | –         | One-off overrides.                            |

States: off (soft filled track, thumb on the left), on (primary-colour track, thumb on the right), focus, disabled, invalid. Dark mode follows automatically.

Labelling: wrap the switch and its text in a Label. Write the label as the setting's name ("Airplane mode"), not as an instruction ("Turn on airplane mode"). Space toggles it from the keyboard. With `aria-invalid`, also show the error in text and link it with `aria-describedby`; red alone isn't enough.

## Tokens used

| Token                                  | Where                                               |
| -------------------------------------- | --------------------------------------------------- |
| `--input`                              | Off track (90% opacity).                            |
| `--primary`                            | On track.                                           |
| `--background`                         | Thumb in light mode.                                |
| `--foreground`, `--primary-foreground` | Thumb in dark mode (off and on).                    |
| `--ring`                               | Focus border and ring.                              |
| `--control-border`                     | Border at rest (3:1 against the page, WCAG 1.4.11). |
| `--destructive`                        | Error border and ring.                              |

## Example

From the "With Label" story:

<!-- prettier-ignore -->
```tsx
<Label>
  <Switch />
  Airplane mode
</Label>
```
