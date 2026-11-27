import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect } from "storybook/test"

import { Separator } from "./Separator"

const meta = {
  title: "Components/Separator",
  component: Separator,
  tags: ["autodocs"],
  args: {
    orientation: "horizontal",
  },
  argTypes: {
    orientation: { control: "select", options: ["horizontal", "vertical"] },
    className: { control: "text" },
  },
  render: (args) => (
    <div className="w-72 text-sm">
      <p className="font-medium">Account</p>
      <p className="text-muted-foreground">Name, email and password.</p>
      <Separator {...args} className="my-4" />
      <p className="font-medium">Billing</p>
      <p className="text-muted-foreground">Plan and invoices.</p>
    </div>
  ),
} satisfies Meta<typeof Separator>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is editable in the Controls panel. */
export const Playground: Story = {
  play: async ({ canvas }) => {
    const separator = canvas.getByRole("separator")
    await expect(separator).toHaveAttribute("aria-orientation", "horizontal")
  },
}

/** A vertical separator between inline items. Its parent sets the height. */
export const Vertical: Story = {
  args: { orientation: "vertical" },
  render: (args) => (
    <div className="flex h-5 items-center gap-4 text-sm">
      <span>Docs</span>
      <Separator {...args} />
      <span>Blog</span>
      <Separator {...args} />
      <span>Support</span>
    </div>
  ),
}

export const DarkMode: Story = {
  globals: { theme: "dark" },
}
