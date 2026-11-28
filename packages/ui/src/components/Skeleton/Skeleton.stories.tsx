import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect } from "storybook/test"

import { Skeleton } from "./Skeleton"

/** Set the size with `className`; the Skeleton has no size of its own. */
const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  args: {
    className: "h-4 w-48",
  },
  argTypes: {
    className: { control: "text" },
  },
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is editable in the Controls panel. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const skeleton = canvasElement.querySelector("[data-slot='skeleton']")
    await expect(skeleton).toBeInTheDocument()
    // Empty placeholder: hidden from screen readers.
    await expect(skeleton).toHaveAttribute("aria-hidden", "true")
  },
}

/**
 * A placeholder for a profile row while it loads. The wrapper that will hold
 * the real content has `aria-busy` until it arrives.
 */
export const ProfileRow: Story = {
  render: () => (
    <div aria-busy="true" className="flex items-center gap-4">
      <Skeleton className="size-12 rounded-full" />
      <div className="grid gap-2">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-4 w-32" />
      </div>
    </div>
  ),
}

/** A placeholder for a card. */
export const CardPlaceholder: Story = {
  render: () => (
    <div className="grid w-72 gap-3">
      <Skeleton className="h-36 w-full rounded-3xl" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  ),
}

export const DarkMode: Story = {
  ...ProfileRow,
  globals: { theme: "dark" },
}
