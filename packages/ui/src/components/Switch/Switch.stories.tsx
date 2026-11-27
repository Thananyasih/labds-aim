import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn } from "storybook/test"

import { Label } from "../Label"
import { Switch, type SwitchSize } from "./Switch"

// `satisfies Record<…>` makes typecheck fail if a size is added to or
// removed from Switch without updating these stories.
const sizes = Object.keys({
  sm: true,
  default: true,
} satisfies Record<SwitchSize, true>) as SwitchSize[]

const meta = {
  title: "Components/Switch",
  component: Switch,
  tags: ["autodocs"],
  args: {
    size: "default",
    disabled: false,
    onCheckedChange: fn(),
  },
  argTypes: {
    size: { control: "select", options: sizes },
    checked: { control: "boolean" },
    defaultChecked: { control: "boolean" },
    disabled: { control: "boolean" },
    className: { control: "text" },
  },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is editable in the Controls panel. */
export const Playground: Story = {
  args: { "aria-label": "Airplane mode" },
}

export const WithLabel: Story = {
  render: (args) => (
    <Label>
      <Switch {...args} />
      Airplane mode
    </Label>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const toggle = canvas.getByRole("switch", { name: "Airplane mode" })
    await expect(toggle).not.toBeChecked()
    await userEvent.click(toggle)
    await expect(toggle).toBeChecked()
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(1)
  },
}

export const Sizes: Story = {
  render: (args) => (
    <div className="grid gap-3">
      {sizes.map((size) => (
        <Label key={size}>
          <Switch {...args} size={size} defaultChecked />
          {size}
        </Label>
      ))}
    </div>
  ),
}

export const Disabled: Story = {
  render: (args) => (
    <div className="grid gap-3">
      <Label>
        <Switch {...args} disabled />
        Off, disabled
      </Label>
      <Label>
        <Switch {...args} disabled defaultChecked />
        On, disabled
      </Label>
    </div>
  ),
}

export const DarkMode: Story = {
  ...Sizes,
  globals: { theme: "dark" },
}
