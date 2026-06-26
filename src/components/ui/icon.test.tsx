import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"

import { createIcon, Icon } from "./icon"

function DemoSvg(props: React.SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 24 24" {...props} />
}

describe("createIcon (direct usage without Icon wrapper)", () => {
  const DemoIcon = createIcon(DemoSvg, "DemoIcon")

  it("accepts size and color directly", () => {
    render(<DemoIcon size="xl" color="#CF903D" data-testid="icon" />)
    const icon = screen.getByTestId("icon")
    expect(icon).toHaveClass("size-8")
    expect(icon).toHaveStyle({ color: "#CF903D" })
  })

  it("accepts numeric size and tailwind color classes", () => {
    render(<DemoIcon size={48} className="text-error-600" data-testid="icon" />)
    const icon = screen.getByTestId("icon")
    expect(icon).toHaveStyle({ width: "48px", height: "48px" })
    expect(icon).toHaveClass("text-error-600")
  })

  it("sets displayName for devtools", () => {
    expect(DemoIcon.displayName).toBe("DemoIcon")
  })
})

describe("Icon", () => {
  it("applies preset size class", () => {
    render(<Icon icon={DemoSvg} size="lg" data-testid="icon" />)
    expect(screen.getByTestId("icon")).toHaveClass("size-6")
  })

  it("applies numeric size as inline style", () => {
    render(<Icon icon={DemoSvg} size={56} data-testid="icon" />)
    const icon = screen.getByTestId("icon")
    expect(icon).toHaveStyle({ width: "56px", height: "56px" })
    expect(icon.getAttribute("class") ?? "").not.toMatch(/size-/)
  })

  it("applies color via prop and keeps className colors possible", () => {
    render(
      <Icon icon={DemoSvg} color="#CF903D" className="text-error-600" data-testid="icon" />
    )
    const icon = screen.getByTestId("icon")
    expect(icon).toHaveStyle({ color: "#CF903D" })
    expect(icon).toHaveClass("text-error-600")
  })

  it("is aria-hidden by default but accessible with aria-label", () => {
    const { rerender } = render(<Icon icon={DemoSvg} data-testid="icon" />)
    expect(screen.getByTestId("icon")).toHaveAttribute("aria-hidden", "true")
    rerender(<Icon icon={DemoSvg} aria-label="Кошелёк" data-testid="icon" />)
    expect(screen.getByTestId("icon")).not.toHaveAttribute("aria-hidden")
  })
})
