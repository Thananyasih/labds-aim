"use client"

import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "cn"

import styles from "./Slider.module.css"

type SliderProps = SliderPrimitive.Root.Props &
  Pick<SliderPrimitive.Thumb.Props, "getAriaLabel" | "getAriaValueText">

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  getAriaLabel,
  getAriaValueText,
  "aria-label": ariaLabel,
  ...props
}: SliderProps) {
  // One thumb per value: pass an array (e.g. [20, 80]) for a range. With no
  // value, show a single thumb at `min`.
  const values = Array.isArray(value)
    ? value
    : Array.isArray(defaultValue)
      ? defaultValue
      : [min]

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn(styles.slider, className)}
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      thumbAlignment="edge"
      {...props}
    >
      <SliderPrimitive.Control className={styles.control}>
        <SliderPrimitive.Track
          data-slot="slider-track"
          className={styles.track}
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className={styles.range}
          />
        </SliderPrimitive.Track>
        {Array.from({ length: values.length }, (_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            // Each thumb's <input> is what screen readers focus, so it needs
            // the name: getAriaLabel(index) for ranges, else the aria-label.
            aria-label={getAriaLabel ? undefined : ariaLabel}
            getAriaLabel={getAriaLabel}
            getAriaValueText={getAriaValueText}
            className={styles.thumb}
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
export type { SliderProps }
