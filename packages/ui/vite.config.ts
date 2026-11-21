/// <reference types="vitest/config" />
import { resolve } from "node:path"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"
import dts from "vite-plugin-dts"
import pkg from "./package.json" with { type: "json" }

// Everything in dependencies/peerDependencies stays external: consumers must
// share one copy of React, and Base UI etc. are resolved from their node_modules.
const external = [
  ...Object.keys(pkg.dependencies),
  ...Object.keys(pkg.peerDependencies),
]

export default defineConfig({
  plugins: [
    react(),
    // Compiles `@apply` / `@reference` inside the *.module.css files.
    tailwindcss(),
    dts({
      tsconfigPath: "./tsconfig.build.json",
      entryRoot: "src",
    }),
  ],
  css: {
    modules: {
      // Stable, readable, collision-resistant class names in the shipped CSS.
      generateScopedName: "lab-ds-[name]__[local]_[hash:base64:5]",
    },
  },
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/index.ts"),
      formats: ["es"],
      // All CSS Modules output is extracted into one file, dist/components.css,
      // which dist/styles.css imports. JS files don't import CSS.
      cssFileName: "components",
    },
    sourcemap: false,
    // Readable output for consumers; their bundler minifies.
    minify: false,
    cssMinify: false,
    emptyOutDir: true,
    rollupOptions: {
      external: (id) =>
        external.some((dep) => id === dep || id.startsWith(`${dep}/`)) ||
        id === "react/jsx-runtime",
      // One output file per source module so per-component "use client"
      // directives survive (Rolldown keeps them) and consumers can tree-shake.
      output: {
        preserveModules: true,
        preserveModulesRoot: "src",
        entryFileNames: "[name].js",
      },
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    css: false,
  },
})
