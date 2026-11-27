# Accordion

## Purpose

A stacked list of headings that each open to show or hide a section of content.

## When to use

- For content people only need part of, such as FAQs or optional details.
- To shorten a long page where each section stands on its own.

## When not to use

| Situation                                 | Use instead                         |
| ----------------------------------------- | ----------------------------------- |
| Content most people need to read          | Show it on the page.                |
| Switching between views at the same level | Tabs                                |
| Steps in a process                        | TODO: no Stepper component yet.     |
| A single show/hide section                | TODO: no Collapsible component yet. |

## Anatomy

1. **Accordion:** the bordered container.
2. **AccordionItem:** one section.
3. **AccordionTrigger:** the clickable heading, with a chevron that flips when open.
4. **AccordionContent:** the section's content.

## Props and variants

There are no visual variants. The accordion fills its container's width.

**Accordion**

| Prop                                         | Values                     | Default | What it does                                                              |
| -------------------------------------------- | -------------------------- | ------- | ------------------------------------------------------------------------- |
| `defaultValue` / `value` and `onValueChange` | List of open items' values | –       | Which items start open, or which the app controls.                        |
| `multiple`                                   | true / false               | false   | `false`: opening one item closes the others. `true`: several can be open. |
| `disabled`                                   | true / false               | false   | Disables every item.                                                      |

**AccordionItem:** `value` (identifies it) and `disabled`.

States: closed, open (soft background, chevron up), hover (heading underlined), focus (focus ring), disabled (50%). Content opens and closes with a short height animation. Dark mode follows automatically.

Keyboard: Tab moves between headings; Enter or Space opens and closes.

Writing: phrase headings as the question or topic people look for ("How long does shipping take?").

Each heading is a level-3 heading (`h3`). TODO: AccordionTrigger offers no way to change the level, so an accordion under an `h3` or deeper breaks the page's heading order.

## Tokens used

| Token                | Where                                 |
| -------------------- | ------------------------------------- |
| `--border`           | Outer border and lines between items. |
| `--muted`            | Open item background (50%).           |
| `--muted-foreground` | Chevron.                              |
| `--ring`             | Focus ring.                           |
| `--foreground`       | Link hover colour in content.         |
| `--radius`           | Container corners (1.8 × `--radius`). |

## Example

From the stories' shared setup (the "Playground" story, with the FAQ list written inline):

<!-- prettier-ignore -->
```tsx
<Accordion>
  <AccordionItem value="shipping">
    <AccordionTrigger>How long does shipping take?</AccordionTrigger>
    <AccordionContent>Orders arrive within 3–5 working days.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="returns">
    <AccordionTrigger>Can I return an item?</AccordionTrigger>
    <AccordionContent>
      Yes, within 30 days of delivery, as long as it&apos;s unused.
    </AccordionContent>
  </AccordionItem>
</Accordion>
```
