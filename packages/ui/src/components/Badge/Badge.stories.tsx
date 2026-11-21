import type { Meta, StoryObj } from "@storybook/react-vite"
import { CheckIcon, ClockIcon, StarIcon, XIcon } from "lucide-react"
import { expect } from "storybook/test"

import { Badge, type BadgeVariant } from "./Badge"

// `satisfies Record<…>` makes typecheck fail if a variant is added to or
// removed from Badge without updating these stories.
const variantLabels = {
  default: "Default",
  secondary: "Secondary",
  destructive: "Destructive",
  outline: "Outline",
  ghost: "Ghost",
  link: "Link",
} satisfies Record<BadgeVariant, string>

const variants = Object.keys(variantLabels) as BadgeVariant[]

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: {
    children: "New",
    variant: "default",
  },
  argTypes: {
    variant: { control: "select", options: variants },
    children: { control: "text" },
    className: { control: "text" },
    render: { control: false },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is editable in the Controls panel. */
export const Playground: Story = {
  play: async ({ canvas }) => {
    const badge = canvas.getByText("New")
    await expect(badge.tagName).toBe("SPAN")
    await expect(badge).toHaveAttribute("data-slot", "badge")
    await expect(badge).toHaveAttribute("data-variant", "default")
  },
}

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      {variants.map((variant) => (
        <Badge key={variant} {...args} variant={variant}>
          {variantLabels[variant]}
        </Badge>
      ))}
    </div>
  ),
}

/** `data-icon="inline-start|inline-end"` trims the padding on that side. */
export const WithIcons: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge {...args}>
        <CheckIcon data-icon="inline-start" />
        Done
      </Badge>
      <Badge {...args} variant="secondary">
        <ClockIcon data-icon="inline-start" />
        Pending
      </Badge>
      <Badge {...args} variant="destructive">
        <XIcon data-icon="inline-start" />
        Failed
      </Badge>
    </div>
  ),
}

/** `render={<a href="…" />}` makes it a link; hover styles only apply to links. */
export const AsLink: Story = {
  args: {
    variant: "outline",
    render: <a href="#featured" />,
    children: (
      <>
        <StarIcon data-icon="inline-start" />
        Featured
      </>
    ),
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Featured" })
    await expect(link).toHaveAttribute("href", "#featured")
    await expect(link).toHaveAttribute("data-slot", "badge")
  },
}

export const DarkMode: Story = {
  ...Variants,
  globals: { theme: "dark" },
}

/** A utility passed via `className` beats the component's own radius. */
export const ClassNameOverride: Story = {
  args: { className: "rounded-sm", children: "Less rounded" },
}
