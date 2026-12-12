"use client"

import * as React from "react"
import Link from "next/link"
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion"
import {
  ArrowUpRight,
  Terminal,
  ShieldCheck,
  Cpu,
  Code2,
  Copy,
  Check,
} from "lucide-react"

import { Button } from "@/components/ui/button"

type ProfileMode = "fullstack" | "systems"

const PROFILES: Record<
  ProfileMode,
  {
    label: string
    file: string
    badge: string
    metric: string
    snippet: string
  }
> = {
  fullstack: {
    label: "Full-Stack & SaaS",
    file: "~/dimension/kernel/profile.config.ts",
    badge: "READY FOR SHIP",
    metric: "99.98% Uptime",
    snippet: `export const StackEngine = {
  frontend: ["Next.js", "React", "TypeScript", "TailwindCSS"],
  backend:  ["Node.js", "Express", "REST & Realtime APIs"],
  data:     ["MongoDB", "MySQL", "Redis"],
} as const;`,
  },
  systems: {
    label: "CRM & Workflow",
    file: "~/dimension/modules/crm-engine.ts",
    badge: "PRODUCTION GRADE",
    metric: "12ms Avg Query",
    snippet: `export const WorkflowCore = {
  domains:  ["Multi-Mode ERP", "Micro-CRM", "Automation"],
  mobile:   ["React Native", "Expo Router"],
  shipping: ["CI/CD", "Cloud Deployments", "Clean Architecture"],
} as const;`,
  },
}

export function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const [mode, setMode] = React.useState<ProfileMode>("fullstack")
  const [copied, setCopied] = React.useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { stiffness: 140, damping: 18, mass: 0.6 }
  const smoothX = useSpring(mouseX, springConfig)
  const smoothY = useSpring(mouseY, springConfig)

  const rotateX = useTransform(
    smoothY,
    [-0.5, 0.5],
    prefersReducedMotion ? ["0deg", "0deg"] : ["8deg", "-8deg"]
  )
  const rotateY = useTransform(
    smoothX,
    [-0.5, 0.5],
    prefersReducedMotion ? ["0deg", "0deg"] : ["-8deg", "8deg"]
  )

  const spotlightX = useTransform(smoothX, [-0.5, 0.5], [-140, 140])
  const spotlightY = useTransform(smoothY, [-0.5, 0.5], [-100, 100])

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const xPct = (e.clientX - rect.left) / rect.width - 0.5
    const yPct = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(xPct)
    mouseY.set(yPct)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILES[mode].snippet)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const activeProfile = PROFILES[mode]

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-labelledby="hero-heading"
      className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden pt-24 pb-16 md:pt-28 md:pb-20 bg-background selection:bg-primary selection:text-primary-foreground"
    >
      {/* Subtle Grid Pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.35)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.35)_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_45%,#000_65%,transparent_100%)] pointer-events-none"
      />

      {/* Ambient Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ x: spotlightX, y: spotlightY }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[360px] sm:h-[520px] w-[360px] sm:w-[520px] rounded-full bg-gradient-to-tr from-primary/25 via-indigo-500/15 to-cyan-400/15 blur-[130px] pointer-events-none"
      />

      {/* Decorative Watermark (Not an h1) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center select-none pointer-events-none opacity-[0.06] sm:opacity-[0.09]"
      >
        <span className="text-[14vw] font-black uppercase tracking-tighter text-foreground leading-none whitespace-nowrap">
          DEV.DIMENSION
        </span>
      </div>

      <div className="container relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center text-center space-y-6 sm:space-y-8">
          {/* Main Headline & Single-Line Subtitle */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="space-y-4 max-w-4xl"
          >
            <h1
              id="hero-heading"
              className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.06]"
            >
              Architecting Digital{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-primary via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                  Realities.
                </span>
                <motion.span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-gradient-to-r from-primary via-cyan-400 to-transparent origin-left"
                  initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.75, delay: 0.35 }}
                />
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed lg:whitespace-nowrap">
              Full-stack developer building web apps, CRM/ERP workflows &amp; UIs with{" "}
              <span className="text-foreground font-semibold">Next.js</span>,{" "}
              <span className="text-foreground font-semibold">TypeScript</span>, and{" "}
              <span className="text-foreground font-semibold">Node.js</span>.
            </p>
          </motion.div>

          {/* Interactive 3D Terminal Card */}
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="w-full max-w-2xl rounded-2xl p-[1px] bg-gradient-to-b from-primary/40 via-border to-transparent shadow-2xl"
          >
            <div className="rounded-[15px] bg-card/90 backdrop-blur-xl border border-border/60 text-left overflow-hidden">
              {/* Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 px-4 py-3 bg-muted/30">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="p-1.5 rounded-md bg-primary/10 text-primary shrink-0">
                    <Terminal className="h-3.5 w-3.5" />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground truncate">
                    {activeProfile.file}
                  </span>
                </div>

                {/* Mode Switcher + Copy */}
                <div className="flex items-center gap-1.5">
                  <div
                    role="tablist"
                    aria-label="Stack profile view"
                    className="inline-flex rounded-lg bg-muted p-0.5 text-[11px] font-mono"
                  >
                    {(Object.keys(PROFILES) as ProfileMode[]).map((key) => {
                      const active = mode === key
                      return (
                        <button
                          key={key}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setMode(key)}
                          className={`px-2.5 py-1 rounded-md transition-colors ${
                            active
                              ? "bg-background text-foreground shadow-sm"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {PROFILES[key].label}
                        </button>
                      )
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy code snippet"
                    className="p-1.5 rounded-md border border-border/60 bg-background/70 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Code Body */}
              <pre className="p-4 sm:p-5 font-mono text-xs sm:text-sm text-foreground/90 leading-relaxed overflow-x-auto">
                <code>{activeProfile.snippet}</code>
              </pre>

              {/* Footer Telemetry */}
              <div className="flex items-center justify-between border-t border-border/60 px-4 py-2.5 text-[11px] font-mono text-muted-foreground bg-muted/20">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{activeProfile.badge}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5 text-primary" />
                  <span>{activeProfile.metric}</span>
                </span>
              </div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto"
          >
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto rounded-full px-7 h-12 text-sm font-semibold gap-2 shadow-lg shadow-primary/20 transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Link href="#projects">
                <Code2 className="h-4 w-4" />
                <span>Explore Projects</span>
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto rounded-full px-7 h-12 text-sm font-semibold gap-2 bg-background/60 backdrop-blur-md hover:bg-accent/70 transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Link href="#contact">
                <span>Start Conversation</span>
                <ArrowUpRight className="h-4 w-4 text-primary" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}