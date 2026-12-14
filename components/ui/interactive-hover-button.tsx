"use client"

import * as React from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

export type InteractiveHoverVariant = "dark" | "green" | "light"

interface BaseProps {
  text: string
  hoverText?: string
  icon?: React.ReactNode
  hoverIcon?: React.ReactNode
  variant?: InteractiveHoverVariant
  className?: string
  fullWidth?: boolean
}

type AnchorProps = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string
  }

type NativeButtonProps = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined
  }

export type InteractiveHoverButtonProps = AnchorProps | NativeButtonProps

const VARIANT_CLASSES: Record<
  InteractiveHoverVariant,
  {
    shell: string
    dot: string
    hoverText: string
  }
> = {
  dark: {
    shell: "border-[#111] bg-[#111] text-white hover:border-[#5fb57a]",
    dot: "bg-[#5fb57a]",
    hoverText: "text-[#111]",
  },
  green: {
    shell: "border-[#111] bg-[#5fb57a] text-[#111] hover:border-[#111]",
    dot: "bg-[#111]",
    hoverText: "text-white",
  },
  light: {
    shell: "border-[#111]/20 bg-white text-[#111] hover:border-[#111]",
    dot: "bg-[#111]",
    hoverText: "text-white",
  },
}

/**
 * Pill CTA button with an expanding dot-to-fill hover sweep inspired by 21st.dev's
 * Interactive Hover Button, styled to match the portfolio's #111 / #5fb57a palette.
 */
export function InteractiveHoverButton(props: InteractiveHoverButtonProps) {
  const {
    text,
    hoverText,
    icon,
    hoverIcon,
    variant = "dark",
    className,
    fullWidth = false,
    ...rest
  } = props

  const styles = VARIANT_CLASSES[variant]
  const resolvedHoverText = hoverText ?? text

  const inner = (
    <>
      <span
        className={cn(
          "relative z-10 inline-flex items-center gap-2 transition-all duration-300 ease-out group-hover/ihb:translate-x-10 group-hover/ihb:opacity-0"
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "h-2 w-2 flex-none rounded-full transition-transform duration-300 group-hover/ihb:scale-0",
            styles.dot
          )}
        />
        {icon && <span className="inline-flex items-center flex-none">{icon}</span>}
        <span>{text}</span>
      </span>

      {/* Expanding dot background sweep */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute left-4 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full opacity-0 transition-all duration-350 ease-out group-hover/ihb:left-0 group-hover/ihb:top-0 group-hover/ihb:h-full group-hover/ihb:w-full group-hover/ihb:translate-y-0 group-hover/ihb:rounded-none group-hover/ihb:opacity-100",
          styles.dot
        )}
      />

      {/* Hover state label + directional icon */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 z-10 flex -translate-x-6 items-center justify-center gap-2 opacity-0 transition-all duration-300 ease-out group-hover/ihb:translate-x-0 group-hover/ihb:opacity-100",
          styles.hoverText
        )}
      >
        <span>{resolvedHoverText}</span>
        {hoverIcon ?? <ArrowRight size={14} className="flex-none" />}
      </span>
    </>
  )

  const sharedClass = cn(
    "group/ihb relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full border px-5 py-2.5 text-xs font-extrabold tracking-tight shadow-sm transition-colors duration-300 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5fb57a] focus-visible:ring-offset-2",
    fullWidth && "w-full",
    styles.shell,
    className
  )

  if (typeof props.href === "string") {
    const { href, ...anchorProps } = rest as Omit<AnchorProps, keyof BaseProps>
    return (
      <a href={href} className={sharedClass} {...anchorProps}>
        {inner}
      </a>
    )
  }

  const buttonProps = rest as Omit<NativeButtonProps, keyof BaseProps>
  return (
    <button type={buttonProps.type ?? "button"} className={sharedClass} {...buttonProps}>
      {inner}
    </button>
  )
}
