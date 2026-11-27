import type { Meta, StoryObj } from "@storybook/react-vite"
import { Trash2Icon } from "lucide-react"
import { expect, screen, waitFor } from "storybook/test"

import { Button } from "../Button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
  type AlertDialogSize,
} from "./AlertDialog"

// `satisfies Record<…>` makes typecheck fail if a size is added to or
// removed from AlertDialog without updating these stories.
const sizes = Object.keys({
  default: true,
  sm: true,
} satisfies Record<AlertDialogSize, true>) as AlertDialogSize[]

/**
 * Stories target `AlertDialogContent`, whose `size` prop is the main option.
 * The popup renders in a portal on `document.body`, so play functions query
 * it with `screen`, not `canvas`.
 */
const meta = {
  title: "Components/AlertDialog",
  component: AlertDialogContent,
  tags: ["autodocs"],
  args: {
    size: "default",
  },
  argTypes: {
    size: { control: "select", options: sizes },
    className: { control: "text" },
  },
  render: (args) => (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="destructive" />}>
        Delete project
      </AlertDialogTrigger>
      <AlertDialogContent {...args}>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
          <AlertDialogDescription>
            All files and comments will be removed. You can&apos;t undo this.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
} satisfies Meta<typeof AlertDialogContent>

export default meta
type Story = StoryObj<typeof meta>

/** Click the trigger; `size` is editable in Controls. */
export const Playground: Story = {}

/** `AlertDialogMedia` shows an icon beside (or above) the title. */
export const WithMedia: Story = {
  render: (args) => (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="outline" />}>
        Delete file
      </AlertDialogTrigger>
      <AlertDialogContent {...args}>
        <AlertDialogHeader>
          <AlertDialogMedia>
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>Delete report.pdf?</AlertDialogTitle>
          <AlertDialogDescription>
            It moves to the bin for 30 days.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
}

/** Rendered open so the popup can be inspected. Hidden from the Docs page. */
export const Open: Story = {
  tags: ["!autodocs"],
  render: (args) => (
    <AlertDialog defaultOpen>
      <AlertDialogTrigger render={<Button variant="destructive" />}>
        Delete project
      </AlertDialogTrigger>
      <AlertDialogContent {...args}>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this project?</AlertDialogTitle>
          <AlertDialogDescription>
            All files and comments will be removed. You can&apos;t undo this.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
}

export const OpenSmall: Story = {
  ...Open,
  args: { size: "sm" },
}

export const OpenDarkMode: Story = {
  ...Open,
  globals: { theme: "dark" },
}

/** Cancel closes it. It has the alertdialog role and its title as its name. */
export const CancelCloses: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Delete project" })
    await userEvent.click(trigger)
    const dialog = await screen.findByRole("alertdialog")
    await expect(dialog).toHaveAccessibleName("Delete this project?")
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }))
    await waitFor(() =>
      expect(trigger).toHaveAttribute("aria-expanded", "false")
    )
  },
}
