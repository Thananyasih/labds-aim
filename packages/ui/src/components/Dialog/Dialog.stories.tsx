import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, screen, waitFor } from "storybook/test"

import { Button } from "../Button"
import { Input } from "../Input"
import { Label } from "../Label"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./Dialog"

/**
 * Stories target `DialogContent`, whose `showCloseButton` prop is the Dialog's
 * main option. The popup renders in a portal on `document.body`, so play
 * functions query it with `screen`, not `canvas`.
 */
const meta = {
  title: "Components/Dialog",
  component: DialogContent,
  tags: ["autodocs"],
  args: {
    showCloseButton: true,
  },
  argTypes: {
    showCloseButton: { control: "boolean" },
    className: { control: "text" },
  },
  render: (args) => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>
        Open dialog
      </DialogTrigger>
      <DialogContent {...args}>
        <DialogHeader>
          <DialogTitle>Change plan</DialogTitle>
          <DialogDescription>
            The new plan applies from your next billing period.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <DialogClose render={<Button />}>Confirm</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
} satisfies Meta<typeof DialogContent>

export default meta
type Story = StoryObj<typeof meta>

/** Click the trigger; `showCloseButton` is editable in Controls. */
export const Playground: Story = {}

// ---------- States ----------

/**
 * Rendered open so the popup, overlay and close button can be inspected.
 * Hidden from the Docs page, where an open modal would cover everything.
 */
export const Open: Story = {
  tags: ["!autodocs"],
  render: (args) => (
    <Dialog defaultOpen>
      <DialogTrigger render={<Button variant="outline" />}>
        Open dialog
      </DialogTrigger>
      <DialogContent {...args}>
        <DialogHeader>
          <DialogTitle>Change plan</DialogTitle>
          <DialogDescription>
            The new plan applies from your next billing period.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>
  ),
}

export const OpenDarkMode: Story = {
  ...Open,
  globals: { theme: "dark" },
}

/**
 * Closing is checked by state (`aria-expanded`, `data-closed`), not by the
 * popup leaving the DOM: Base UI unmounts it only after the exit animation.
 */
async function expectClosed(trigger: HTMLElement, dialog: HTMLElement) {
  await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "false"))
  await expect(dialog).toHaveAttribute("data-closed")
}

/** The trigger opens it; the corner close button (label "Close") closes it. */
export const OpenAndClose: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open dialog" })
    await userEvent.click(trigger)
    const dialog = await screen.findByRole("dialog")
    await expect(trigger).toHaveAttribute("aria-expanded", "true")
    await expect(dialog).toHaveAttribute("data-open")
    await expect(dialog).toHaveAccessibleName("Change plan")
    await userEvent.click(screen.getByRole("button", { name: "Close" }))
    await expectClosed(trigger, dialog)
  },
}

export const EscapeCloses: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open dialog" })
    await userEvent.click(trigger)
    const dialog = await screen.findByRole("dialog")
    await userEvent.keyboard("{Escape}")
    await expectClosed(trigger, dialog)
  },
}

/** `showCloseButton={false}` removes the corner button, e.g. for confirmations. */
export const WithoutCloseButton: Story = {
  args: { showCloseButton: false },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open dialog" })
    await userEvent.click(trigger)
    const dialog = await screen.findByRole("dialog")
    await expect(screen.queryByRole("button", { name: "Close" })).toBeNull()
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    await expectClosed(trigger, dialog)
  },
}

// ---------- Examples ----------

export const EditProfileForm: Story = {
  render: (args) => (
    <Dialog>
      <DialogTrigger render={<Button />}>Edit profile</DialogTrigger>
      <DialogContent {...args}>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Update your details, then save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="dlg-name">Full name</Label>
            <Input id="dlg-name" defaultValue="Jane Doe" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="dlg-email">Email</Label>
            <Input
              id="dlg-email"
              type="email"
              defaultValue="jane@example.com"
            />
          </div>
        </div>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <DialogClose render={<Button />}>Save</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Edit profile" }))
    await screen.findByRole("dialog")
    // Base UI moves focus into the popup, to the first field.
    await waitFor(() =>
      expect(screen.getByRole("textbox", { name: "Full name" })).toHaveFocus()
    )
  },
}

export const ConfirmDelete: Story = {
  args: { showCloseButton: false },
  render: (args) => (
    <Dialog>
      <DialogTrigger render={<Button variant="destructive" />}>
        Delete account
      </DialogTrigger>
      <DialogContent {...args}>
        <DialogHeader>
          <DialogTitle>Delete this account?</DialogTitle>
          <DialogDescription>
            This can&apos;t be undone. All of the account&apos;s data will be
            removed.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <DialogClose render={<Button variant="destructive" />}>
            Delete
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}
