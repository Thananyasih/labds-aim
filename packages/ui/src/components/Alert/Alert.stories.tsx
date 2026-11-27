import type { Meta, StoryObj } from "@storybook/react-vite"
import { AlertCircleIcon, InfoIcon } from "lucide-react"
import { expect } from "storybook/test"

import { Button } from "../Button"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
  type AlertVariant,
} from "./Alert"

// `satisfies Record<…>` makes typecheck fail if a variant is added to or
// removed from Alert without updating these stories.
const variants = Object.keys({
  default: true,
  destructive: true,
} satisfies Record<AlertVariant, true>) as AlertVariant[]

const meta = {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
  args: {
    variant: "default",
  },
  argTypes: {
    variant: { control: "select", options: variants },
    className: { control: "text" },
  },
  render: (args) => (
    <Alert {...args}>
      <InfoIcon />
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>
        Your trial ends in 3 days. Add a payment method to keep your projects.
      </AlertDescription>
    </Alert>
  ),
  decorators: [
    (Story) => (
      <div className="w-[28rem]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is editable in the Controls panel. */
export const Playground: Story = {
  play: async ({ canvas }) => {
    const alert = canvas.getByRole("alert")
    await expect(alert).toHaveAttribute("data-variant", "default")
    await expect(alert).toHaveTextContent("Heads up")
  },
}

export const Destructive: Story = {
  args: { variant: "destructive" },
  render: (args) => (
    <Alert {...args}>
      <AlertCircleIcon />
      <AlertTitle>Payment failed</AlertTitle>
      <AlertDescription>
        We couldn&apos;t charge your card. Check its details and try again.
      </AlertDescription>
    </Alert>
  ),
}

/** Without an icon, the text uses the full width. */
export const WithoutIcon: Story = {
  render: (args) => (
    <Alert {...args}>
      <AlertTitle>Changes saved</AlertTitle>
      <AlertDescription>Your profile is up to date.</AlertDescription>
    </Alert>
  ),
}

/** `AlertAction` places a control in the top-right corner. */
export const WithAction: Story = {
  render: (args) => (
    <Alert {...args}>
      <InfoIcon />
      <AlertTitle>New version available</AlertTitle>
      <AlertDescription>Reload to get the latest features.</AlertDescription>
      <AlertAction>
        <Button size="xs" variant="outline">
          Reload
        </Button>
      </AlertAction>
    </Alert>
  ),
}

export const DarkMode: Story = {
  render: (args) => (
    <div className="grid gap-3">
      {variants.map((variant) => (
        <Alert key={variant} {...args} variant={variant}>
          <InfoIcon />
          <AlertTitle>{variant}</AlertTitle>
          <AlertDescription>
            How this variant looks in dark mode.
          </AlertDescription>
        </Alert>
      ))}
    </div>
  ),
  globals: { theme: "dark" },
}
