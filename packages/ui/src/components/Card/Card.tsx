"use client"

import * as React from "react"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"

import styles from "./Card.module.css"

type CardSize = "default" | "sm"

type CardProps = React.ComponentProps<"div"> & {
  size?: CardSize
}

function Card({ className, size = "default", ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      data-size={size}
      className={cn(styles.card, className)}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(styles.header, className)}
      {...props}
    />
  )
}

type CardTitleProps = useRender.ComponentProps<"div">

/**
 * Renders a <div> by default. Pass `render={<h3 />}` (or the level that fits
 * the page outline) so the title is a real heading.
 */
function CardTitle({ className, render, ...props }: CardTitleProps) {
  return useRender({
    defaultTagName: "div",
    render,
    props: {
      "data-slot": "card-title",
      className: cn(styles.title, className),
      ...props,
    },
  })
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn(styles.description, className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(styles.action, className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn(styles.content, className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(styles.footer, className)}
      {...props}
    />
  )
}

export {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
}
export type { CardProps, CardSize, CardTitleProps }
