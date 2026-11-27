import type { Preview } from "@storybook/react-vite"

// Tailwind + the package's tokens, the way a consuming app sets them up.
import "./preview.css"

import { withTheme } from "./CanvasTheme"
import { DocsPage } from "./DocsPage"

const preview: Preview = {
  parameters: {
    layout: "centered",
    controls: { expanded: true, sort: "requiredFirst" },
    // Adds each component's usage doc (<Name>.md) to its Docs page.
    docs: { page: DocsPage },
  },
  // Light / dark switcher in the toolbar. Stories can force one with
  // `globals: { theme: "dark" }`.
  globalTypes: {
    theme: {
      description: "Light or dark theme for the components",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light" },
  decorators: [withTheme],
}

export default preview
