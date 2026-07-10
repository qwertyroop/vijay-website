import React, { type ComponentPropsWithoutRef, type CSSProperties } from "react"

import { cn } from "@/lib/utils"

type ShimmerButtonBaseProps = {
  shimmerColor?: string
  shimmerSize?: string
  borderRadius?: string
  shimmerDuration?: string
  background?: string
  className?: string
  children?: React.ReactNode
}

type ShimmerButtonAsButton = ShimmerButtonBaseProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof ShimmerButtonBaseProps> & {
    href?: undefined
  }

type ShimmerButtonAsLink = ShimmerButtonBaseProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof ShimmerButtonBaseProps> & {
    href: string
  }

export type ShimmerButtonProps = ShimmerButtonAsButton | ShimmerButtonAsLink

export const ShimmerButton = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ShimmerButtonProps
>(
  (
    {
      shimmerColor = "#ffffff",
      shimmerSize = "0.05em",
      shimmerDuration = "3s",
      borderRadius = "100px",
      background = "rgba(0, 0, 0, 1)",
      className,
      children,
      ...props
    },
    ref
  ) => {
    const style = {
      "--spread": "90deg",
      "--shimmer-color": shimmerColor,
      "--radius": borderRadius,
      "--speed": shimmerDuration,
      "--cut": shimmerSize,
      "--bg": background,
      "--inset-glow": `color-mix(in srgb, ${shimmerColor} 12%, transparent)`,
      "--inset-glow-hover": `color-mix(in srgb, ${shimmerColor} 25%, transparent)`,
      "--inset-glow-active": `color-mix(in srgb, ${shimmerColor} 25%, transparent)`,
    } as CSSProperties

    const classes = cn(
      "group relative z-0 flex cursor-pointer items-center justify-center overflow-hidden [border-radius:var(--radius)] border border-white/10 px-6 py-3 whitespace-nowrap text-white [background:var(--bg)]",
      "transform-gpu transition-transform duration-300 ease-in-out active:translate-y-px",
      className
    )

    const content = (
      <>
        <div
          className={cn(
            "-z-30 blur-[2px]",
            "@container-[size] absolute inset-0 overflow-visible"
          )}
        >
          <div className="animate-shimmer-slide absolute inset-0 aspect-[1] h-[100cqh] rounded-none [mask:none]">
            <div className="animate-spin-around absolute -inset-full w-auto [translate:0_0] rotate-0 [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]" />
          </div>
        </div>
        {children}
        <div
          className={cn(
            "absolute inset-0 size-full",
            "rounded-2xl px-4 py-1.5 text-sm font-medium shadow-[inset_0_-8px_10px_var(--inset-glow)]",
            "transform-gpu transition-all duration-300 ease-in-out",
            "group-hover:shadow-[inset_0_-6px_10px_var(--inset-glow-hover)]",
            "group-active:shadow-[inset_0_-10px_10px_var(--inset-glow-active)]"
          )}
        />
        <div
          className={cn(
            "absolute inset-(--cut) -z-20 [border-radius:var(--radius)] [background:var(--bg)]"
          )}
        />
      </>
    )

    if ("href" in props && props.href) {
      const { href, ...anchorProps } = props as ShimmerButtonAsLink
      return (
        <a
          style={style}
          className={classes}
          href={href}
          ref={ref as React.Ref<HTMLAnchorElement>}
          {...anchorProps}
        >
          {content}
        </a>
      )
    }

    return (
      <button
        style={style}
        className={classes}
        ref={ref as React.Ref<HTMLButtonElement>}
        {...(props as ShimmerButtonAsButton)}
      >
        {content}
      </button>
    )
  }
)

ShimmerButton.displayName = "ShimmerButton"
