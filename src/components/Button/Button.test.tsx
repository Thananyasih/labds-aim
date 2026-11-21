import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

import { Button } from "./Button"

describe("Button", () => {
  it("renders a button and handles clicks", async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Save</Button>)

    await userEvent.click(screen.getByRole("button", { name: "Save" }))

    expect(onClick).toHaveBeenCalledOnce()
  })

  it("renders variant and size as data attributes", () => {
    render(<Button>Default</Button>)
    const button = screen.getByRole("button", { name: "Default" })

    expect(button).toHaveAttribute("data-slot", "button")
    expect(button).toHaveAttribute("data-variant", "default")
    expect(button).toHaveAttribute("data-size", "default")
  })

  it("passes a caller className through", () => {
    render(
      <Button variant="destructive" size="sm" className="w-full">
        Delete
      </Button>
    )
    const button = screen.getByRole("button", { name: "Delete" })

    expect(button).toHaveClass("w-full")
    expect(button).toHaveAttribute("data-variant", "destructive")
    expect(button).toHaveAttribute("data-size", "sm")
  })

  it("renders another element through the render prop", () => {
    render(
      <Button nativeButton={false} render={<a href="/docs" />}>
        Docs
      </Button>
    )
    // Base UI gives a non-native button role="button".
    const link = screen.getByRole("button", { name: "Docs" })

    expect(link.tagName).toBe("A")
    expect(link).toHaveAttribute("href", "/docs")
    expect(link).toHaveAttribute("data-slot", "button")
  })
})
