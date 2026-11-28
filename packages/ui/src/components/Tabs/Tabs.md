# Tabs

## Purpose

A row of labels that switches between related views in the same place, showing one view at a time.

## When to use

- To split related content into a few views at the same level, such as "Account", "Password" and "Billing" settings.
- When people only need one view at a time and switching should be quick.

## When not to use

| Situation                                   | Use instead                                                 |
| ------------------------------------------- | ----------------------------------------------------------- |
| Steps that must be done in order            | TODO: no Stepper component yet.                             |
| Moving between pages of the app             | Site navigation (links). TODO: no navigation component yet. |
| Content people need to compare side by side | Show it together on the page.                               |
| Many sections in a long page                | Accordion or headings                                       |

## Anatomy

1. **Tabs:** the whole set.
2. **TabsList:** the row (or column) of tab labels.
3. **TabsTrigger:** one tab label.
4. **TabsContent:** the view shown for one tab.

## Props and variants

**Tabs**

| Prop                                         | Values                   | Default      | What it does                                                                                  |
| -------------------------------------------- | ------------------------ | ------------ | --------------------------------------------------------------------------------------------- |
| `defaultValue` / `value` and `onValueChange` | The active tab's value   | –            | Starting tab, or a tab the app controls.                                                      |
| `orientation`                                | `horizontal`, `vertical` | `horizontal` | Tabs in a row above the content, or in a column beside it. Arrow keys follow the orientation. |

**TabsList**

| Prop      | Values            | Default   | What it does                                                                                              |
| --------- | ----------------- | --------- | --------------------------------------------------------------------------------------------------------- |
| `variant` | `default`, `line` | `default` | `default`: tabs inside a soft pill, the active one raised. `line`: plain tabs, the active one underlined. |

**TabsTrigger:** `value` (required) and `disabled`. Icons can go before or after the text.

**TabsContent:** `value` (required), matching its tab.

States: active, hover, focus, disabled (50%, skipped by the keyboard). Dark mode follows automatically.

Keyboard: Tab moves into the active tab; arrow keys move between tabs; Enter or Space opens the focused tab. Tab again moves into the open panel. To open tabs as soon as the arrow keys reach them, set `activateOnFocus` on TabsList (only when panels load instantly). `keepMounted` on TabsContent keeps a hidden panel's state.

Writing: keep tab labels to one or two words, and don't use more tabs than fit on one line on small screens. TODO: no guidance yet for tabs that overflow.

## Tokens used

| Token                | Where                                                                                |
| -------------------- | ------------------------------------------------------------------------------------ |
| `--muted`            | `default` list background.                                                           |
| `--muted-foreground` | List text; inactive tabs in dark mode.                                               |
| `--foreground`       | Inactive tabs (60%) and active tab text; `line` underline.                           |
| `--background`       | Active tab background (`default`, light mode).                                       |
| `--input`            | Active tab background in dark mode (30%).                                            |
| `--ring`             | Focus ring and outline.                                                              |
| `--radius`           | Vertical list and tab corners (1.8 × `--radius`). Horizontal tabs are fully rounded. |

## Example

From the stories' shared setup (the "Playground" story):

<!-- prettier-ignore -->
```tsx
<Tabs defaultValue="account">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
    <TabsTrigger value="billing" disabled>
      Billing
    </TabsTrigger>
  </TabsList>
  <TabsContent value="account">Update your name and email.</TabsContent>
  <TabsContent value="password">Change your password.</TabsContent>
  <TabsContent value="billing">Manage your plan and invoices.</TabsContent>
</Tabs>
```
