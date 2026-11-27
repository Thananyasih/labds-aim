import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn, screen, waitFor } from "storybook/test"

import { Label } from "../Label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./Select"

const fruits = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
  { label: "Grapes", value: "grapes" },
]

/**
 * Stories target `SelectTrigger`, whose `size` prop is the Select's only
 * visual option. The list renders in a portal on `document.body`, so play
 * functions query it with `screen`, not `canvas`.
 */
const meta = {
  title: "Components/Select",
  component: SelectTrigger,
  tags: ["autodocs"],
  args: {
    size: "default",
  },
  argTypes: {
    size: { control: "select", options: ["sm", "default"] },
    className: { control: "text" },
  },
  render: (args) => (
    <div className="grid gap-2">
      <Label htmlFor="select-fruit">Fruit</Label>
      <Select items={fruits} onValueChange={fn()}>
        <SelectTrigger {...args} id="select-fruit" className="w-48">
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {fruits.map((fruit) => (
              <SelectItem key={fruit.value} value={fruit.value}>
                {fruit.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  ),
} satisfies Meta<typeof SelectTrigger>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is editable in the Controls panel. */
export const Playground: Story = {}

export const Choosing: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("combobox", { name: "Fruit" })
    await expect(trigger).toHaveTextContent("Select a fruit")
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole("option", { name: "Banana" }))
    await waitFor(() => expect(trigger).toHaveTextContent("Banana"))
  },
}

export const GroupsAndSeparator: Story = {
  render: (args) => (
    <Select>
      <SelectTrigger {...args} aria-label="Food" className="w-48">
        <SelectValue placeholder="Select food" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruit</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Vegetables</SelectLabel>
          <SelectItem value="carrot">Carrot</SelectItem>
          <SelectItem value="leek" disabled>
            Leek (out of stock)
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      {(["sm", "default"] as const).map((size) => (
        <Select key={size}>
          <SelectTrigger
            {...args}
            size={size}
            aria-label={size}
            className="w-40"
          >
            <SelectValue placeholder={size} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="a">Option A</SelectItem>
            <SelectItem value="b">Option B</SelectItem>
          </SelectContent>
        </Select>
      ))}
    </div>
  ),
}

/** `aria-invalid` on the trigger gives a destructive border and ring. */
export const Invalid: Story = {
  args: { "aria-invalid": true },
}

export const Disabled: Story = {
  render: (args) => (
    <Select disabled>
      <SelectTrigger {...args} aria-label="Fruit" className="w-48">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
      </SelectContent>
    </Select>
  ),
}

/**
 * Rendered open so the list can be inspected. Hidden from the Docs page,
 * where an open list would cover other stories.
 */
export const Open: Story = {
  tags: ["!autodocs"],
  render: (args) => (
    <Select defaultOpen defaultValue="banana" items={fruits}>
      <SelectTrigger {...args} aria-label="Fruit" className="w-48">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {fruits.map((fruit) => (
          <SelectItem key={fruit.value} value={fruit.value}>
            {fruit.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
}

export const OpenDarkMode: Story = {
  ...Open,
  globals: { theme: "dark" },
}
