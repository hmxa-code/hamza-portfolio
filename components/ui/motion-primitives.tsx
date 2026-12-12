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
 * Interactive glassmorphic card with pointer-tracking radial spotlight sheen.
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(var(--primary-rgb), 0.14)",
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
    if (!prefersReducedMotion) {
      const rect = e.currentTarget.getBoundingClientRect()
      mouseX.set(e.clientX - rect.left)
      mouseY.set(e.clientY - rect.top)
    }
    onMouseMove?.(e)
  }

  const handlePointerEnter = () => {
    if (!prefersReducedMotion) setHovered(true)
  }

  const handlePointerLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    setHovered(false)
    onMouseLeave?.(e)
  }

  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`

  return (
    <div
      onMouseMove={handlePointerMove}
      onMouseEnter={handlePointerEnter}
      onMouseLeave={handlePointerLeave}
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-card/75 backdrop-blur-xl transition-all duration-300",
        featured
          ? "border-primary/45 ring-1 ring-primary/20 shadow-[0_8px_30px_rgba(var(--primary-rgb),0.12)]"
          : "border-border/65 hover:border-primary/40 shadow-xs hover:shadow-lg",
        className
      )}
      {...props}
    >
      {/* Pointer-tracking surface glow */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            background: spotlightBg,
            opacity: hovered ? 1 : 0,
          }}
        />
      )}

      {/* Subtle top-edge highlight hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}

interface SectionHeaderProps {
  badge: string
  badgeIcon?: React.ReactNode
  title: React.ReactNode
  description: string
  headingId?: string
}

/**
 * Consistent animated section header with eyebrow badge and staggered reveal.
 */
export function SectionHeader({
  badge,
  badgeIcon,
  title,
  description,
  headingId,
}: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center text-center space-y-4 mb-12 sm:mb-14"
    >
      <Badge
        variant="outline"
        className="px-4 py-1.5 rounded-full border-primary/30 bg-primary/5 text-primary gap-2 shadow-[0_0_20px_rgba(var(--primary-rgb),0.08)]"
      >
        {badgeIcon}
        <span className="font-mono text-[11px] uppercase tracking-wider font-semibold">
          {badge}
        </span>
      </Badge>

      <h2
        id={headingId}
        className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.1]"
      >
        {title}
      </h2>

      <p className="text-muted-foreground max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed">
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
      duration: 1.1,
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
