"use client"

import { Separator as SeparatorPrimitive } from "@base-ui/react/separator"
import { cn } from "cn"

import styles from "./Separator.module.css"

type SeparatorProps = SeparatorPrimitive.Props & {
  /**
   * A purely visual line: hidden from screen readers (role="none").
   * Leave false when the line separates sections of content.
   */
  decorative?: boolean
}

function Separator({
  className,
  orientation = "horizontal",
  decorative = false,
  ...props
}: SeparatorProps) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(styles.separator, className)}
      {...props}
      {...(decorative && { role: "none", "aria-orientation": undefined })}
    />
  )
}

export { Separator }
export type { SeparatorProps }
