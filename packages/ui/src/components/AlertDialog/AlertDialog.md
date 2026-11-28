# AlertDialog

## Purpose

A modal that asks people to confirm or cancel an important action, such as deleting something, before it happens.

## When to use

- Before destructive or hard-to-undo actions (delete, discard changes, sign out everywhere).
- When the person must answer before continuing.

## When not to use

| Situation                             | Use instead                                                |
| ------------------------------------- | ---------------------------------------------------------- |
| A form or other content in a modal    | Dialog                                                     |
| An action that's easy to undo         | Just do it, then offer Undo. TODO: no Toast component yet. |
| A message that doesn't need an answer | Alert                                                      |

Unlike a Dialog, clicking the backdrop doesn't close it, and there is no × button: people must pick Cancel or the action.

## Anatomy

1. **AlertDialog:** wraps the trigger and the popup.
2. **AlertDialogTrigger:** the button that opens it.
3. **AlertDialogContent:** the popup, with a dimmed backdrop.
4. **AlertDialogHeader** with an optional **AlertDialogMedia** (icon), **AlertDialogTitle** and **AlertDialogDescription**.
5. **AlertDialogFooter** with **AlertDialogCancel** (outline Button that closes) and **AlertDialogAction** (Button).

## Props and variants

| Prop                       | Values          | Default                              | What it does                                                                                            |
| -------------------------- | --------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| `size` (Content)           | `default`, `sm` | `default`                            | `default`: up to 448px, text left-aligned on wider screens. `sm`: 320px, centred, buttons side by side. |
| `variant` (Action, Cancel) | Button variants | Action: `default`, Cancel: `outline` | Use `destructive` on the Action for delete-type actions.                                                |

AlertDialogAction doesn't close the popup by itself. For a quick action, close it when the action runs; for slow work (such as saving), keep it open until the work finishes, then close it.

Focus: put AlertDialogCancel before AlertDialogAction (as in the example), so focus starts on the safe choice, not the destructive one. Always include AlertDialogTitle and AlertDialogDescription; screen readers use them to name and describe the popup.

Writing: the title asks the question ("Delete this project?"); the description says what will happen; the action button repeats the verb ("Delete"), not "OK".

## Tokens used

| Token                               | Where                                |
| ----------------------------------- | ------------------------------------ |
| `--popover`, `--popover-foreground` | Background and text.                 |
| `--muted-foreground`                | Description.                         |
| `--muted`                           | Media circle.                        |
| `--foreground`                      | Thin outline (5%, 10% in dark mode). |
| `--radius`                          | Corners (2.6 × `--radius`).          |

The backdrop is black at 30% with a blur. Button colours come from Button.

## Example

From the "Playground" story:

<!-- prettier-ignore -->
```tsx
<AlertDialog>
  <AlertDialogTrigger render={<Button variant="destructive" />}>
    Delete project
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Delete this project?</AlertDialogTitle>
      <AlertDialogDescription>
        All files and comments will be removed. You can&apos;t undo this.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```
