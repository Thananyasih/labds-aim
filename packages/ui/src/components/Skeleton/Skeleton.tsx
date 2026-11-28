import * as React from "react"
import { cn } from "cn"

import styles from "./Skeleton.module.css"

type SkeletonProps = React.ComponentProps<"div">

function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      // An empty placeholder: nothing for screen readers to read. Mark the
      // loading region with aria-busy instead (see Skeleton.md).
      aria-hidden="true"
      className={cn(styles.skeleton, className)}
      {...props}
    />
  )
}

export { Skeleton }
export type { SkeletonProps }
