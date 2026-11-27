import type { Preview } from "@storybook/react-vite"
import { withThemeByClassName } from "@storybook/addon-themes"

// Tailwind + the package's tokens, the way a consuming app sets them up.
import "./preview.css"

import { DocsPage } from "./DocsPage"

const preview: Preview = {
  parameters: {
    layout: "centered",
    controls: { expanded: true, sort: "requiredFirst" },
    // Adds each component's usage doc (<Name>.md) to its Docs page.
    docs: { page: DocsPage },
  },
  decorators: [
    // Toggles the `.dark` class on <html>, like next-themes does in the app.
    withThemeByClassName({
      themes: { light: "", dark: "dark" },
      defaultTheme: "light",
    }),
  ],
}

export default preview
