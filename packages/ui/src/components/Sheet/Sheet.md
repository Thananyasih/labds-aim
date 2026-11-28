# Sheet

## Purpose

A panel that slides in from an edge of the screen over the page, for a task or details that relate to the current page.

## When to use

- Editing an item without leaving the page (edit profile, filters).
- Showing details or navigation on small screens (from the left or bottom).

## When not to use

| Situation                              | Use instead |
| -------------------------------------- | ----------- |
| A short message or a quick decision    | Dialog      |
| Confirming a destructive action        | AlertDialog |
| A few quick settings next to a control | Popover     |

## Anatomy

1. **Sheet:** wraps the trigger and the panel.
2. **SheetTrigger:** the button that opens it.
3. **SheetContent:** the panel, with a dimmed backdrop and a close (×) button.
4. **SheetHeader** with **SheetTitle** and **SheetDescription**.
5. Content, then optional **SheetFooter** with actions at the bottom.
6. **SheetClose:** turns any button into one that closes the sheet.

## Props and variants

| Prop (SheetContent) | Values                           | Default | What it does                                                                  |
| ------------------- | -------------------------------- | ------- | ----------------------------------------------------------------------------- |
| `side`              | `top`, `right`, `bottom`, `left` | `right` | The edge it slides in from. Left and right are 3/4 of the width, up to 384px. |
| `showCloseButton`   | `true`, `false`                  | `true`  | Shows the × button in the top-right corner.                                   |
| `className`         | Extra styles                     | –       | One-off overrides, such as width.                                             |

Escape, the × button or a click on the backdrop closes it. If you hide the × (`showCloseButton={false}`), add a SheetClose button in the content, so touch and screen reader users can still close it. Always give it a SheetTitle so screen readers can name it. Long content scrolls inside the sheet. Content inside SheetContent sets its own padding (the header and footer have 24px).

## Tokens used

| Token                               | Where                      |
| ----------------------------------- | -------------------------- |
| `--popover`, `--popover-foreground` | Panel background and text. |
| `--border`                          | Edge facing the page.      |
| `--muted-foreground`                | Description.               |
| `--secondary`                       | × button background.       |

The backdrop is black at 30% with a blur.

## Example

From the "Playground" story:

<!-- prettier-ignore -->
```tsx
<Sheet>
  <SheetTrigger render={<Button variant="outline" />}>
    Edit profile
  </SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Edit profile</SheetTitle>
      <SheetDescription>
        Changes are saved when you press Save.
      </SheetDescription>
    </SheetHeader>
    <div className="grid gap-2 px-6">
      <Label htmlFor="sheet-name">Name</Label>
      <Input id="sheet-name" defaultValue="Mali" />
    </div>
    <SheetFooter>
      <Button>Save</Button>
      <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>
```
