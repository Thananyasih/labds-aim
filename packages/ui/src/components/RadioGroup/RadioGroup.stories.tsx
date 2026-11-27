import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn } from "storybook/test"

import { Label } from "../Label"
import { RadioGroup, RadioGroupItem } from "./RadioGroup"

const meta = {
  title: "Components/RadioGroup",
  component: RadioGroup,
  tags: ["autodocs"],
  args: {
    defaultValue: "comfortable",
    disabled: false,
    onValueChange: fn(),
  },
  argTypes: {
    disabled: { control: "boolean" },
    className: { control: "text" },
  },
  render: (args) => (
    <RadioGroup {...args} aria-label="Density">
      {["default", "comfortable", "compact"].map((value) => (
        <Label key={value}>
          <RadioGroupItem value={value} />
          {value[0]!.toUpperCase() + value.slice(1)}
        </Label>
      ))}
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is editable in the Controls panel. */
export const Playground: Story = {}

export const Selecting: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const compact = canvas.getByRole("radio", { name: "Compact" })
    await expect(
      canvas.getByRole("radio", { name: "Comfortable" })
    ).toBeChecked()
    await userEvent.click(canvas.getByText("Compact"))
    await expect(compact).toBeChecked()
    await expect(args.onValueChange).toHaveBeenCalledTimes(1)
  },
}

/**
 * Tab enters the group on the checked radio; arrow keys move to the next one.
 * With a real keyboard the arrow also selects it. Simulated key events don't
 * trigger that in Base UI, so this test selects with Space instead.
 */
export const Keyboard: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(
      canvas.getByRole("radio", { name: "Comfortable" })
    ).toHaveFocus()
    await userEvent.keyboard("{ArrowDown}")
    const compact = canvas.getByRole("radio", { name: "Compact" })
    await expect(compact).toHaveFocus()
    await userEvent.keyboard(" ")
    await expect(compact).toBeChecked()
  },
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const DarkMode: Story = {
  globals: { theme: "dark" },
}
