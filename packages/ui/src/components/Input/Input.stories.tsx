import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fireEvent, fn } from "storybook/test"

import { Label } from "../Label"
import { Input } from "./Input"

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  args: {
    type: "text",
    placeholder: "Full name",
    disabled: false,
    onChange: fn(),
  },
  argTypes: {
    type: {
      control: "select",
      options: ["text", "email", "password", "tel", "search", "number", "file"],
    },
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
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is editable in the Controls panel. */
export const Playground: Story = {}

export const Types: Story = {
  render: (args) => (
    <div className="grid gap-6">
      <div className="grid gap-2">
        <Label htmlFor="input-email">Email</Label>
        <Input
          {...args}
          id="input-email"
          type="email"
          placeholder="you@example.com"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="input-password">Password</Label>
        <Input
          {...args}
          id="input-password"
          type="password"
          defaultValue="password123"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="input-file">Upload a file</Label>
        <Input {...args} id="input-file" type="file" placeholder={undefined} />
      </div>
    </div>
  ),
}

// ---------- States ----------

/**
 * Uses `fireEvent.change`, not `userEvent.type`: simulated typing never reaches
 * React's `onChange` on Base UI's Input (real keyboard input does).
 */
export const Typing: Story = {
  play: async ({ args, canvas }) => {
    const input = canvas.getByPlaceholderText("Full name")
    await expect(input).toHaveAttribute("data-slot", "input")
    await fireEvent.change(input, { target: { value: "Jane Doe" } })
    await expect(input).toHaveValue("Jane Doe")
    await expect(args.onChange).toHaveBeenCalledTimes(1)
  },
}

/** Keyboard focus shows the `--ring` border and ring (`:focus-visible`). */
export const KeyboardFocus: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole("textbox")).toHaveFocus()
  },
}

export const Disabled: Story = {
  args: { disabled: true, defaultValue: "Read only" },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox")
    await expect(input).toBeDisabled()
    await userEvent.tab()
    await expect(input).not.toHaveFocus()
  },
}

/** `aria-invalid` gives a destructive border and ring; link the hint with `aria-describedby`. */
export const Invalid: Story = {
  render: (args) => (
    <div className="grid gap-2">
      <Label htmlFor="input-email-invalid">Email</Label>
      <Input
        {...args}
        id="input-email-invalid"
        type="email"
        aria-invalid
        defaultValue="jane@"
        aria-describedby="input-email-hint"
      />
      <p id="input-email-hint" className="text-xs text-destructive">
        Enter a valid email address.
      </p>
    </div>
  ),
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox", { name: "Email" })
    await expect(input).toBeInvalid()
    await expect(input).toHaveAccessibleDescription(
      "Enter a valid email address."
    )
  },
}

export const DarkMode: Story = {
  ...Types,
  globals: { theme: "dark" },
}

/** A utility passed via `className` beats the component's own radius. */
export const ClassNameOverride: Story = {
  args: { className: "rounded-md", placeholder: "Less rounded" },
}
