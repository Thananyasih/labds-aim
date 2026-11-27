import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, fn } from "storybook/test"

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  type TabsListVariant,
} from "./Tabs"

// `satisfies Record<…>` makes typecheck fail if a variant is added to or
// removed from TabsList without updating these stories.
const variants = Object.keys({
  default: true,
  line: true,
} satisfies Record<TabsListVariant, true>) as TabsListVariant[]

function Panels() {
  return (
    <>
      <TabsContent value="account">Update your name and email.</TabsContent>
      <TabsContent value="password">Change your password.</TabsContent>
      <TabsContent value="billing">Manage your plan and invoices.</TabsContent>
    </>
  )
}

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  args: {
    defaultValue: "account",
    orientation: "horizontal",
    onValueChange: fn(),
  },
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
    className: { control: "text" },
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="billing" disabled>
          Billing
        </TabsTrigger>
      </TabsList>
      <Panels />
    </Tabs>
  ),
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

/** Every prop is editable in the Controls panel. */
export const Playground: Story = {}

export const Switching: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const password = canvas.getByRole("tab", { name: "Password" })
    await expect(canvas.getByRole("tab", { name: "Account" })).toHaveAttribute(
      "aria-selected",
      "true"
    )
    await userEvent.click(password)
    await expect(password).toHaveAttribute("aria-selected", "true")
    // The previous panel can stay mounted during its exit transition, so check
    // the new panel by its text rather than expecting a single tabpanel.
    await expect(canvas.getByText("Change your password.")).toBeVisible()
    await expect(args.onValueChange).toHaveBeenCalledTimes(1)
  },
}

/** Arrow keys move between tabs; disabled tabs are skipped. */
export const Keyboard: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole("tab", { name: "Account" })).toHaveFocus()
    await userEvent.keyboard("{ArrowRight}")
    await expect(canvas.getByRole("tab", { name: "Password" })).toHaveFocus()
  },
}

export const Variants: Story = {
  render: (args) => (
    <div className="grid gap-8">
      {variants.map((variant) => (
        <Tabs key={variant} {...args}>
          <TabsList variant={variant}>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
          </TabsList>
          <Panels />
        </Tabs>
      ))}
    </div>
  ),
}

export const Vertical: Story = {
  args: { orientation: "vertical" },
}

export const DarkMode: Story = {
  ...Variants,
  globals: { theme: "dark" },
}
