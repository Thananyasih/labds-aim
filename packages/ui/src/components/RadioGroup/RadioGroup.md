# RadioGroup

## Purpose

A set of round options where people choose exactly one.

## When to use

- For choosing one option from a short list (about 2–6) where seeing every option at once helps.
- When the options are mutually exclusive, such as a delivery speed or a plan.

## When not to use

| Situation                       | Use instead        |
| ------------------------------- | ------------------ |
| People can pick several options | Checkbox           |
| A long list of options          | Select             |
| A single on/off setting         | Switch or Checkbox |

## Props and variants

There are no visual variants and no size options. Each radio is 16px, with a larger invisible click area. Options stack vertically with a 12px gap.

**RadioGroup (the set)**

| Prop                                         | Values                    | Default | What it does                                   |
| -------------------------------------------- | ------------------------- | ------- | ---------------------------------------------- |
| `defaultValue` / `value` and `onValueChange` | The chosen option's value | –       | Starting choice, or a choice the app controls. |
| `disabled`                                   | true / false              | false   | Disables every option.                         |
| `required`                                   | true / false              | false   | A choice is needed before the form submits.    |
| `name`                                       | Text                      | –       | The field name sent with the form.             |
| `aria-label` / `aria-labelledby`             | Text or an id             | –       | The group's name. Every group needs one.       |

**RadioGroupItem (one option)**

| Prop           | Values       | Default | What it does                                  |
| -------------- | ------------ | ------- | --------------------------------------------- |
| `value`        | Text         | –       | Identifies the option. Required.              |
| `disabled`     | true / false | false   | Disables this option only.                    |
| `aria-invalid` | true / false | false   | Shows the error state: a red border and ring. |

States: unselected (soft filled circle), selected (primary colour with a white dot), focus, disabled (50% opacity), invalid. Dark mode follows automatically.

Keyboard: Tab moves into the group on the selected option; arrow keys move to and select the next option.

Labelling: wrap each item and its text in a Label. Name the group from a visible heading with `aria-labelledby`; use `aria-label` only when there is no visible heading. For an error, set `aria-invalid` on the group and show the error in text, linked with `aria-describedby`.

## Tokens used

| Token                               | Where                                               |
| ----------------------------------- | --------------------------------------------------- |
| `--input`                           | Unselected background (90% opacity).                |
| `--primary`, `--primary-foreground` | Selected background and dot.                        |
| `--ring`                            | Focus border and ring.                              |
| `--control-border`                  | Border at rest (3:1 against the page, WCAG 1.4.11). |
| `--destructive`                     | Error border and ring.                              |

## Example

From the stories' shared setup (the "Playground" story):

<!-- prettier-ignore -->
```tsx
<RadioGroup defaultValue="comfortable" aria-label="Density">
  <Label>
    <RadioGroupItem value="default" />
    Default
  </Label>
  <Label>
    <RadioGroupItem value="comfortable" />
    Comfortable
  </Label>
  <Label>
    <RadioGroupItem value="compact" />
    Compact
  </Label>
</RadioGroup>
```
