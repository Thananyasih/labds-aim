# Badge

## Purpose

A small, pill-shaped label that shows a status, category or count next to other content.

## When to use

- To tag an item with a short status or category, such as "New", "Done", "Pending" or "Failed".
- To add a short label beside a title, list row or card.
- As a small link to a filtered view or related page, such as a "Featured" tag. Use the link form described under Props.
- With a small icon before or after the text to reinforce the meaning.

TODO: which variant should represent which product status (e.g. success, pending, error). The stories pair Done with `default`, Pending with `secondary` and Failed with `destructive`, but no rule is documented.

## When not to use

- For actions such as "Save" or "Delete". Use Button instead.
- For long text. A badge is one line, it never wraps, and it's sized for one or two words.
- As the only way to show meaning through colour. Pair it with text or an icon.

TODO: guidance on maximum label length, and on using Badge for numeric counts. Neither appears in the stories.

## Props and variants

| Prop        | Values                                                            | Default       | What it does                                                                                                                                                              |
| ----------- | ----------------------------------------------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `variant`   | `default`, `secondary`, `destructive`, `outline`, `ghost`, `link` | `default`     | Visual style. See the variants table.                                                                                                                                     |
| `children`  | Text, optionally with one small icon before or after it           | –             | The badge content.                                                                                                                                                        |
| `render`    | Another element, e.g. a link                                      | A plain label | Shows the badge as a different element. Use it to make a badge a link. `default`, `secondary`, `destructive` and `outline` only change on hover when the badge is a link. |
| `className` | Extra styles                                                      | –             | Overrides the badge's look in one place, e.g. a smaller corner radius. Prefer a variant where one fits.                                                                   |

There is one size only, with no size prop.

| Variant       | Looks like                                             | Use for                                       |
| ------------- | ------------------------------------------------------ | --------------------------------------------- |
| `default`     | Filled with the primary (brand) colour                 | The main or most important label.             |
| `secondary`   | Filled with a soft neutral colour                      | Neutral, lower-emphasis labels.               |
| `destructive` | Light red tint with red text                           | Errors, failures and negative states.         |
| `outline`     | Transparent with a border                              | Quiet labels on busy backgrounds.             |
| `ghost`       | No fill or border. A soft background appears on hover. | The lowest emphasis. TODO: intended use case. |
| `link`        | Primary-coloured text, underlined on hover             | A badge that reads as an inline link.         |

States:

- **Focus:** a ring in the focus colour, when the badge is focusable (e.g. a link).
- **Invalid:** a destructive-coloured border and ring when marked invalid.
- **Dark mode:** follows automatically. `destructive` uses a stronger tint, and `ghost` uses a lighter hover.

## Tokens used

| Token                                   | Where                                                            |
| --------------------------------------- | ---------------------------------------------------------------- |
| `--primary`, `--primary-foreground`     | `default` fill and text. `link` text.                            |
| `--secondary`, `--secondary-foreground` | `secondary` fill and text.                                       |
| `--destructive`                         | `destructive` tint and text, and the invalid border and ring.    |
| `--border`, `--foreground`              | `outline` border and text.                                       |
| `--muted`, `--muted-foreground`         | Hover background and text for `outline` (as a link) and `ghost`. |
| `--ring`                                | Focus ring.                                                      |
| `--radius`                              | Corner radius (fully rounded: 2.2 × `--radius`).                 |

Each token has a light value and a dark value. Change the values in the token stylesheet, not per badge.

## Example

From the "With Icons" story:

<!-- prettier-ignore -->
```tsx
import { CheckIcon, ClockIcon, XIcon } from "lucide-react"
import { Badge } from "@thananyasih/lab-ds"

<div className="flex flex-wrap items-center gap-2">
  <Badge>
    <CheckIcon data-icon="inline-start" />
    Done
  </Badge>
  <Badge variant="secondary">
    <ClockIcon data-icon="inline-start" />
    Pending
  </Badge>
  <Badge variant="destructive">
    <XIcon data-icon="inline-start" />
    Failed
  </Badge>
</div>
```
