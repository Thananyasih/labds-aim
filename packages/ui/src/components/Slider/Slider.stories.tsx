import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect } from "storybook/test"

import { Slider } from "./Slider"

const meta = {
  title: "Components/Slider",
  component: Slider,
  tags: ["autodocs"],
  args: {
    defaultValue: [50],
    min: 0,
    max: 100,
    step: 1,
    disabled: false,
    orientation: "horizontal",
  },
  argTypes: {
    min: { control: "number" },
    max: { control: "number" },
    step: { control: "number" },
    disabled: { control: "boolean" },
    orientation: { control: "select", options: ["horizontal", "vertical"] },
    className: { control: "text" },
  },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is editable in the Controls panel. */
export const Playground: Story = {
  args: { "aria-label": "Volume" },
  play: async ({ canvas, userEvent }) => {
    const thumb = canvas.getByRole("slider")
    await expect(thumb).toHaveAttribute("aria-valuenow", "50")
    thumb.focus()
    await userEvent.keyboard("{ArrowRight}")
    await expect(thumb).toHaveAttribute("aria-valuenow", "51")
  },
}

/** Two values give two thumbs: a range. */
export const Range: Story = {
  args: { defaultValue: [20, 80], "aria-label": "Price range" },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("slider")).toHaveLength(2)
  },
}

export const Disabled: Story = {
  args: { disabled: true, "aria-label": "Volume" },
}

/** A vertical slider. Its parent sets the height. */
export const Vertical: Story = {
  args: { orientation: "vertical", "aria-label": "Volume" },
  decorators: [
    (Story) => (
      <div className="h-48">
        <Story />
      </div>
    ),
  ],
}

export const DarkMode: Story = {
  args: { defaultValue: [20, 80], "aria-label": "Price range" },
  globals: { theme: "dark" },
}
