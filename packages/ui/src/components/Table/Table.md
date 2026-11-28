# Table

## Purpose

Rows and columns for comparing structured data, such as invoices, users or orders.

## When to use

- When people compare values across several items and columns.
- When rows have the same set of fields.

## When not to use

| Situation                               | Use instead                                                  |
| --------------------------------------- | ------------------------------------------------------------ |
| A few items with mixed content          | Cards or a list                                              |
| Page layout                             | Grid or flex layout                                          |
| Sorting, filtering or paging large data | TODO: no data-table component yet; Table only displays rows. |

## Anatomy

1. **Table:** the table; it scrolls sideways when wider than its container.
2. **TableHeader** with a **TableRow** of **TableHead** cells.
3. **TableBody** with **TableRow**s of **TableCell**s.
4. Optional **TableFooter:** totals, on a light grey background.
5. Optional **TableCaption:** a short description below the table. Screen readers use it as the table's name.

## Props and variants

There are no variants. Rows are highlighted on hover.

| Prop / attribute              | Values       | What it does                                                            |
| ----------------------------- | ------------ | ----------------------------------------------------------------------- |
| `data-state="selected"` (Row) | `selected`   | Highlights a selected row. Also set `aria-selected="true"`.             |
| `scope` (TableHead)           | `col`, `row` | `col` by default. Use `row` when the first cell of a row is its header. |
| `className`                   | Extra styles | One-off overrides, e.g. `text-right` for numbers.                       |

Right-align numbers so they line up. Cells don't wrap text; long content makes the table scroll, and the scroll area can then be reached with Tab and scrolled with the arrow keys. Don't show selection by colour alone: add a checkbox column or similar.

## Tokens used

| Token                | Where                                        |
| -------------------- | -------------------------------------------- |
| `--border`           | Row dividers.                                |
| `--muted`            | Row hover (50%), selected row, footer (50%). |
| `--foreground`       | Header text.                                 |
| `--muted-foreground` | Caption.                                     |

## Example

From the "SelectedRow" story:

<!-- prettier-ignore -->
```tsx
<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead className="text-right">Amount (THB)</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>INV-001</TableCell>
      <TableCell className="text-right">1,200</TableCell>
    </TableRow>
    <TableRow data-state="selected">
      <TableCell>INV-002</TableCell>
      <TableCell className="text-right">850</TableCell>
    </TableRow>
  </TableBody>
</Table>
```
