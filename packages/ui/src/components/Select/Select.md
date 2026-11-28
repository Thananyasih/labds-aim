# Select

## Purpose

A button that opens a list where people choose one option.

## When to use

- For choosing one option from a list that's too long to show as radios, roughly 6 or more.
- When space is tight and the current choice only needs to show as one line.

## When not to use

| Situation                                       | Use instead                                     |
| ----------------------------------------------- | ----------------------------------------------- |
| Only a few options, which people should compare | RadioGroup                                      |
| People can pick several options                 | Checkbox list. TODO: no multi-select component. |
| A very long list people need to search          | TODO: no Combobox (searchable select) yet.      |
| Navigation or actions                           | DropdownMenu                                    |

## Anatomy

1. **Select:** the whole control.
2. **SelectTrigger:** the button showing the current choice, with a down chevron.
3. **SelectValue:** the chosen option's text inside the trigger, or a placeholder.
4. **SelectContent:** the list that opens.
5. **SelectItem:** one option. The chosen one shows a tick.
6. Optional: **SelectGroup** with a **SelectLabel** heading, and **SelectSeparator** lines between groups.

## Props and variants

There are no visual variants.

**Select**

| Prop                                         | Values                     | Default | What it does                                         |
| -------------------------------------------- | -------------------------- | ------- | ---------------------------------------------------- |
| `defaultValue` / `value` and `onValueChange` | The chosen option's value  | –       | Starting choice, or a choice the app controls.       |
| `items`                                      | List of `{ label, value }` | –       | Lets the trigger show the label of the chosen value. |
| `disabled`                                   | true / false               | false   | Disables the whole control.                          |
| `required`, `name`                           | Standard                   | –       | Form behaviour.                                      |

**SelectTrigger**

| Prop           | Values          | Default   | What it does                                               |
| -------------- | --------------- | --------- | ---------------------------------------------------------- |
| `size`         | `default`, `sm` | `default` | 36px or 32px tall.                                         |
| `aria-invalid` | true / false    | false     | Shows the error state: a red border and ring.              |
| `className`    | Extra styles    | –         | E.g. a width. The trigger sizes to its content by default. |

**SelectValue:** `placeholder` (text shown when nothing is chosen).

**SelectContent:** `side`, `align` and their offsets position the list. By default the list opens over the trigger with the chosen option aligned to it (`alignItemWithTrigger`).

**SelectItem:** `value` (required) and `disabled`.

States: placeholder (muted text), focus, open, invalid, disabled. The highlighted option gets a soft background. Dark mode follows automatically.

Keyboard: Enter, Space or the arrow keys open it; arrows move through options; Enter chooses; Escape closes.

Every Select needs a visible Label (linked with `htmlFor`/`id`) or an `aria-label` on the trigger; the placeholder isn't a label. With `aria-invalid`, also show the error in text below the field and link it with `aria-describedby`; red alone isn't enough.

## Tokens used

| Token                               | Where                                                         |
| ----------------------------------- | ------------------------------------------------------------- |
| `--input`                           | Trigger background (50% opacity).                             |
| `--muted-foreground`                | Placeholder, chevron and group labels.                        |
| `--ring`                            | Trigger focus border and ring.                                |
| `--control-border`                  | Border at rest (3:1 against the page, WCAG 1.4.11).           |
| `--destructive`                     | Error border and ring.                                        |
| `--popover`, `--popover-foreground` | List background and text.                                     |
| `--foreground`                      | Thin outline around the list (5%, 10% in dark mode).          |
| `--accent`, `--accent-foreground`   | Highlighted option.                                           |
| `--border`                          | Separator.                                                    |
| `--radius`                          | Trigger and list corners (2.2 × `--radius`), options (1.8 ×). |

## Example

From the stories' shared setup (the "Playground" story; the list of fruits is written inline here):

<!-- prettier-ignore -->
```tsx
<div className="grid gap-2">
  <Label htmlFor="select-fruit">Fruit</Label>
  <Select items={fruits}>
    <SelectTrigger id="select-fruit" className="w-48">
      <SelectValue placeholder="Select a fruit" />
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="blueberry">Blueberry</SelectItem>
        <SelectItem value="grapes">Grapes</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</div>
```
