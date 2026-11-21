# Dialog

## Purpose

A modal window over the page for a short task or decision that people must finish or dismiss before going back to the page.

## When to use

- To confirm an uncommon action that can't be undone, such as deleting an account.
- For a short, focused task that belongs to the current page, such as editing a few profile fields.
- When the flow can't continue without input or a decision from the person.

## When not to use

| Situation                                                  | Use instead                                                                     |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------- |
| A non-critical message or a success notice                 | An inline message. TODO: the design system has no Toast or Alert component yet. |
| A common action that can be undone, even a destructive one | Do it immediately and offer Undo                                                |
| A long or multi-step flow, large tables or complex forms   | A full page                                                                     |
| A task people repeat often                                 | Make it doable on the page itself                                               |
| A decision that needs information the dialog would cover   | Show it inline, next to that information                                        |
| Opening a dialog from inside another dialog                | Redesign the flow to use one dialog                                             |
| Promotions, newsletters or anything on page load           | Don't interrupt; place it in the page                                           |

## Anatomy

A dialog is built from parts, used in this order:

1. **Trigger:** the button that opens it, usually a Button.
2. **Content:** the window itself. It shows a dimmed, blurred overlay behind it and a close (×) button in the top-right corner by default.
3. **Header:** holds the **Title**, which is always required, and an optional **Description**.
4. **Body:** any content, such as form fields.
5. **Footer:** the action buttons. Each action that closes the dialog is a **Close** part, rendered as a Button.

## Props and variants

There are no visual variants and no size options. The window is up to 448px wide on screens 640px and wider. On smaller screens it fills the width, minus a 16px margin on each side.

**Dialog (the whole dialog)**

| Prop                      | Values                          | Default | What it does                                                                                                          |
| ------------------------- | ------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------- |
| `defaultOpen`             | true / false                    | false   | Opens the dialog when the page first shows.                                                                           |
| `open` and `onOpenChange` | true / false, plus a handler    | –       | Lets the app control when it opens and closes.                                                                        |
| `modal`                   | `true`, `false`, `"trap-focus"` | `true`  | `true` blocks the page behind it: focus stays inside, the page doesn't scroll and can't be clicked. Keep the default. |
| `disablePointerDismissal` | true / false                    | false   | Stops a click outside the window from closing it.                                                                     |

**Content (the window)**

| Prop              | Values               | Default                     | What it does                                                       |
| ----------------- | -------------------- | --------------------------- | ------------------------------------------------------------------ |
| `showCloseButton` | true / false         | true                        | Shows the × button in the corner. Its accessible label is "Close". |
| `initialFocus`    | An element, or false | The first focusable element | Where keyboard focus goes when it opens.                           |
| `finalFocus`      | An element, or false | The trigger                 | Where focus returns when it closes.                                |

**Footer**

| Prop              | Values       | Default | What it does                                  |
| ----------------- | ------------ | ------- | --------------------------------------------- |
| `showCloseButton` | true / false | false   | Adds an outline "Close" button to the footer. |

**Built-in behaviour**

- Escape closes the dialog.
- Clicking the overlay closes it, unless `disablePointerDismissal` is set.
- Tab and Shift+Tab stay inside the dialog.
- The window fades and zooms in and out.

## Writing and layout guidance

- **Title:** a short phrase that says what's happening or what to do, e.g. "Delete this account?" or "Edit profile". Avoid "Error" or "Are you sure?" on their own.
- **Description:** only when it adds information. State the consequence and name the thing affected, e.g. "All of the account's data will be removed."
- **Button labels:** verbs that say what happens, e.g. "Delete" or "Save". Label the dismiss action "Cancel". Avoid "Yes" / "No".
- **Number of actions:** one or two, three at most. Only one primary button.
- **Button order:** put Cancel first and the primary action last. The footer then shows the primary action on the right on wide screens, and on top when stacked on narrow screens.
- **Close (×) button:** keep it, except in short confirmations where Cancel does the same job. If you hide it, always include a Cancel action.

## Destructive confirmations

- Only confirm actions that are uncommon and can't be undone. Confirming everything teaches people to click through without reading.
- Focus lands on the least destructive action. This happens by default when the dialog has no fields and Cancel comes first in the footer, because focus goes to the first focusable element and the × button comes after the content.
- For very severe actions, consider asking the person to type a word to confirm. TODO: no pattern for this exists in the design system.
- TODO: whether a deliberately chosen destructive action should use the red (`destructive`) Button. The stories do, and some guidelines (Carbon) agree, but Apple's guidelines reserve red for actions the person didn't explicitly choose.
- TODO: whether destructive and form dialogs should turn on `disablePointerDismissal`, so a stray click outside doesn't close them. The stories don't, and the guidelines disagree.

## Accessibility

Built in:

- Announced as a dialog. Its name comes from the Title and its description from the Description.
- Keyboard focus is trapped inside, Escape closes it, and focus returns to the trigger.
- The page behind is blocked while it's open.

The designer or builder's job:

- Always include a Title.
- Write button labels that make sense on their own.
- Don't rely on colour alone to show that an action is destructive. Say it in the title or label too.

Gaps:

- TODO: there's no "alert dialog" mode (announced as urgent, for brief important messages). Every dialog is announced as a regular dialog.
- TODO: the × button's label "Close" is fixed in English. It can't yet be translated.
- TODO: the window has no maximum height. Very long content may extend past the screen instead of scrolling inside the dialog.

## Tokens used

| Token                               | Where                                                             |
| ----------------------------------- | ----------------------------------------------------------------- |
| `--popover`, `--popover-foreground` | Window background and text.                                       |
| `--foreground`                      | Thin outline around the window (5% opacity, 10% in dark mode).    |
| `--muted-foreground`                | Description text.                                                 |
| `--secondary`                       | Background of the × close button.                                 |
| `--radius`                          | Window corners (2.6 × `--radius`).                                |
| `--font-heading`                    | Title font. In the token sheet this is the same as `--font-sans`. |

Footer buttons use the Button tokens for their variant.

The overlay is a fixed 30% black with a light blur. It isn't a token. TODO: whether it should become one.

## Example

From the "Confirm Delete" story. The story passes `showCloseButton={false}` through its controls; it's written inline here.

<!-- prettier-ignore -->
```tsx
<Dialog>
  <DialogTrigger render={<Button variant="destructive" />}>
    Delete account
  </DialogTrigger>
  <DialogContent showCloseButton={false}>
    <DialogHeader>
      <DialogTitle>Delete this account?</DialogTitle>
      <DialogDescription>
        This can&apos;t be undone. All of the account&apos;s data will be
        removed.
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogClose render={<Button variant="outline" />}>
        Cancel
      </DialogClose>
      <DialogClose render={<Button variant="destructive" />}>
        Delete
      </DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

## Sources

- W3C WAI-ARIA Authoring Practices, Dialog (Modal) Pattern: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
- Apple Human Interface Guidelines, Alerts: https://developer.apple.com/design/human-interface-guidelines/alerts
- Nielsen Norman Group, Modal & Nonmodal Dialogs: https://www.nngroup.com/articles/modal-nonmodal-dialog/
- Nielsen Norman Group, Confirmation Dialogs: https://www.nngroup.com/articles/confirmation-dialog/
- Carbon Design System, Modal usage: https://carbondesignsystem.com/components/modal/usage/
- Atlassian Design System, Modal dialog usage: https://atlassian.design/components/modal-dialog/usage
- MDN, the `<dialog>` element: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog

TODO: Material Design 3's dialog guidelines couldn't be read during research. Check button order and scrim behaviour against https://m3.material.io/components/dialogs/guidelines by hand.
