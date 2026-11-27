import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, screen, waitFor } from "storybook/test"

import { Button } from "../Button"
import { Input } from "../Input"
import { Label } from "../Label"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "./Popover"

/**
 * Stories target `PopoverContent`, which holds the positioning props. The
 * popup renders in a portal on `document.body`, so play functions query it
 * with `screen`, not `canvas`.
 */
const meta = {
  title: "Components/Popover",
  component: PopoverContent,
  tags: ["autodocs"],
  args: {
    side: "bottom",
    align: "center",
    sideOffset: 4,
  },
  argTypes: {
    side: { control: "select", options: ["top", "right", "bottom", "left"] },
    align: { control: "select", options: ["start", "center", "end"] },
    sideOffset: { control: "number" },
    className: { control: "text" },
  },
  render: (args) => (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Edit size
      </PopoverTrigger>
      <PopoverContent {...args}>
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the width of the layer.</PopoverDescription>
        </PopoverHeader>
        <div className="grid gap-2">
          <Label htmlFor="popover-width">Width</Label>
          <Input id="popover-width" defaultValue="100%" />
        </div>
      </PopoverContent>
    </Popover>
  ),
} satisfies Meta<typeof PopoverContent>

export default meta
type Story = StoryObj<typeof meta>

/** Click the trigger; the positioning props are editable in Controls. */
export const Playground: Story = {}

/** Rendered open so the popup can be inspected. Hidden from the Docs page. */
export const Open: Story = {
  tags: ["!autodocs"],
  render: (args) => (
    <Popover defaultOpen>
      <PopoverTrigger render={<Button variant="outline" />}>
        Edit size
      </PopoverTrigger>
      <PopoverContent {...args}>
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the width of the layer.</PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  ),
}

export const OpenDarkMode: Story = {
  ...Open,
  globals: { theme: "dark" },
}

/** The trigger opens it and Escape closes it. Checked by state, not visibility. */
export const OpenAndClose: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Edit size" })
    await userEvent.click(trigger)
    const popup = await screen.findByRole("dialog")
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await expect(popup).toHaveAccessibleName("Dimensions")
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(trigger).toHaveAttribute("aria-expanded", "false")
    )
  },
}
