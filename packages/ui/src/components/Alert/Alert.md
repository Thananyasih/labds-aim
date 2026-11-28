# Alert

## Purpose

A box in the page that draws attention to an important message, such as a warning, an error or a notice.

## When to use

- For messages about the whole page or section, such as "Your trial ends in 3 days" or "Payment failed".
- When the message should stay visible until the situation changes.

## When not to use

| Situation                                      | Use instead                   |
| ---------------------------------------------- | ----------------------------- |
| An error about one form field                  | Error text below that field.  |
| A short confirmation that disappears by itself | TODO: no Toast component yet. |
| A decision people must make before continuing  | Dialog                        |
| A status label on an item                      | Badge                         |

## Anatomy

1. **Alert:** the box.
2. Optional icon as the first child; the text moves into a second column beside it.
3. **AlertTitle:** a short headline.
4. **AlertDescription:** more detail.
5. Optional **AlertAction:** a control in the top-right corner, such as a Button.

## Props and variants

The alert fills its container's width.

| Prop        | Values                   | Default   | What it does                                                         |
| ----------- | ------------------------ | --------- | -------------------------------------------------------------------- |
| `variant`   | `default`, `destructive` | `default` | `default`: neutral card colours. `destructive`: red text for errors. |
| `className` | Extra styles             | –         | One-off overrides.                                                   |

Screen readers announce an Alert as soon as it appears (it has the alert role by default). For a message that shouldn't interrupt, such as a notice already on the page when it loads, set `role="status"`.

TODO: only two variants exist. There are no success, warning or info colours yet.

Writing: title says what happened ("Payment failed"); description says what to do ("Check its details and try again"). Don't rely on red alone: give destructive alerts an icon and a title that names the problem.

## Tokens used

| Token                         | Where                                         |
| ----------------------------- | --------------------------------------------- |
| `--card`, `--card-foreground` | Background and text.                          |
| `--border`                    | Border.                                       |
| `--muted-foreground`          | Description text (`default`).                 |
| `--destructive`               | Text and description (90%) for `destructive`. |
| `--foreground`                | Link hover colour in the text.                |
| `--radius`                    | Corners (1.8 × `--radius`).                   |

## Example

From the "Destructive" story:

<!-- prettier-ignore -->
```tsx
<Alert variant="destructive">
  <AlertCircleIcon />
  <AlertTitle>Payment failed</AlertTitle>
  <AlertDescription>
    We couldn&apos;t charge your card. Check its details and try again.
  </AlertDescription>
</Alert>
```
