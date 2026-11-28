import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn } from "storybook/test"

import { Label } from "../Label"
import { Checkbox } from "./Checkbox"

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  args: {
    disabled: false,
    onCheckedChange: fn(),
  },
  argTypes: {
    checked: { control: "boolean" },
    defaultChecked: { control: "boolean" },
    disabled: { control: "boolean" },
    "aria-invalid": { control: "boolean" },
    className: { control: "text" },
  },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is editable in the Controls panel. */
export const Playground: Story = {
  args: { "aria-label": "Accept" },
}

/** Wrap the checkbox in its Label so clicking the text toggles it. */
export const WithLabel: Story = {
  render: (args) => (
    <Label>
      <Checkbox {...args} />
      Accept terms and conditions
    </Label>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const checkbox = canvas.getByRole("checkbox", {
      name: "Accept terms and conditions",
    })
    await expect(checkbox).not.toBeChecked()
    await userEvent.click(canvas.getByText("Accept terms and conditions"))
    await expect(checkbox).toBeChecked()
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(1)
  },
}

export const States: Story = {
  render: (args) => (
    <div className="grid gap-3">
      <Label>
        <Checkbox {...args} />
        Unchecked
      </Label>
      <Label>
        <Checkbox {...args} defaultChecked />
        Checked
      </Label>
      <Label>
        <Checkbox {...args} disabled />
        Disabled
      </Label>
      <Label>
        <Checkbox {...args} defaultChecked disabled />
        Checked and disabled
      </Label>
      <Label>
        <Checkbox {...args} aria-invalid />
        Invalid
      </Label>
    </div>
  ),
}

/** Space toggles the focused checkbox. */
export const Keyboard: Story = {
  args: { "aria-label": "Subscribe" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    const checkbox = canvas.getByRole("checkbox", { name: "Subscribe" })
    await expect(checkbox).toHaveFocus()
    await userEvent.keyboard(" ")
    await expect(checkbox).toBeChecked()
  },
}

export const DarkMode: Story = {
  ...States,
  globals: { theme: "dark" },
}

/**
 * `indeterminate` shows a dash: some, but not all, of a group is selected
 * (for example a "Select all" checkbox).
 */
export const Indeterminate: Story = {
  args: { indeterminate: true },
  render: (args) => (
    <Label>
      <Checkbox {...args} />
      Select all
    </Label>
  ),
  play: async ({ canvas }) => {
    const checkbox = canvas.getByRole("checkbox", { name: "Select all" })
    await expect(checkbox).toHaveAttribute("aria-checked", "mixed")
  },
}
