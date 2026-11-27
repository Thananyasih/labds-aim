import { useLayoutEffect, useRef, type ReactNode } from "react"
import type { Decorator } from "@storybook/react-vite"

/**
 * Light / dark theme for every story, driven by the `theme` global (the
 * toolbar switcher, or a story's `globals: { theme: "dark" }`).
 *
 * - Story view: toggles `.dark` on <html>, like next-themes does in the app.
 * - Docs pages: every story renders into one document, so toggling <html>
 *   would turn the whole page (and every other canvas) dark. Instead each
 *   story's own canvas (`.docs-story`) gets `.dark`, and <html> stays light.
 *   The tokens are scoped to `.dark`, so only that canvas switches theme.
 */
function CanvasTheme({
  dark,
  docs,
  children,
}: {
  dark: boolean
  docs: boolean
  children: ReactNode
}) {
  const marker = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const root = document.documentElement
    if (docs) {
      root.classList.remove("dark")
      marker.current?.closest(".docs-story")?.classList.toggle("dark", dark)
    } else {
      root.classList.toggle("dark", dark)
    }
  }, [dark, docs])

  return (
    <>
      <span ref={marker} hidden />
      {children}
    </>
  )
}

export const withTheme: Decorator = (Story, context) => (
  <CanvasTheme
    dark={context.globals.theme === "dark"}
    docs={context.viewMode === "docs"}
  >
    <Story />
  </CanvasTheme>
)
