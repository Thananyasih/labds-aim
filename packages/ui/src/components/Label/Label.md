# Label

## Purpose

The visible name of a form field, which tells people what to enter and gives the field its name for screen readers.

## When to use

- For every Input and other form field. Each field needs its own visible label.
- To name a field even when a placeholder or hint is also shown. Neither of those replaces the label.

## When not to use

| Situation                                                                | Use instead                                                                                                                     |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| Naming a group of related fields, such as an address or a set of options | A group heading for the whole set (a fieldset legend). TODO: the design system has no Fieldset component or group guidance yet. |
| Instructions, format examples or help text                               | Hint text below the label, linked to the field. TODO: no Hint component yet.                                                    |
| Error messages                                                           | Error text below the field. TODO: no Error message component yet.                                                               |
| Headings or general text that isn't tied to a field                      | Regular text or a heading.                                                                                                      |

## Props and variants

There are no visual variants and no size options. Label text is 14px, medium weight. Any extra element, such as an icon, sits in a row beside the text.

| Prop        | Values                                              | Default | What it does                                                                                                                                |
| ----------- | --------------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `htmlFor`   | The id of the field                                 | –       | Links the label to its field. Clicking the label then focuses the field, and screen readers announce the field by this name. Always set it. |
| `children`  | Text, optionally with a small icon or extra element | –       | The label text. Extra elements sit in a row with a small gap.                                                                               |
| `className` | Extra styles                                        | –       | One-off overrides.                                                                                                                          |

TODO: there's no `required` or `optional` prop. Decide how required and optional fields are marked.

States:

- **Disabled:** the label dims to 50% when its field is disabled. This only happens when the field comes before the label in the page and is set up as its "peer", or when both sit in a container marked as disabled. The "Disabled Peer" and "Disabled Group" stories show both set-ups. In the "Disabled Peer" story the label still appears above the field, because the order is reversed visually. TODO: a disabled field doesn't dim its label in the plain layout (label first in the page, field second) unless one of those set-ups is used.
- **Dark mode:** follows automatically.

## Writing and layout guidance

- **Placement:** above the field. This is the most widely recommended placement and works best on narrow screens. A label to the left can work for short forms if it sits close to its own field.
- **Wording:** short, in sentence case, e.g. "Email" or "Full name". Leave out the colon at the end. GOV.UK and Carbon say no colon, though W3C and MDN examples use one.
- **Format help:** short format hints can go inside the label, e.g. "Expiry date (MM/YYYY)". Longer help belongs in hint text.
- **Required and optional fields:** mark them in the label text. Guidelines differ:
  - NN/g: mark every required field, e.g. with an asterisk in a clear colour.
  - Carbon: mark only the minority, "(optional)" when most fields are required.
  - W3C: explain the convention before the form.

  TODO: choose one convention for this design system.

- **Hidden labels:** if a label truly can't be visible (e.g. a search box beside a Search button), keep it in the page for screen readers and hide it visually. Don't remove it.

## Accessibility

- Always link the label to its field with `htmlFor` and a matching field id. This is what gives the field its name.
- Keep the visible label text at the start of the field's accessible name, so voice users can say what they see.
- Clicking the label focuses the field, which gives a bigger click target.
- Label text passes contrast at 19.75:1 in light mode and 18.92:1 in dark mode, measured with `--foreground` on `--background`. The disabled (50%) state is exempt from contrast rules.
- Label text can't be selected, so it can't be highlighted for copying.

## Tokens used

Label sets no colour of its own. It uses the surrounding text colour, normally `--foreground`, and the body font (`--font-sans`).

## Example

From the "With Input" story:

<!-- prettier-ignore -->
```tsx
<div className="grid w-80 gap-2">
  <Label htmlFor="label-email">Email</Label>
  <Input id="label-email" type="email" placeholder="you@example.com" />
</div>
```

## Sources

- W3C WAI forms tutorials: [labels](https://www.w3.org/WAI/tutorials/forms/labels/), [instructions](https://www.w3.org/WAI/tutorials/forms/instructions/)
- WCAG 2.2: [2.5.3 Label in name](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html), [3.3.2 Labels or instructions](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html), [1.4.3 Contrast (minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- MDN: [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input)
- GOV.UK Design System: [Text input](https://design-system.service.gov.uk/components/text-input/)
- Nielsen Norman Group: [Required fields](https://www.nngroup.com/articles/required-fields/), [Placeholders](https://www.nngroup.com/articles/form-design-placeholders/), [White space in forms](https://www.nngroup.com/articles/form-design-white-space/)
- [Carbon text input](https://carbondesignsystem.com/components/text-input/usage/), [Atlassian text field](https://atlassian.design/components/textfield/usage)

TODO: fieldset and legend guidance wasn't researched; see the [W3C grouping tutorial](https://www.w3.org/WAI/tutorials/forms/grouping/).
