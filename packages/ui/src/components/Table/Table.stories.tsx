import type { Meta, StoryObj } from "@storybook/react-vite"
import { expect, waitFor } from "storybook/test"

import { Badge } from "../Badge"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "./Table"

const invoices = [
  { id: "INV-001", status: "Paid", method: "Card", amount: "1,200" },
  { id: "INV-002", status: "Pending", method: "Transfer", amount: "850" },
  { id: "INV-003", status: "Unpaid", method: "Card", amount: "2,150" },
]

const meta = {
  title: "Components/Table",
  component: Table,
  tags: ["autodocs"],
  argTypes: {
    className: { control: "text" },
  },
  render: (args) => (
    <Table {...args}>
      <TableCaption>Recent invoices</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount (THB)</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableCell className="font-medium">{invoice.id}</TableCell>
            <TableCell>
              <Badge variant="secondary">{invoice.status}</Badge>
            </TableCell>
            <TableCell>{invoice.method}</TableCell>
            <TableCell className="text-right">{invoice.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">4,200</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
  decorators: [
    (Story) => (
      <div className="w-[36rem]">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Table>

export default meta
type Story = StoryObj<typeof meta>

/** Header, body rows, a total row and a caption. */
export const Playground: Story = {
  play: async ({ canvas }) => {
    const table = canvas.getByRole("table")
    await expect(table).toHaveAccessibleName("Recent invoices")
    // 1 header row + 3 body rows + 1 footer row
    await expect(canvas.getAllByRole("row")).toHaveLength(5)
    // Column headers carry scope="col" by default.
    await expect(
      canvas.getByRole("columnheader", { name: "Invoice" })
    ).toHaveAttribute("scope", "col")
  },
}

/** `data-state="selected"` on a row highlights it. */
export const SelectedRow: Story = {
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead className="text-right">Amount (THB)</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice, index) => (
          <TableRow
            key={invoice.id}
            data-state={index === 1 ? "selected" : undefined}
          >
            <TableCell>{invoice.id}</TableCell>
            <TableCell className="text-right">{invoice.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}

export const DarkMode: Story = {
  globals: { theme: "dark" },
}

/**
 * Narrower than the table, so the container scrolls sideways. It becomes
 * focusable then, so keyboard users can scroll it with the arrow keys.
 */
export const Scrolling: Story = {
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const container = canvasElement.querySelector(
      "[data-slot='table-container']"
    )
    await waitFor(() => expect(container).toHaveAttribute("tabindex", "0"))
  },
}
