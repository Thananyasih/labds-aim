import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect } from "storybook/test"

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
  type AvatarSize,
} from "./Avatar"

// `satisfies Record<…>` makes typecheck fail if a size is added to or
// removed from Avatar without updating these stories.
const sizes = Object.keys({
  sm: true,
  default: true,
  lg: true,
} satisfies Record<AvatarSize, true>) as AvatarSize[]

// Inline SVG so the stories don't depend on a network image.
const photo =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#c2703d"/><circle cx="20" cy="16" r="7" fill="#fbe9dc"/><rect x="8" y="26" width="24" height="16" rx="8" fill="#fbe9dc"/></svg>'
  )

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  args: {
    size: "default",
  },
  argTypes: {
    size: { control: "select", options: sizes },
    className: { control: "text" },
  },
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src={photo} alt="Jane Doe" />
      <AvatarFallback>JD</AvatarFallback>
    </Avatar>
  ),
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is editable in the Controls panel. */
export const Playground: Story = {
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByRole("img", { name: "Jane Doe" })
    ).toBeVisible()
  },
}

/** Initials show when there's no image, or while it loads or fails. */
export const Fallback: Story = {
  render: (args) => (
    <Avatar {...args}>
      <AvatarFallback>JD</AvatarFallback>
    </Avatar>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("JD")).toBeVisible()
  },
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      {sizes.map((size) => (
        <Avatar key={size} {...args} size={size}>
          <AvatarFallback>
            {size === "default" ? "MD" : size.toUpperCase()}
          </AvatarFallback>
        </Avatar>
      ))}
    </div>
  ),
}

/** A status dot in the bottom-right corner. */
export const WithBadge: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      {sizes.map((size) => (
        <Avatar key={size} {...args} size={size}>
          <AvatarImage src={photo} alt="Jane Doe" />
          <AvatarFallback>JD</AvatarFallback>
          <AvatarBadge aria-label="Online" />
        </Avatar>
      ))}
    </div>
  ),
}

/** Overlapping avatars with a "+N" count at the end. */
export const Group: Story = {
  render: (args) => (
    <AvatarGroup>
      {["AB", "CD", "EF"].map((initials) => (
        <Avatar key={initials} {...args}>
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
      ))}
      <AvatarGroupCount>+4</AvatarGroupCount>
    </AvatarGroup>
  ),
}

export const DarkMode: Story = {
  ...WithBadge,
  globals: { theme: "dark" },
}
