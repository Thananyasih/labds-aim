"use client"

import * as React from "react"
import { cn } from "cn"

import styles from "./Label.module.css"

type LabelProps = React.ComponentProps<"label">

function Label({ className, ...props }: LabelProps) {
  return (
    <label
      data-slot="label"
      className={cn(styles.label, className)}
      {...props}
    />
  )
}

export { Label }
export type { LabelProps }
