import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect } from "storybook/test"

import { Progress, ProgressLabel, ProgressValue } from "./Progress"

const meta = {
  title: "Components/Progress",
  component: Progress,
  tags: ["autodocs"],
  args: {
    value: 60,
  },
  argTypes: {
    value: { control: { type: "range", min: 0, max: 100 } },
    className: { control: "text" },
  },
  render: (args) => (
    <Progress {...args}>
      <ProgressLabel>Uploading</ProgressLabel>
      <ProgressValue />
    </Progress>
  ),
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Progress>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is editable in the Controls panel. */
export const Playground: Story = {
  play: async ({ canvas }) => {
    const bar = canvas.getByRole("progressbar")
    await expect(bar).toHaveAttribute("aria-valuenow", "60")
    await expect(bar).toHaveAccessibleName("Uploading")
  },
}

/** The bar alone, without a label or value. Give it an `aria-label`. */
export const BarOnly: Story = {
  args: { value: 30, "aria-label": "Profile complete" },
  render: (args) => <Progress {...args} />,
}

/** `value={null}` means the amount is unknown. */
export const Indeterminate: Story = {
  args: { value: null },
  play: async ({ canvas }) => {
    const bar = canvas.getByRole("progressbar")
    await expect(bar).not.toHaveAttribute("aria-valuenow")
  },
}

export const DarkMode: Story = {
  globals: { theme: "dark" },
}
