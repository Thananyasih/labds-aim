import { fileURLToPath } from "node:url"

import type { StorybookConfig } from "@storybook/react-vite"
import tailwindcss from "@tailwindcss/vite"

const uiSrc = fileURLToPath(
  new URL("../../../packages/ui/src/", import.meta.url)
)

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  // Stories sit next to each component in packages/ui.
  stories: ["../../../packages/ui/src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-themes"],
  staticDirs: ["../public"],
  async viteFinal(config) {
    // Compiles the @apply / @reference rules in the components' CSS Modules
    // and the utilities in preview.css.
    config.plugins = [...(config.plugins ?? []), tailwindcss()]
    // Load the library from source (not dist) so edits hot-reload without a build.
    config.resolve ??= {}
    config.resolve.alias = [
      { find: /^@thananya\/lab-ds$/, replacement: `${uiSrc}index.ts` },
      ...(Array.isArray(config.resolve.alias) ? config.resolve.alias : []),
    ]
    // Components keep "use client" for Next.js; it means nothing in the
    // Storybook bundle, so silence Rollup's warning about it.
    config.build ??= {}
    config.build.rollupOptions ??= {}
    config.build.rollupOptions.onwarn = (warning, warn) => {
      if (warning.code === "MODULE_LEVEL_DIRECTIVE") return
      warn(warning)
    }
    return config
  },
}

export default config
