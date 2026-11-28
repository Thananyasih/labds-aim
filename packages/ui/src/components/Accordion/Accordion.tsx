import * as React from "react"
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion"
import { cn } from "cn"
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react"

import styles from "./Accordion.module.css"

type AccordionProps = AccordionPrimitive.Root.Props

function Accordion({ className, ...props }: AccordionProps) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn(styles.accordion, className)}
      {...props}
    />
  )
}

function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(styles.item, className)}
      {...props}
    />
  )
}

type AccordionHeadingLevel = 2 | 3 | 4 | 5 | 6

type AccordionTriggerProps = AccordionPrimitive.Trigger.Props & {
  /** Heading level that wraps the trigger. Match the page outline. */
  headingLevel?: AccordionHeadingLevel
}

const headings = {
  2: <h2 />,
  3: <h3 />,
  4: <h4 />,
  5: <h5 />,
  6: <h6 />,
} satisfies Record<AccordionHeadingLevel, React.ReactElement>

function AccordionTrigger({
  className,
  children,
  headingLevel = 3,
  ...props
}: AccordionTriggerProps) {
  return (
    <AccordionPrimitive.Header
      className={styles.header}
      render={headings[headingLevel]}
    >
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(styles.trigger, className)}
        {...props}
      >
        {children}
        <ChevronDownIcon
          data-slot="accordion-trigger-icon"
          className={cn(styles.icon, styles.iconClosed)}
        />
        <ChevronUpIcon
          data-slot="accordion-trigger-icon"
          className={cn(styles.icon, styles.iconOpen)}
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

function AccordionContent({
  className,
  children,
  ...props
}: AccordionPrimitive.Panel.Props) {
  return (
    <AccordionPrimitive.Panel
      data-slot="accordion-content"
      className={styles.panel}
      {...props}
    >
      <div className={cn(styles.content, className)}>{children}</div>
    </AccordionPrimitive.Panel>
  )
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger }
export type { AccordionHeadingLevel, AccordionProps, AccordionTriggerProps }
