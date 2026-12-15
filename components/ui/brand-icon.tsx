"use client"

import * as React from "react"
import { BRAND_LABELS, BRAND_PATHS, type BrandSlug } from "@/lib/brand-logos"
import { cn } from "@/lib/utils"

interface BrandGlyphProps extends React.SVGProps<SVGSVGElement> {
  slug: BrandSlug
}

/**
 * Renders a 24x24 single-path brand glyph from the unified BRAND_PATHS registry.
 */
export function BrandGlyph({ slug, className, ...props }: BrandGlyphProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={cn("h-4 w-4 shrink-0 fill-current", className)}
      {...props}
    >
      <path d={BRAND_PATHS[slug]} />
    </svg>
  )
}

interface BrandTileProps {
  slug: BrandSlug
  alt?: string
  size?: "sm" | "md"
  className?: string
}

/**
 * Theme-adaptive architectural tile badge for skills, projects, and filter tabs.
 */
export function BrandTile({ slug, alt, size = "md", className }: BrandTileProps) {
  const label = alt ?? `${BRAND_LABELS[slug]} logo`
  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-lg border border-[#264882]/25 bg-primary/10 text-navy-accent shadow-2xs transition-transform duration-300 group-hover:scale-105 dark:border-[#6f90c2]/25",
        size === "sm" ? "h-7 w-7" : "h-8 w-8",
        className
      )}
    >
      <BrandGlyph slug={slug} className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} />
    </span>
  )
}
