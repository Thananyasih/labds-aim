import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowRightIcon, PlusIcon, SettingsIcon } from "lucide-react"
import { expect, fn } from "storybook/test"

import { Button, type ButtonSize, type ButtonVariant } from "./Button"

// `satisfies Record<…>` makes typecheck fail if a variant/size is added to or
// removed from Button without updating these stories.
const variants = Object.keys({
  default: true,
  outline: true,
  secondary: true,
  ghost: true,
  destructive: true,
  link: true,
} satisfies Record<ButtonVariant, true>) as ButtonVariant[]

const sizes = Object.keys({
  xs: true,
  sm: true,
  default: true,
  lg: true,
  "icon-xs": true,
  "icon-sm": true,
  icon: true,
  "icon-lg": true,
} satisfies Record<ButtonSize, true>) as ButtonSize[]

const textSizes = sizes.filter((size) => !size.startsWith("icon"))
const iconSizes = sizes.filter((size) => size.startsWith("icon"))

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "Save",
    variant: "default",
    size: "default",
    disabled: false,
    onClick: fn(),
  },
  argTypes: {
    variant: { control: "select", options: variants },
    size: { control: "select", options: sizes },
    disabled: { control: "boolean" },
    focusableWhenDisabled: { control: "boolean" },
    children: { control: "text" },
    className: { control: "text" },
    render: { control: false },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is editable in the Controls panel. */
export const Playground: Story = {}

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {textSizes.map((size) => (
        <Button key={size} {...args} size={size}>
          {size}
        </Button>
      ))}
    </div>
  ),
}

/** Square icon-only buttons. They always need an `aria-label`. */
export const IconSizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {iconSizes.map((size) => (
        <Button key={size} {...args} size={size} aria-label="Settings">
          <SettingsIcon />
        </Button>
      ))}
    </div>
  ),
}

/** `data-icon="inline-start|inline-end"` trims the padding on that side. */
export const WithIcons: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args}>
        <PlusIcon data-icon="inline-start" />
        Add
      </Button>
      <Button {...args} variant="outline">
        Next
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
    </div>
  ),
}

// ---------- States ----------

export const Clicked: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Save" })
    await expect(button).toHaveAttribute("data-slot", "button")
    await expect(button).toHaveAttribute("data-variant", "default")
    await expect(button).toHaveAttribute("data-size", "default")
    await userEvent.click(button)
    await expect(args.onClick).toHaveBeenCalledTimes(1)
  },
}

/** Keyboard focus shows the `--ring` border and ring (`:focus-visible`). */
export const KeyboardFocus: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole("button")).toHaveFocus()
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvas }) => {
    const button = canvas.getByRole("button")
    await expect(button).toBeDisabled()
    await expect(button).toHaveAttribute("data-disabled")
  },
}

/** Stays focusable (for a tooltip, say) and uses `aria-disabled`; clicks are ignored. */
export const FocusableWhenDisabled: Story = {
  args: { disabled: true, focusableWhenDisabled: true },
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button")
    await expect(button).toHaveAttribute("aria-disabled", "true")
    await userEvent.tab()
    await expect(button).toHaveFocus()
    await userEvent.keyboard("{Enter}")
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}

/** `aria-invalid="true"`: destructive border and ring. */
export const Invalid: Story = {
  args: { "aria-invalid": true, variant: "outline" },
}

/** `aria-expanded="true"` (e.g. a menu trigger) keeps the pressed background. */
export const Expanded: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      {(["outline", "secondary", "ghost"] as const).map((variant) => (
        <Button key={variant} {...args} variant={variant} aria-expanded>
          {variant}
        </Button>
      ))}
    </div>
  ),
}

export const DarkMode: Story = {
  ...Variants,
  globals: { theme: "dark" },
}

// ---------- Composition ----------

/** `render` + `nativeButton={false}` renders a link with the button's styles. */
export const AsLink: Story = {
  args: {
    variant: "outline",
    nativeButton: false,
    render: <a href="#docs" />,
    children: "Docs",
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("button", { name: "Docs" })
    await expect(link.tagName).toBe("A")
    await expect(link).toHaveAttribute("href", "#docs")
  },
}

/** A utility passed via `className` beats the component's own radius. */
export const ClassNameOverride: Story = {
  args: { className: "rounded-md", children: "Less rounded" },
}
