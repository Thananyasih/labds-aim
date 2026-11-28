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

/**
 * Two values give two thumbs: a range. Name each thumb with `getAriaLabel`
 * and say the value with units with `getAriaValueText`.
 */
export const Range: Story = {
  args: {
    defaultValue: [20, 80],
    getAriaLabel: (index) => (index === 0 ? "Minimum price" : "Maximum price"),
    getAriaValueText: (formatted) => `${formatted} THB`,
  },
  play: async ({ canvas }) => {
    const [min, max] = canvas.getAllByRole("slider")
    await expect(min).toHaveAccessibleName("Minimum price")
    await expect(max).toHaveAccessibleName("Maximum price")
    await expect(min).toHaveAttribute("aria-valuetext", "20 THB")
  },
}

/** With no value, the slider shows one thumb at `min`. */
export const NoValue: Story = {
  args: { defaultValue: undefined, "aria-label": "Volume" },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole("slider")).toHaveLength(1)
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
  args: {
    defaultValue: [20, 80],
    getAriaLabel: (index) => (index === 0 ? "Minimum price" : "Maximum price"),
  },
  globals: { theme: "dark" },
}
