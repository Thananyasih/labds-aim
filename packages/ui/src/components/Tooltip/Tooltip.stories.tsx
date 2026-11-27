import type { Meta, StoryObj } from "@storybook/react-vite"
import { PlusIcon } from "lucide-react"
import { expect, screen, waitFor } from "storybook/test"

import { Button } from "../Button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./Tooltip"

const sides = ["top", "right", "bottom", "left"] as const

/**
 * Stories target `TooltipContent`, whose `side` / `align` props place the
 * tooltip. It renders in a portal on `document.body`, so play functions query
 * it with `screen`, not `canvas`.
 */
const meta = {
  title: "Components/Tooltip",
  component: TooltipContent,
  tags: ["autodocs"],
  args: {
    side: "top",
    align: "center",
  },
  argTypes: {
    side: { control: "select", options: sides },
    align: { control: "select", options: ["start", "center", "end"] },
    className: { control: "text" },
  },
  render: (args) => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger
          render={<Button variant="outline" size="icon" aria-label="Add" />}
        >
          <PlusIcon />
        </TooltipTrigger>
        <TooltipContent {...args}>Add to library</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
} satisfies Meta<typeof TooltipContent>

export default meta
type Story = StoryObj<typeof meta>

/** Hover or focus the button; `side` and `align` are editable in Controls. */
export const Playground: Story = {}

/**
 * Hovering the trigger shows the tooltip; Escape hides it. Keyboard focus
 * shows it too with a real keyboard, but simulated focus doesn't trigger
 * Base UI's focus-visible check, so this test hovers.
 */
export const OnHover: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "Add" }))
    // Checked by state, not visibility: it fades in, and browsers pause
    // animations in background tabs.
    const tooltip = (await screen.findByText("Add to library")).closest(
      "[data-slot=tooltip-content]"
    )
    await waitFor(() => expect(tooltip).toHaveAttribute("data-open"))
    await userEvent.keyboard("{Escape}")
    await waitFor(() =>
      expect(
        screen
          .getByText("Add to library")
          .closest("[data-slot=tooltip-content]")
      ).toHaveAttribute("data-closed")
    )
  },
}

/**
 * Rendered open on every side so the arrow and colours can be inspected.
 * Hidden from the Docs page, where open tooltips would overlap.
 */
export const Sides: Story = {
  tags: ["!autodocs"],
  render: (args) => (
    <TooltipProvider>
      <div className="grid grid-cols-2 gap-x-32 gap-y-16 p-16">
        {sides.map((side) => (
          <Tooltip key={side} defaultOpen>
            <TooltipTrigger render={<Button variant="outline" />}>
              {side}
            </TooltipTrigger>
            <TooltipContent {...args} side={side}>
              Tooltip on the {side}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  ),
}

export const SidesDarkMode: Story = {
  ...Sides,
  globals: { theme: "dark" },
}
