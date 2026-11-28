import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn } from "storybook/test"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./Accordion"

const faqs = [
  {
    value: "shipping",
    question: "How long does shipping take?",
    answer: "Orders arrive within 3–5 working days.",
  },
  {
    value: "returns",
    question: "Can I return an item?",
    answer: "Yes, within 30 days of delivery, as long as it's unused.",
  },
  {
    value: "support",
    question: "How do I contact support?",
    answer: "Email support@example.com and we'll reply within a day.",
  },
]

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  args: {
    multiple: false,
    onValueChange: fn(),
  },
  argTypes: {
    multiple: { control: "boolean" },
    className: { control: "text" },
  },
  render: (args) => (
    <Accordion {...args}>
      {faqs.map((faq) => (
        <AccordionItem key={faq.value} value={faq.value}>
          <AccordionTrigger>{faq.question}</AccordionTrigger>
          <AccordionContent>{faq.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  ),
  decorators: [
    (Story) => (
      <div className="w-[28rem]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is editable in the Controls panel. */
export const Playground: Story = {}

export const OpenAndClose: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", {
      name: "How long does shipping take?",
    })
    await expect(trigger).toHaveAttribute("aria-expanded", "false")
    await userEvent.click(trigger)
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await expect(
      canvas.getByText("Orders arrive within 3–5 working days.")
    ).toBeVisible()
    await expect(args.onValueChange).toHaveBeenCalledTimes(1)
  },
}

/** By default, opening one item closes the others. */
export const OneAtATime: Story = {
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByRole("button", {
      name: "How long does shipping take?",
    })
    const second = canvas.getByRole("button", { name: "Can I return an item?" })
    await userEvent.click(first)
    await userEvent.click(second)
    await expect(second).toHaveAttribute("aria-expanded", "true")
    await expect(first).toHaveAttribute("aria-expanded", "false")
  },
}

/** `multiple` lets several items stay open. */
export const Multiple: Story = {
  args: { multiple: true, defaultValue: ["shipping", "returns"] },
}

export const DarkMode: Story = {
  args: { defaultValue: ["shipping"] },
  globals: { theme: "dark" },
}

/**
 * Each trigger sits in a heading (h3 by default). Set `headingLevel` on
 * AccordionTrigger to fit the page outline, e.g. 2 under a page's h1.
 */
export const HeadingLevel: Story = {
  render: (args) => (
    <Accordion {...args}>
      <AccordionItem value="a">
        <AccordionTrigger headingLevel={2}>
          How long does shipping take?
        </AccordionTrigger>
        <AccordionContent>
          Orders arrive within 3–5 working days.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("heading", {
        level: 2,
        name: "How long does shipping take?",
      })
    ).toBeInTheDocument()
  },
}
