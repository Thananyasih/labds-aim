import {
  Controls,
  Description,
  Heading,
  Markdown,
  Primary,
  Source,
  Stories,
  Subheading,
  Subtitle,
  Title,
  useOf,
} from "@storybook/addon-docs/blocks"

const PACKAGE = "@thananyasih/lab-ds"

const COMPONENTS = "../../../packages/ui/src/components"

// Every component's usage doc (components/<Name>/<name>.md), as raw Markdown.
const guidelines = import.meta.glob(
  "../../../packages/ui/src/components/*/*.md",
  { query: "?raw", import: "default", eager: true }
) as Record<string, string>

// Every component's source (components/<Name>/<Name>.tsx), as raw text, so the
// Usage section can list exactly what the component exports.
const sources = import.meta.glob(
  [
    "../../../packages/ui/src/components/*/*.tsx",
    "!../../../packages/ui/src/components/*/*.stories.tsx",
    "!../../../packages/ui/src/components/*/*.test.tsx",
  ],
  { query: "?raw", import: "default", eager: true }
) as Record<string, string>

/** "Components/Select" → "Select", the component's folder name. */
function componentName(title: string) {
  return title.split("/").at(-1) ?? title
}

/** The file in components/<name>/ with one of the given extensions. */
function findFile(files: Record<string, string>, name: string) {
  return Object.entries(files).find(
    ([path]) =>
      path.startsWith(`${COMPONENTS}/${name}/`) &&
      path.split("/").at(-1)?.toLowerCase().startsWith(name.toLowerCase())
  )?.[1]
}

/** Names inside `export { … }` (values) and `export type { … }` (types). */
function exportedNames(source: string, kind: "value" | "type") {
  const pattern =
    kind === "type" ? /export type \{([^}]*)\}/g : /export \{([^}]*)\}/g
  return [...source.matchAll(pattern)]
    .flatMap((match) => match[1]!.split(","))
    .map((name) => name.trim())
    .filter(Boolean)
}

/** Wraps a long import list over several lines, like Prettier would. */
function importLine(names: string[], typeOnly = false) {
  const keyword = typeOnly ? "import type" : "import"
  const oneLine = `${keyword} { ${names.join(", ")} } from "${PACKAGE}"`
  if (oneLine.length <= 80) return oneLine
  return `${keyword} {\n${names.map((n) => `  ${n},`).join("\n")}\n} from "${PACKAGE}"`
}

function Usage() {
  const { preparedMeta } = useOf("meta")
  const name = componentName(preparedMeta.title)
  const source = findFile(sources, name)
  if (!source) return null

  const values = exportedNames(source, "value")
  const types = exportedNames(source, "type")
  const isClient = /^\s*["']use client["']/.test(source)

  return (
    <>
      <Heading>Usage</Heading>

      <Subheading>1. Install the package</Subheading>
      <p>
        Once per app. Peer dependencies: <code>react</code> 19,{" "}
        <code>react-dom</code> 19 and <code>tailwindcss</code> 4.
      </p>
      <Source language="bash" dark code={`pnpm add ${PACKAGE}`} />
      <p>
        {/* TODO: remove once the package is published. */}
        The package isn&apos;t on npm yet: publishing is planned for Week 4.
        Until then, apps install it from this repository as a local dependency.
      </p>

      <Subheading>2. Add the stylesheet</Subheading>
      <p>
        Once per app, in the CSS file that imports Tailwind (in Next.js,{" "}
        <code>app/globals.css</code>). Adjust the <code>@source</code> path so
        it&apos;s relative to that file.
      </p>
      <Source
        language="css"
        dark
        code={`@import "tailwindcss";
@import "${PACKAGE}/styles.css";

/* Let Tailwind find the utility classes used inside the package */
@source "../node_modules/${PACKAGE}/dist";`}
      />

      <Subheading>3. Import {name}</Subheading>
      <p>
        Always import from the package root, never from files inside{" "}
        <code>dist/</code>.
      </p>
      <Source
        language="tsx"
        dark
        code={[
          importLine(values),
          ...(types.length ? [importLine(types, true)] : []),
        ].join("\n")}
      />

      <Subheading>4. Use it</Subheading>
      <p>
        Copy the Example under Guidelines below, or open &quot;Show code&quot;
        on any story. Pass Tailwind utilities through <code>className</code> to
        override a style, and compose with the <code>render</code> prop (not{" "}
        <code>asChild</code>).
      </p>
      <p>
        {isClient ? (
          <>
            <strong>Next.js:</strong> {name} is a client component. You can
            still render it from a Server Component, but event handlers and
            state need a Client Component (<code>&quot;use client&quot;</code>
            ).
          </>
        ) : (
          <>
            <strong>Next.js:</strong> {name} can render in a Server Component.
            Event handlers such as <code>onClick</code> still need a Client
            Component (<code>&quot;use client&quot;</code>).
          </>
        )}
      </p>
    </>
  )
}

/** The usage doc in the component's own folder, ready to render. */
function findGuideline(title: string) {
  return (
    findFile(guidelines, componentName(title))
      // Drop the doc's "# Name" heading: the Docs page already shows the title.
      ?.replace(/^# .*\n+/, "")
      // Nest the doc's sections under the page's "Guidelines" heading.
      .replace(/^(#{2,5}) /gm, "#$1 ")
  )
}

function Guidelines() {
  const { preparedMeta } = useOf("meta")
  const guideline = findGuideline(preparedMeta.title)
  if (!guideline) return null
  return (
    <>
      <Heading>Guidelines</Heading>
      <div className="docs-guidelines">
        <Markdown>{guideline}</Markdown>
      </div>
    </>
  )
}

/**
 * Autodocs page for every component: live preview, how to import and use it,
 * its usage guidelines (<Name>.md), the props table, then every story.
 */
export function DocsPage() {
  return (
    <>
      <Title />
      <Subtitle />
      <Description />
      <Primary />
      <Usage />
      <Guidelines />
      <Heading>Props</Heading>
      <Controls />
      <Stories />
    </>
  )
}
