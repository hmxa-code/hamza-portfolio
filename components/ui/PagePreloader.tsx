"use client"

import * as React from "react"
import { gsap } from "gsap"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"

/**
 * Enterprise architectural preloader that plays smoothly on page load/refresh
 * and wipes upward to reveal the hero stage. Respects prefers-reduced-motion.
 */
export function PagePreloader() {
  const prefersReducedMotion = useReducedMotion()
  const [visible, setVisible] = React.useState(true)
  const [progress, setProgress] = React.useState(0)
  const containerRef = React.useRef<HTMLDivElement>(null)
  const barRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false)
      return
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const counter = { val: 0 }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setVisible(false)
          document.body.style.overflow = prevOverflow
        },
      })

      tl.from(".preloader-word", {
        yPercent: 115,
        opacity: 0,
        duration: 0.45,
        ease: "power4.out",
        stagger: 0.06,
      })
        .to(
          counter,
          {
            val: 100,
            duration: 0.72,
            ease: "power2.inOut",
            onUpdate: () => setProgress(Math.round(counter.val)),
          },
          "-=0.2"
        )
        .to(
          barRef.current,
          {
            scaleX: 1,
            duration: 0.72,
            ease: "power2.inOut",
          },
          "<"
        )
        .to(".preloader-inner", {
          opacity: 0,
          y: -14,
          duration: 0.24,
          ease: "power2.in",
        })
    }, containerRef)

    // Safety fallback so content is never blocked if timeline stalls
    const fallbackTimer = window.setTimeout(() => {
      setVisible(false)
      document.body.style.overflow = prevOverflow
    }, 1800)

    return () => {
      window.clearTimeout(fallbackTimer)
      ctx.revert()
      document.body.style.overflow = prevOverflow
    }
  }, [prefersReducedMotion])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={containerRef}
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.52, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background px-6 select-none overflow-hidden"
        >
          {/* Architectural subtle grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-40 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_50%,#000_45%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-navy-radial"
          />

          <div className="preloader-inner relative z-10 flex w-full max-w-xs sm:max-w-sm flex-col items-center space-y-5">
            {/* Brand Wordmark */}
            <div className="flex items-center gap-1 overflow-hidden py-1">
              <span className="preloader-word text-2xl sm:text-3xl font-black tracking-tight text-foreground">
                Dev
              </span>
              <span className="preloader-word text-2xl sm:text-3xl font-black tracking-tight text-navy-gradient">
                .dimension
              </span>
            </div>

            {/* Precision Progress Rail */}
            <div className="w-full space-y-2">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-border/60">
                <div
                  ref={barRef}
                  style={{ transform: "scaleX(0)", transformOrigin: "0% 50%" }}
                  className="h-full w-full rounded-full bg-gradient-to-r from-[#162d59] via-[#345c9b] to-[#6f90c2] dark:from-[#4e74ab] dark:via-[#7ea2d6] dark:to-[#b8cce8]"
                />
              </div>

              <div className="flex items-center justify-between font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Initializing System</span>
                </span>
                <span className="tabular-nums text-foreground font-semibold">
                  {String(progress).padStart(3, "0")}%
                </span>
              </div>
            </div>
          </div>

          {/* Bottom hairline edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#264882]/45 to-transparent dark:via-[#6f90c2]/45"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
