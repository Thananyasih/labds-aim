# Input

## Purpose

A single-line field where people type a short answer, such as a name, email or password.

## When to use

- For short, single-line answers that can't be picked from a list, such as a name, email, phone number, URL or search term.
- When typing is quicker than a more complex control.
- For passwords, with the password type.
- For choosing a file to upload, with the file type.

## When not to use

| Situation                                  | Use instead                                                                                                                                       |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Long or multi-line answers                 | A text area. TODO: the design system has no Textarea yet.                                                                                         |
| Choosing from a known set of options       | A select or radio group. TODO: neither exists in the design system yet.                                                                           |
| Whole numbers, such as an amount or a code | The text type with a numeric keyboard hint (`inputmode="numeric"`), not the number type, which changes value on scroll and gives little feedback. |
| One-time codes or security answers         | The text type, not password.                                                                                                                      |
| Dates                                      | TODO: no guidance or date component yet.                                                                                                          |

## Props and variants

There are no visual variants and no size options. The field is 36px tall and fills the width of its container. Text is 16px on small screens and 14px from 768px wide.

| Prop                     | Values                                                                                   | Default | What it does                                                                                                     |
| ------------------------ | ---------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------- |
| `type`                   | `text`, `email`, `password`, `tel`, `search`, `number`, `file`, and other standard types | `text`  | Sets the keyboard, browser checks and how the value shows (e.g. hidden for password).                            |
| `placeholder`            | Text                                                                                     | –       | Hint text shown while the field is empty. It isn't a label. See guidance.                                        |
| `defaultValue` / `value` | Text                                                                                     | –       | Starting value, or a value the app controls.                                                                     |
| `disabled`               | true / false                                                                             | false   | Dims the field to 50%. It can't be focused or edited, and its value isn't sent with the form.                    |
| `readOnly`               | true / false                                                                             | false   | Can be focused and copied but not edited. TODO: read-only has no distinct look; it looks like an editable field. |
| `required`               | true / false                                                                             | false   | The browser requires a value before the form submits. Mark the field as required in its label too.               |
| `aria-invalid`           | true / false                                                                             | false   | Shows the error state: a red border and ring.                                                                    |
| `aria-describedby`       | The id of hint or error text                                                             | –       | Links hint or error text to the field so screen readers read it.                                                 |
| `autoComplete`           | e.g. `name`, `email`, `tel`, `new-password`, `current-password`                          | –       | Lets the browser fill in known details. Required by WCAG for fields about the person.                            |
| `className`              | Extra styles                                                                             | –       | One-off overrides, such as a fixed width.                                                                        |

States:

- **Rest:** soft filled background, no border.
- **Focus:** a border and a soft ring in the focus colour.
- **Error:** a red border and ring.
- **Disabled:** 50% opacity, not focusable.
- **Dark mode:** follows automatically.

## Writing and layout guidance

- **Label:** always pair the field with a visible Label above it. A placeholder is not a label. It disappears when people type, and not every screen reader reads it.
- **Placeholder:** avoid it, or use it only for a short example that adds to the label, such as "you@example.com". Guidelines disagree: GOV.UK and Atlassian say don't use placeholders, while Carbon and NN/g allow them as extra hints.
- **Hint text:** put it below the label or field and link it with `aria-describedby`. TODO: there's no Hint or Field component; the stories use a plain paragraph.
- **Width:** match the field to the expected answer length, e.g. narrower for a postcode. The field fills its container, so set the width on the container or with `className`.
- **Don't** block copy and paste, and avoid character limits that cut off pasted text.

### Errors

- Check a field when the person leaves it or submits the form, not while they're still typing.
- Only mark a field invalid after it has been checked, not when an empty form first loads.
- Show the message directly below the field, linked with `aria-describedby`. Say what's wrong and how to fix it, e.g. "Enter a valid email address". Avoid "Invalid" or "Oops".
- Don't rely on the red border alone. Always show error text, and consider an icon or an "Error:" prefix.
- Keep what the person typed when showing an error.
- After a failed submit, move focus to the first field with an error.
- TODO: there's no Error message component or error-summary pattern in the design system yet.

## Accessibility

Built in:

- Keyboard focusable, with a visible focus state.
- Clicking its Label focuses it, when the Label is linked with `htmlFor`.
- Text on the field passes contrast at 17.7:1 in light mode and 16.2:1 in dark mode.
- The 36px height is above the 24px minimum target size.

Gaps found against WCAG 2.2, measured from the token values:

- TODO: the field's background against the page is 1.12:1 in light mode and 1.17:1 in dark mode, with no border at rest. WCAG 1.4.11 asks for 3:1 when the boundary is what identifies the field. Decide whether a resting border is needed.
- TODO: placeholder text is 4.30:1 on the field in light mode, below the 4.5:1 required by WCAG 1.4.3. Dark mode passes at 6.53:1.
- TODO: the focus border is 2.59:1 against the page in light mode, below the 3:1 in WCAG 1.4.11. Dark mode passes at 4.11:1.
- The error border passes, at 4.76:1 in light mode and 6.83:1 in dark mode.

## Tokens used

| Token                | Where                                                                                                     |
| -------------------- | --------------------------------------------------------------------------------------------------------- |
| `--input`            | Field background (50% opacity).                                                                           |
| `--muted-foreground` | Placeholder text.                                                                                         |
| `--ring`             | Focus border and ring (ring at 30%).                                                                      |
| `--destructive`      | Error border and ring (ring at 20%, stronger in dark mode).                                               |
| `--foreground`       | Text of the file-picker button. Typed text inherits the surrounding text colour, normally `--foreground`. |
| `--radius`           | Corners (2.2 × `--radius`, fully rounded).                                                                |

## Example

From the "Invalid" story:

<!-- prettier-ignore -->
```tsx
<div className="grid gap-2">
  <Label htmlFor="input-email-invalid">Email</Label>
  <Input
    id="input-email-invalid"
    type="email"
    aria-invalid
    defaultValue="jane@"
    aria-describedby="input-email-hint"
  />
  <p id="input-email-hint" className="text-xs text-destructive">
    Enter a valid email address.
  </p>
</div>
```

## Sources

- W3C WAI forms tutorials: [labels](https://www.w3.org/WAI/tutorials/forms/labels/), [instructions](https://www.w3.org/WAI/tutorials/forms/instructions/), [notifications](https://www.w3.org/WAI/tutorials/forms/notifications/)
- WCAG 2.2: [1.3.5 Identify input purpose](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html), [1.4.3 Contrast (minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [1.4.11 Non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html), [2.5.8 Target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- MDN: [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input), [`aria-invalid`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-invalid)
- GOV.UK Design System: [Text input](https://design-system.service.gov.uk/components/text-input/), [Error message](https://design-system.service.gov.uk/components/error-message/), [Password input](https://design-system.service.gov.uk/components/password-input/)
- Nielsen Norman Group: [Placeholders](https://www.nngroup.com/articles/form-design-placeholders/), [Errors in forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/)
- [Carbon text input](https://carbondesignsystem.com/components/text-input/usage/), [Atlassian text field](https://atlassian.design/components/textfield/usage)

TODO: Material Design 3's text field guidelines couldn't be read during research.
