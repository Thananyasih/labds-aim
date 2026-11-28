"use client"

import * as React from "react"
import { cn } from "cn"

import styles from "./Table.module.css"

type TableProps = React.ComponentProps<"table">
type TableHeaderProps = React.ComponentProps<"thead">
type TableBodyProps = React.ComponentProps<"tbody">
type TableFooterProps = React.ComponentProps<"tfoot">
type TableRowProps = React.ComponentProps<"tr">
type TableHeadProps = React.ComponentProps<"th">
type TableCellProps = React.ComponentProps<"td">
type TableCaptionProps = React.ComponentProps<"caption">

/**
 * When the table is wider than its container, the container scrolls and must
 * be reachable by keyboard (WCAG 2.1.1), so it gets tabIndex 0 only then.
 */
function useScrollable<T extends HTMLElement>() {
  const ref = React.useRef<T>(null)
  const [scrollable, setScrollable] = React.useState(false)
  React.useEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === "undefined") return
    const check = () => setScrollable(el.scrollWidth > el.clientWidth)
    check()
    const observer = new ResizeObserver(check)
    observer.observe(el)
    if (el.firstElementChild) observer.observe(el.firstElementChild)
    return () => observer.disconnect()
  }, [])
  return [ref, scrollable] as const
}

function Table({ className, ...props }: TableProps) {
  const [ref, scrollable] = useScrollable<HTMLDivElement>()
  return (
    <div
      ref={ref}
      data-slot="table-container"
      className={styles.container}
      tabIndex={scrollable ? 0 : undefined}
    >
      <table
        data-slot="table"
        className={cn(styles.table, className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: TableHeaderProps) {
  return (
    <thead
      data-slot="table-header"
      className={cn(styles.header, className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: TableBodyProps) {
  return (
    <tbody
      data-slot="table-body"
      className={cn(styles.body, className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: TableFooterProps) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(styles.footer, className)}
      {...props}
    />
  )
}

function TableRow({ className, ...props }: TableRowProps) {
  return (
    <tr
      data-slot="table-row"
      className={cn(styles.row, className)}
      {...props}
    />
  )
}

function TableHead({ className, ...props }: TableHeadProps) {
  return (
    <th
      scope="col"
      data-slot="table-head"
      className={cn(styles.head, className)}
      {...props}
    />
  )
}

function TableCell({ className, ...props }: TableCellProps) {
  return (
    <td
      data-slot="table-cell"
      className={cn(styles.cell, className)}
      {...props}
    />
  )
}

function TableCaption({ className, ...props }: TableCaptionProps) {
  return (
    <caption
      data-slot="table-caption"
      className={cn(styles.caption, className)}
      {...props}
    />
  )
}

export {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
}
export type {
  TableProps,
  TableBodyProps,
  TableCaptionProps,
  TableCellProps,
  TableFooterProps,
  TableHeadProps,
  TableHeaderProps,
  TableRowProps,
}
