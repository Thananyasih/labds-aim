# Avatar

## Purpose

A small round picture, or initials, that represents a person or account.

## When to use

- Next to a person's name in lists, comments, menus and headers.
- To show who's involved in something, as an overlapping group.

## When not to use

| Situation                     | Use instead    |
| ----------------------------- | -------------- |
| A logo or product image       | A plain image. |
| A decorative or content image | A plain image. |
| A status label                | Badge          |

## Anatomy

1. **Avatar:** the round frame.
2. **AvatarImage:** the photo.
3. **AvatarFallback:** initials shown when there's no photo, or while it loads or fails.
4. Optional **AvatarBadge:** a status dot in the bottom-right corner.
5. **AvatarGroup** and **AvatarGroupCount:** several avatars overlapping, ending with a "+N" count.

## Props and variants

There are no visual variants.

| Prop                       | Values                | Default   | What it does                                              |
| -------------------------- | --------------------- | --------- | --------------------------------------------------------- |
| `size` (Avatar)            | `sm`, `default`, `lg` | `default` | 24px, 32px or 40px. The badge and initials scale with it. |
| `src`, `alt` (AvatarImage) | Image URL, text       | –         | The photo and its description, usually the person's name. |
| children (AvatarFallback)  | Text                  | –         | One or two initials.                                      |
| `className`                | Extra styles          | –         | One-off overrides.                                        |

Accessibility: give the image an `alt` with the person's name, unless the name is already written next to it (then use `alt=""`). Initials in the fallback are read out letter by letter, so when no name is nearby, give the Avatar `role="img"` and an `aria-label` with the full name. A status dot shown only as colour needs a text equivalent: put hidden text inside the badge (`<span className="sr-only">Online</span>`). Give the group count a label too, e.g. `aria-label="4 more members"`.

AvatarFallback `delay` (ms) waits before showing initials, so they don't flash while a fast image loads, e.g. `delay={600}`.

## Tokens used

| Token                               | Where                                                     |
| ----------------------------------- | --------------------------------------------------------- |
| `--border`                          | Hairline outline over the image.                          |
| `--muted`, `--muted-foreground`     | Fallback background and initials; group count.            |
| `--primary`, `--primary-foreground` | Status badge.                                             |
| `--background`                      | Ring separating overlapping avatars and around the badge. |

Avatars are fully round; no radius token applies.

## Example

From the "Group" story:

<!-- prettier-ignore -->
```tsx
<AvatarGroup>
  <Avatar>
    <AvatarFallback>AB</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarFallback>CD</AvatarFallback>
  </Avatar>
  <Avatar>
    <AvatarFallback>EF</AvatarFallback>
  </Avatar>
  <AvatarGroupCount>+4</AvatarGroupCount>
</AvatarGroup>
```
