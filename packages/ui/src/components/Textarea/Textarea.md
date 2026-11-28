# Textarea

## Purpose

A multi-line text field for longer answers, such as a message, description or comment.

## When to use

- For answers that may run over one line, such as feedback, a bio or a support message.
- When people need to see and edit everything they've written at once.

## When not to use

| Situation                                      | Use instead                                     |
| ---------------------------------------------- | ----------------------------------------------- |
| Short, single-line answers (name, email, code) | Input                                           |
| Choosing from a known set of options           | Select or RadioGroup                            |
| Rich text with formatting                      | TODO: no rich-text editor in the design system. |

## Props and variants

There are no visual variants and no size options. The field fills its container's width, starts at least 64px tall, and grows as people type instead of showing a scrollbar. People can drag its corner to make it taller.

| Prop                                | Values                   | Default | What it does                                                                             |
| ----------------------------------- | ------------------------ | ------- | ---------------------------------------------------------------------------------------- |
| `placeholder`                       | Text                     | –       | Hint text while empty. It isn't a label.                                                 |
| `defaultValue` / `value`            | Text                     | –       | Starting value, or a value the app controls.                                             |
| `rows`                              | Number                   | –       | TODO: the field grows with its content, so check how `rows` affects the starting height. |
| `disabled`                          | true / false             | false   | Dims to 50%. It can't be edited.                                                         |
| `readOnly`, `required`, `maxLength` | Standard                 | –       | Behave like any native text area. Avoid `maxLength`: it silently cuts off pasted text.   |
| `aria-invalid`                      | true / false             | false   | Shows the error state: a red border and ring.                                            |
| `aria-describedby`                  | Id of hint or error text | –       | Links hint or error text so screen readers read it.                                      |
| `className`                         | Extra styles             | –       | One-off overrides, such as a maximum height.                                             |

States: rest (soft filled background, no border), focus (focus-colour border and ring), error (red border and ring), disabled (50% opacity). Dark mode follows automatically.

TODO: there's no maximum height. Very long text keeps growing the field; set a max height with `className` if a layout needs one.

## Tokens used

| Token                | Where                                               |
| -------------------- | --------------------------------------------------- |
| `--input`            | Background (50% opacity).                           |
| `--muted-foreground` | Placeholder text.                                   |
| `--ring`             | Focus border and ring.                              |
| `--control-border`   | Border at rest (3:1 against the page, WCAG 1.4.11). |
| `--destructive`      | Error border and ring.                              |
| `--radius`           | Corners (1.8 × `--radius`).                         |

The same contrast caveats as Input apply (field background and placeholder in light mode); see Input.md.

## Example

From the "Invalid" story:

<!-- prettier-ignore -->
```tsx
<div className="grid gap-2">
  <Label htmlFor="textarea-invalid">Message</Label>
  <Textarea
    id="textarea-invalid"
    aria-invalid
    aria-describedby="textarea-invalid-hint"
  />
  <p id="textarea-invalid-hint" className="text-xs text-destructive">
    Enter a message.
  </p>
</div>
```
