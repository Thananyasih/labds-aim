# Card

## Purpose

A container that groups related content and actions about one subject, such as a plan, an invoice or a setting.

## When to use

- To show one item in a grid or list of similar items (plans, products, projects).
- To group a short form or a settings section so it reads as one unit.

## When not to use

| Situation                                                      | Use instead           |
| -------------------------------------------------------------- | --------------------- |
| An urgent message about the page or section                    | Alert                 |
| Content that needs the person's attention before they continue | Dialog or AlertDialog |
| Rows of data to compare                                        | Table                 |
| Just separating two blocks of text                             | Separator             |

## Anatomy

1. **Card:** the box.
2. **CardHeader:** holds the title, description and optional action.
3. **CardTitle** and **CardDescription:** the headline and a line of detail.
4. Optional **CardAction:** a control or badge in the header's top-right corner.
5. **CardContent:** the main content.
6. Optional **CardFooter:** buttons or a summary at the bottom.

An image as the card's first child goes edge to edge at the top. Give it `alt` text, or `alt=""` if it's only decoration.

## Props and variants

The card fills its container's width.

| Prop        | Values          | Default   | What it does                                   |
| ----------- | --------------- | --------- | ---------------------------------------------- |
| `size`      | `default`, `sm` | `default` | `sm` uses less padding (16px instead of 24px). |
| `className` | Extra styles    | –         | One-off overrides.                             |

CardTitle is a plain block by default. Make it a real heading with `render={<h3 />}` (or the level that fits the page), so screen reader users can jump between cards.

A clickable card: put one real link or button in it (usually on the title) instead of making the whole box clickable.

A divider under the header or above the footer: add `border-b` to CardHeader or `border-t` to CardFooter; the spacing adjusts to match.

## Tokens used

| Token                         | Where                                |
| ----------------------------- | ------------------------------------ |
| `--card`, `--card-foreground` | Background and text.                 |
| `--muted-foreground`          | Description text.                    |
| `--foreground`                | Thin outline (5%, 10% in dark mode). |
| `--border`                    | Optional header and footer dividers. |
| `--radius`                    | Corners (2.6 × `--radius`).          |

## Example

From the "WithAction" story:

<!-- prettier-ignore -->
```tsx
<Card>
  <CardHeader>
    <CardTitle render={<h3 />}>Invoice #1042</CardTitle>
    <CardDescription>Due 12 December</CardDescription>
    <CardAction>
      <Badge variant="secondary">Unpaid</Badge>
    </CardAction>
  </CardHeader>
  <CardContent>Total: 4,200 THB</CardContent>
</Card>
```
