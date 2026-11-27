import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, screen, waitFor } from "storybook/test"

import { Button } from "../Button"
import { Input } from "../Input"
import { Label } from "../Label"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  type SheetSide,
} from "./Sheet"

// `satisfies Record<…>` makes typecheck fail if a side is added to or
// removed from Sheet without updating these stories.
const sides = Object.keys({
  top: true,
  right: true,
  bottom: true,
  left: true,
} satisfies Record<SheetSide, true>) as SheetSide[]

/**
 * Stories target `SheetContent`, which holds `side` and `showCloseButton`.
 * The panel renders in a portal on `document.body`, so play functions query
 * it with `screen`, not `canvas`.
 */
const meta = {
  title: "Components/Sheet",
  component: SheetContent,
  tags: ["autodocs"],
  args: {
    side: "right",
    showCloseButton: true,
  },
  argTypes: {
    side: { control: "select", options: sides },
    showCloseButton: { control: "boolean" },
    className: { control: "text" },
  },
  render: (args) => (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>
        Edit profile
      </SheetTrigger>
      <SheetContent {...args}>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>
            Changes are saved when you press Save.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-2 px-6">
          <Label htmlFor="sheet-name">Name</Label>
          <Input id="sheet-name" defaultValue="Mali" />
        </div>
        <SheetFooter>
          <Button>Save</Button>
          <SheetClose render={<Button variant="outline" />}>Cancel</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
} satisfies Meta<typeof SheetContent>

export default meta
type Story = StoryObj<typeof meta>

/** Click the trigger; `side` and `showCloseButton` are editable in Controls. */
export const Playground: Story = {}

/** One trigger per side. */
export const Sides: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-2">
      {sides.map((side) => (
        <Sheet key={side}>
          <SheetTrigger render={<Button variant="outline" />}>
            {side}
          </SheetTrigger>
          <SheetContent {...args} side={side}>
            <SheetHeader>
              <SheetTitle>From the {side}</SheetTitle>
              <SheetDescription>
                This sheet slides in from the {side}.
              </SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  ),
}

/** Rendered open so the panel can be inspected. Hidden from the Docs page. */
export const Open: Story = {
  tags: ["!autodocs"],
  render: (args) => (
    <Sheet defaultOpen>
      <SheetTrigger render={<Button variant="outline" />}>
        Edit profile
      </SheetTrigger>
      <SheetContent {...args}>
        <SheetHeader>
          <SheetTitle>Edit profile</SheetTitle>
          <SheetDescription>
            Changes are saved when you press Save.
          </SheetDescription>
        </SheetHeader>
        <SheetFooter>
          <Button>Save</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
}

export const OpenDarkMode: Story = {
  ...Open,
  globals: { theme: "dark" },
}

/** The trigger opens it; the corner button (label "Close") closes it. */
export const OpenAndClose: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Edit profile" })
    await userEvent.click(trigger)
    const sheet = await screen.findByRole("dialog")
    await expect(sheet).toHaveAttribute("data-side", "right")
    await expect(sheet).toHaveAccessibleName("Edit profile")
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await waitFor(() =>
      expect(trigger).toHaveAttribute("aria-expanded", "false")
    )
  },
}
