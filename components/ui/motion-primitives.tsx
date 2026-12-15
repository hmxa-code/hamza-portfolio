"use client"

import * as React from "react"
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useInView,
  useReducedMotion,
  animate,
} from "framer-motion"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  spotlightColor?: string
  featured?: boolean
}

/**
 * High-FPS architectural card with lightweight pointer-tracking navy sheen.
 * Pointer tracking automatically disables on coarse (touch) devices and reduced-motion.
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = "var(--spotlight-tint)",
  featured = false,
  onMouseMove,
  onMouseLeave,
  ...props
}: SpotlightCardProps) {
  const prefersReducedMotion = useReducedMotion()
  const mouseX = useMotionValue(-300)
  const mouseY = useMotionValue(-300)
  const [hovered, setHovered] = React.useState(false)

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!prefersReducedMotion && !window.matchMedia("(pointer: coarse)").matches) {
      const rect = e.currentTarget.getBoundingClientRect()
      mouseX.set(e.clientX - rect.left)
      mouseY.set(e.clientY - rect.top)
    }
    onMouseMove?.(e)
  }

  const handlePointerEnter = () => {
    if (!prefersReducedMotion && !window.matchMedia("(pointer: coarse)").matches) {
      setHovered(true)
    }
  }

  const handlePointerLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    setHovered(false)
    onMouseLeave?.(e)
  }

  const spotlightBg = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`

  return (
    <div
      onMouseMove={handlePointerMove}
      onMouseEnter={handlePointerEnter}
      onMouseLeave={handlePointerLeave}
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-card/95 transition-[border-color,box-shadow,transform] duration-250 ease-out",
        featured
          ? "border-[#264882]/40 dark:border-[#5b7db1]/40 ring-1 ring-[#264882]/15 dark:ring-[#5b7db1]/20 shadow-[0_6px_24px_rgba(var(--primary-rgb),0.09)]"
          : "border-border/75 hover:border-[#264882]/40 dark:hover:border-[#6f90c2]/40 shadow-xs hover:shadow-md",
        className
      )}
      {...props}
    >
      {/* Pointer-tracking surface glow (fine pointers only) */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden transition-opacity duration-200 md:block"
          style={{
            background: spotlightBg,
            opacity: hovered ? 1 : 0,
          }}
        />
      )}

      {/* Subtle top-edge highlight hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#5b7db1]/50 to-transparent opacity-0 transition-opacity duration-250 group-hover:opacity-100"
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}

interface SectionHeaderProps {
  index?: string
  badge: string
  badgeIcon?: React.ReactNode
  title: React.ReactNode
  description: string
  headingId?: string
  className?: string
}

/**
 * Compact, executive section header with numbered architectural eyebrow.
 */
export function SectionHeader({
  index,
  badge,
  badgeIcon,
  title,
  description,
  headingId,
  className,
}: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "flex flex-col items-center text-center space-y-2.5 mb-7 sm:mb-9",
        className
      )}
    >
      <Badge
        variant="outline"
        className="px-3.5 py-1 rounded-full border-[#264882]/30 dark:border-[#6f90c2]/30 bg-primary/8 text-navy-accent gap-2"
      >
        {index && (
          <span className="font-mono text-[10px] opacity-75">{index}</span>
        )}
        {badgeIcon}
        <span className="font-mono text-[11px] uppercase tracking-wider font-semibold">
          {badge}
        </span>
      </Badge>

      <h2
        id={headingId}
        className="text-2xl sm:text-4xl font-black tracking-tight leading-[1.12] text-balance"
      >
        {title}
      </h2>

      <p className="text-muted-foreground max-w-2xl text-sm sm:text-base leading-relaxed text-pretty">
        {description}
      </p>
    </motion.div>
  )
}

interface AnimatedCounterProps {
  value: string
  className?: string
}

/**
 * Counts up leading integer values like "10+", "4+", "2" smoothly on viewport entry.
 */
export function AnimatedCounter({ value, className }: AnimatedCounterProps) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: "some" })
  const prefersReducedMotion = useReducedMotion()

  const match = value.match(/^(\d+)(.*)$/)
  const targetNum = match ? Number(match[1]) : null
  const suffix = match ? match[2] : ""

  const [display, setDisplay] = React.useState(
    targetNum !== null && !prefersReducedMotion ? `0${suffix}` : value
  )

  React.useEffect(() => {
    if (targetNum === null || prefersReducedMotion) {
      setDisplay(value)
      return
    }
    if (!isInView) return

    const controls = animate(0, targetNum, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(`${Math.round(latest)}${suffix}`)
      },
    })

    return () => controls.stop()
  }, [isInView, targetNum, suffix, value, prefersReducedMotion])

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {display}
    </span>
  )
}
