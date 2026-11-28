# DropdownMenu

## Purpose

A list of actions or options that opens from a button, such as an account menu or a "more actions" menu.

## When to use

- For several actions that don't need to be visible all the time.
- For view options people turn on and off (checkbox items) or pick one of (radio items).

## When not to use

| Situation                          | Use instead                             |
| ---------------------------------- | --------------------------------------- |
| Choosing a value for a form field  | Select                                  |
| One or two actions                 | Buttons                                 |
| Interactive content such as inputs | Popover                                 |
| Navigation between pages           | TODO: no navigation menu component yet. |

## Anatomy

1. **DropdownMenu:** wraps the trigger and the menu.
2. **DropdownMenuTrigger:** the button that opens it.
3. **DropdownMenuContent:** the floating list.
4. **DropdownMenuItem:** an action. Can start with an icon and end with a **DropdownMenuShortcut**.
5. Optional **DropdownMenuGroup** with a **DropdownMenuLabel**, and **DropdownMenuSeparator** between groups.
6. Optional **DropdownMenuCheckboxItem**, **DropdownMenuRadioGroup** / **DropdownMenuRadioItem**.
7. Optional submenu: **DropdownMenuSub**, **DropdownMenuSubTrigger**, **DropdownMenuSubContent**.

## Props and variants

The menu is at least 192px wide, or as wide as the trigger.

| Prop                   | Values                           | Default   | What it does                                                 |
| ---------------------- | -------------------------------- | --------- | ------------------------------------------------------------ |
| `variant` (Item)       | `default`, `destructive`         | `default` | `destructive`: red text for actions like Delete or Sign out. |
| `inset` (Item, Label…) | `true`, `false`                  | `false`   | Indents a row so it lines up with rows that have an icon.    |
| `disabled` (Item)      | `true`, `false`                  | `false`   | Fades the item and skips it.                                 |
| `side` (Content)       | `top`, `right`, `bottom`, `left` | `bottom`  | Which side of the trigger it opens on.                       |
| `align` (Content)      | `start`, `center`, `end`         | `start`   | Alignment along that side.                                   |

Arrow keys move between items, Enter runs one, Escape closes. Put destructive items last, after a separator.

Writing: start items with a verb ("Copy link", "Sign out"). Shortcuts only describe keys; they don't add them. An icon-only trigger (such as ⋯) needs an `aria-label`, e.g. "Project actions". Checkbox and radio items close the menu when chosen; set `closeOnClick={false}` to keep it open.

## Tokens used

| Token                               | Where                                                             |
| ----------------------------------- | ----------------------------------------------------------------- |
| `--popover`, `--popover-foreground` | Menu background and text.                                         |
| `--accent`, `--accent-foreground`   | Highlighted item, open submenu trigger.                           |
| `--destructive`                     | Destructive item text, and its highlight (10%, 20% in dark mode). |
| `--muted-foreground`                | Labels and shortcuts.                                             |
| `--border`                          | Separator (50%).                                                  |
| `--foreground`                      | Thin outline (5%, 10% in dark mode).                              |
| `--radius`                          | Menu corners (2.2 × `--radius`), items (1.8 ×).                   |

## Example

From the "Open" story:

<!-- prettier-ignore -->
```tsx
<DropdownMenu>
  <DropdownMenuTrigger render={<Button variant="outline" />}>
    My account
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>
      <UserIcon />
      Profile
    </DropdownMenuItem>
    <DropdownMenuItem>
      <SettingsIcon />
      Settings
    </DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem variant="destructive">
      <LogOutIcon />
      Sign out
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```
