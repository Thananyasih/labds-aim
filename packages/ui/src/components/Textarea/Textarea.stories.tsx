import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fireEvent, fn } from "storybook/test"

import { Label } from "../Label"
import { Textarea } from "./Textarea"

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  args: {
    placeholder: "Tell us a little about yourself",
    disabled: false,
    onChange: fn(),
  },
  argTypes: {
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
    "aria-invalid": { control: "boolean" },
    className: { control: "text" },
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is editable in the Controls panel. */
export const Playground: Story = {}

export const WithLabel: Story = {
  render: (args) => (
    <div className="grid gap-2">
      <Label htmlFor="textarea-bio">Bio</Label>
      <Textarea {...args} id="textarea-bio" />
    </div>
  ),
}

/** The field grows with its content (no scrollbar until it hits a max height). */
export const GrowsWithContent: Story = {
  args: {
    defaultValue:
      "Line one\nLine two\nLine three\nLine four\nThe field keeps growing as you type more lines.",
  },
}

// ---------- States ----------

export const Typing: Story = {
  play: async ({ args, canvas }) => {
    const textarea = canvas.getByRole("textbox")
    await expect(textarea).toHaveAttribute("data-slot", "textarea")
    await fireEvent.change(textarea, { target: { value: "Hello" } })
    await expect(textarea).toHaveValue("Hello")
    await expect(args.onChange).toHaveBeenCalledTimes(1)
  },
}

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "Read only" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox")).toBeDisabled()
  },
}

/** `aria-invalid` gives a destructive border and ring; link the hint with `aria-describedby`. */
export const Invalid: Story = {
  render: (args) => (
    <div className="grid gap-2">
      <Label htmlFor="textarea-invalid">Message</Label>
      <Textarea
        {...args}
        id="textarea-invalid"
        aria-invalid
        aria-describedby="textarea-invalid-hint"
      />
      <p id="textarea-invalid-hint" className="text-xs text-destructive">
        Enter a message.
      </p>
    </div>
  ),
  play: async ({ canvas }) => {
    const textarea = canvas.getByRole("textbox", { name: "Message" })
    await expect(textarea).toBeInvalid()
    await expect(textarea).toHaveAccessibleDescription("Enter a message.")
  },
}

export const DarkMode: Story = {
  ...WithLabel,
  globals: { theme: "dark" },
}
