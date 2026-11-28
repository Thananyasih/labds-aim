import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect } from "storybook/test"

import { Badge } from "../Badge"
import { Button } from "../Button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  type CardSize,
} from "./Card"

// `satisfies Record<…>` makes typecheck fail if a size is added to or
// removed from Card without updating these stories.
const sizes = Object.keys({
  default: true,
  sm: true,
} satisfies Record<CardSize, true>) as CardSize[]

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  args: {
    size: "default",
  },
  argTypes: {
    size: { control: "select", options: sizes },
    className: { control: "text" },
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle render={<h3 />}>Team plan</CardTitle>
        <CardDescription>For up to 10 people.</CardDescription>
      </CardHeader>
      <CardContent>Shared projects, comments and version history.</CardContent>
      <CardFooter>
        <Button className="w-full">Choose plan</Button>
      </CardFooter>
    </Card>
  ),
  decorators: [
    (Story) => (
      <div className="w-[22rem]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is editable in the Controls panel. */
export const Playground: Story = {
  play: async ({ canvas }) => {
    // The title renders as a real heading via render={<h3 />}.
    const title = canvas.getByRole("heading", { level: 3, name: "Team plan" })
    const card = title.closest("[data-slot='card']")
    await expect(card).toHaveAttribute("data-size", "default")
  },
}

/** `size="sm"` uses less padding and spacing. */
export const Small: Story = {
  args: { size: "sm" },
}

/** `CardAction` places a control in the header's top-right corner. */
export const WithAction: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle render={<h3 />}>Invoice #1042</CardTitle>
        <CardDescription>Due 12 December</CardDescription>
        <CardAction>
          <Badge variant="secondary">Unpaid</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>Total: 4,200 THB</CardContent>
    </Card>
  ),
}

/** `border-b` on the header and `border-t` on the footer add dividers. */
export const WithDividers: Story = {
  render: (args) => (
    <Card {...args}>
      <CardHeader className="border-b">
        <CardTitle render={<h3 />}>Notifications</CardTitle>
        <CardDescription>Choose what we email you about.</CardDescription>
      </CardHeader>
      <CardContent>Weekly summary, mentions and comments.</CardContent>
      <CardFooter className="justify-end gap-2 border-t">
        <Button variant="outline">Cancel</Button>
        <Button>Save</Button>
      </CardFooter>
    </Card>
  ),
}

export const DarkMode: Story = {
  render: (args) => (
    <div className="grid gap-4">
      {sizes.map((size) => (
        <Card key={size} {...args} size={size}>
          <CardHeader>
            <CardTitle render={<h3 />}>Size: {size}</CardTitle>
            <CardDescription>How this size looks in dark mode.</CardDescription>
          </CardHeader>
          <CardContent>Card content.</CardContent>
        </Card>
      ))}
    </div>
  ),
  globals: { theme: "dark" },
}
