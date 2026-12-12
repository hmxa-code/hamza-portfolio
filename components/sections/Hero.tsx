"use client"

import * as React from "react"
import Link from "next/link"
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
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
  Sparkles,
  Layers,
} from "lucide-react"

import { Button } from "@/components/ui/button"

type ProfileMode = "fullstack" | "systems" | "cms"

interface CodeLine {
  tokens: { text: string; tone?: "keyword" | "symbol" | "key" | "string" | "muted" }[]
}

const PROFILES: Record<
  ProfileMode,
  {
    label: string
    shortLabel: string
    file: string
    badge: string
    metric: string
    raw: string
    lines: CodeLine[]
  }
> = {
  fullstack: {
    label: "Full-Stack",
    shortLabel: "Stack",
    file: "~/dimension/kernel/profile.config.ts",
    badge: "READY FOR SHIP",
    metric: "99.98% Uptime",
    raw: `export const StackEngine = {
  frontend: ["Next.js", "React", "TypeScript", "TailwindCSS"],
  backend:  ["Node.js", "NestJS", "Express", "REST APIs"],
  data:     ["PostgreSQL", "Supabase", "MongoDB", "Redis"],
} as const;`,
    lines: [
      {
        tokens: [
          { text: "export const ", tone: "keyword" },
          { text: "StackEngine", tone: "symbol" },
          { text: " = {", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  frontend: ", tone: "key" },
          { text: "[", tone: "muted" },
          { text: '"Next.js"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"React"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"TypeScript"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"TailwindCSS"', tone: "string" },
          { text: "],", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  backend:  ", tone: "key" },
          { text: "[", tone: "muted" },
          { text: '"Node.js"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"NestJS"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"Express"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"REST APIs"', tone: "string" },
          { text: "],", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  data:     ", tone: "key" },
          { text: "[", tone: "muted" },
          { text: '"PostgreSQL"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"Supabase"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"MongoDB"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"Redis"', tone: "string" },
          { text: "],", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "} ", tone: "muted" },
          { text: "as const", tone: "keyword" },
          { text: ";", tone: "muted" },
        ],
      },
    ],
  },
  systems: {
    label: "CRM & SaaS",
    shortLabel: "CRM",
    file: "~/dimension/modules/crm-engine.ts",
    badge: "PRODUCTION GRADE",
    metric: "12ms Avg Query",
    raw: `export const WorkflowCore = {
  domains:  ["Multi-Mode CRM", "RBAC Auth", "Lead Pipelines"],
  mobile:   ["React Native", "Expo Router", "EAS Build"],
  shipping: ["Docker", "AWS Fargate", "CI/CD Pipelines"],
} as const;`,
    lines: [
      {
        tokens: [
          { text: "export const ", tone: "keyword" },
          { text: "WorkflowCore", tone: "symbol" },
          { text: " = {", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  domains:  ", tone: "key" },
          { text: "[", tone: "muted" },
          { text: '"Multi-Mode CRM"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"RBAC Auth"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"Lead Pipelines"', tone: "string" },
          { text: "],", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  mobile:   ", tone: "key" },
          { text: "[", tone: "muted" },
          { text: '"React Native"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"Expo Router"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"EAS Build"', tone: "string" },
          { text: "],", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  shipping: ", tone: "key" },
          { text: "[", tone: "muted" },
          { text: '"Docker"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"AWS Fargate"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"CI/CD Pipelines"', tone: "string" },
          { text: "],", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "} ", tone: "muted" },
          { text: "as const", tone: "keyword" },
          { text: ";", tone: "muted" },
        ],
      },
    ],
  },
  cms: {
    label: "CMS & Funnels",
    shortLabel: "CMS",
    file: "~/dimension/web/delivery-matrix.ts",
    badge: "CONVERSION READY",
    metric: "10+ Live Sites",
    raw: `export const WebDelivery = {
  cms:      ["WordPress", "Squarespace", "Wix", "Elementor"],
  funnels:  ["GoHighLevel", "CRM Automation", "Lead Intake"],
  jamstack: ["Hugo SSG", "Tailwind CSS", "Figma to Web"],
} as const;`,
    lines: [
      {
        tokens: [
          { text: "export const ", tone: "keyword" },
          { text: "WebDelivery", tone: "symbol" },
          { text: " = {", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  cms:      ", tone: "key" },
          { text: "[", tone: "muted" },
          { text: '"WordPress"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"Squarespace"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"Wix"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"Elementor"', tone: "string" },
          { text: "],", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  funnels:  ", tone: "key" },
          { text: "[", tone: "muted" },
          { text: '"GoHighLevel"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"CRM Automation"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"Lead Intake"', tone: "string" },
          { text: "],", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  jamstack: ", tone: "key" },
          { text: "[", tone: "muted" },
          { text: '"Hugo SSG"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"Tailwind CSS"', tone: "string" },
          { text: ", ", tone: "muted" },
          { text: '"Figma to Web"', tone: "string" },
          { text: "],", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "} ", tone: "muted" },
          { text: "as const", tone: "keyword" },
          { text: ";", tone: "muted" },
        ],
      },
    ],
  },
}

const ROTATING_ROLES = [
  "Full-Stack Systems Architect",
  "SaaS & CRM Workflow Engineer",
  "CMS, Jamstack & Funnel Builder",
]

const STACK_MARQUEE = [
  "Next.js",
  "React",
  "TypeScript",
  "NestJS",
  "Node.js",
  "PostgreSQL",
  "Supabase",
  "Redis",
  "React Native",
  "Docker",
  "AWS S3 & Fargate",
  "WordPress",
  "GoHighLevel",
  "Hugo SSG",
  "Tailwind CSS",
]

function tokenClass(tone?: "keyword" | "symbol" | "key" | "string" | "muted") {
  switch (tone) {
    case "keyword":
      return "text-[#264882] dark:text-[#7ea2d6] font-semibold"
    case "symbol":
      return "text-[#1b365d] dark:text-[#a8c1e5] font-semibold"
    case "key":
      return "text-foreground/90"
    case "string":
      return "text-emerald-700 dark:text-emerald-400"
    default:
      return "text-muted-foreground"
  }
}

export function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const [mode, setMode] = React.useState<ProfileMode>("fullstack")
  const [copied, setCopied] = React.useState(false)
  const [roleIndex, setRoleIndex] = React.useState(0)

  React.useEffect(() => {
    if (prefersReducedMotion) return
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length)
    }, 3200)
    return () => window.clearInterval(interval)
  }, [prefersReducedMotion])

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { stiffness: 150, damping: 20, mass: 0.6 }
  const smoothX = useSpring(mouseX, springConfig)
  const smoothY = useSpring(mouseY, springConfig)

  const rotateX = useTransform(
    smoothY,
    [-0.5, 0.5],
    prefersReducedMotion ? ["0deg", "0deg"] : ["5deg", "-5deg"]
  )
  const rotateY = useTransform(
    smoothX,
    [-0.5, 0.5],
    prefersReducedMotion ? ["0deg", "0deg"] : ["-6deg", "6deg"]
  )

  const spotlightX = useTransform(smoothX, [-0.5, 0.5], [-120, 120])
  const spotlightY = useTransform(smoothY, [-0.5, 0.5], [-80, 80])

  const glareX = useTransform(smoothX, [-0.5, 0.5], ["15%", "85%"])
  const glareY = useTransform(smoothY, [-0.5, 0.5], ["15%", "85%"])
  const cardGlare = useMotionTemplate`radial-gradient(340px circle at ${glareX} ${glareY}, var(--spotlight-tint), transparent 65%)`

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return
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
      await navigator.clipboard.writeText(PROFILES[mode].raw)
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
      className="relative w-full max-w-full flex flex-col justify-between overflow-x-clip pt-22 pb-4 md:pt-28 md:pb-6 bg-background selection:bg-primary selection:text-primary-foreground"
    >
      {/* Architectural Grid Pattern with Radial Fade */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-architectural-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_42%,#000_65%,transparent_100%)] pointer-events-none"
      />

      {/* Subtle Navy Grid Beams */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[28%] left-0 h-px w-48 bg-gradient-to-r from-transparent via-[#3b639e]/50 to-transparent animate-beam-x" />
        <div
          className="absolute top-[66%] left-0 h-px w-56 bg-gradient-to-r from-transparent via-[#5b7db1]/45 to-transparent animate-beam-x"
          style={{ animationDelay: "3.5s" }}
        />
        <div className="absolute top-0 left-[24%] w-px h-40 bg-gradient-to-b from-transparent via-[#3b639e]/45 to-transparent animate-beam-y hidden sm:block" />
        <div
          className="absolute top-0 right-[24%] w-px h-40 bg-gradient-to-b from-transparent via-[#5b7db1]/45 to-transparent animate-beam-y hidden sm:block"
          style={{ animationDelay: "4.2s" }}
        />
      </div>

      {/* Calm Pointer-Reactive Navy Spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ x: spotlightX, y: spotlightY }}
        className="hidden sm:block absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] sm:h-[520px] w-[420px] sm:w-[520px] rounded-full bg-navy-radial pointer-events-none"
      />

      {/* Subtle Background Watermark */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[44%] -translate-y-1/2 flex items-center justify-center overflow-hidden select-none pointer-events-none opacity-[0.035] dark:opacity-[0.055]"
      >
        <span className="text-[11vw] font-black uppercase tracking-tighter text-foreground leading-none whitespace-nowrap">
          DEV.DIMENSION
        </span>
      </div>

      {/* Center Hero Stage */}
      <div className="container relative z-10 max-w-5xl mx-auto px-4 sm:px-6 min-w-0">
        <div className="flex flex-col items-center text-center space-y-5 sm:space-y-6 min-w-0">
          {/* Dynamic Role Pill */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full border border-[#264882]/25 dark:border-[#6f90c2]/25 bg-card/90 px-3 py-1 shadow-xs"
          >
            <span className="inline-flex items-center gap-1 rounded-full bg-primary text-primary-foreground px-2.5 py-0.5 text-[10px] font-mono font-semibold shrink-0">
              <Sparkles className="h-3 w-3" />
              HAMZA SHAHID
            </span>
            <div className="h-4 overflow-hidden flex items-center justify-center min-w-0">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                  className="text-[11px] sm:text-xs font-mono text-muted-foreground truncate"
                >
                  {ROTATING_ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Main Headline & Subtitle */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3 max-w-4xl min-w-0"
          >
            <h1
              id="hero-heading"
              className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.08]"
            >
              Architecting Digital{" "}
              <span className="relative inline-block">
                <span className="text-navy-gradient">Realities.</span>
                <motion.span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-gradient-to-r from-[#162d59] via-[#3b639e] to-transparent dark:from-[#6f90c2] dark:via-[#a8c1e5] origin-left"
                  initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-[17px] text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Full-stack developer engineering production SaaS platforms, CRM/ERP workflows, and high-converting web systems with{" "}
              <span className="text-foreground font-semibold">Next.js</span>,{" "}
              <span className="text-foreground font-semibold">TypeScript</span>, and{" "}
              <span className="text-foreground font-semibold">Node.js</span>.
            </p>
          </motion.div>

          {/* Interactive 3D Perspective Terminal Card (Zero Mobile Horizontal Overflow) */}
          <div className="w-full max-w-2xl min-w-0 sm:[perspective:1200px]">
            <motion.div
              style={{ rotateX, rotateY }}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full min-w-0 rounded-2xl p-[1px] bg-gradient-to-b from-[#264882]/45 via-border/80 to-border/20 dark:from-[#6f90c2]/40 shadow-[0_14px_40px_rgba(0,0,0,0.14)]"
            >
              <div className="relative rounded-[15px] bg-card/95 border border-border/50 text-left overflow-hidden min-w-0">
                {/* Dynamic Glare Overlay (Desktop Only) */}
                {!prefersReducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    className="hidden sm:block pointer-events-none absolute inset-0 z-10"
                    style={{ background: cardGlare }}
                  />
                )}

                {/* Top Terminal Bar */}
                <div className="relative z-20 flex items-center justify-between gap-2 border-b border-border/60 px-3 sm:px-4 py-2.5 bg-muted/40 min-w-0">
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <div className="hidden sm:flex items-center gap-1.5 mr-1 shrink-0">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                    </div>
                    <div className="p-1.5 rounded-md bg-primary/10 text-navy-accent shrink-0">
                      <Terminal className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-[11px] sm:text-xs font-mono text-muted-foreground truncate">
                      {activeProfile.file}
                    </span>
                  </div>

                  {/* Mode Switcher + Copy */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <div
                      role="tablist"
                      aria-label="Stack profile view"
                      className="inline-flex rounded-lg bg-muted/90 p-0.5 text-[10px] sm:text-[11px] font-mono border border-border/50"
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
                            className={`relative px-2 py-1 sm:px-2.5 rounded-md transition-colors cursor-pointer ${
                              active
                                ? "text-primary-foreground"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="hero-terminal-tab"
                                transition={
                                  prefersReducedMotion
                                    ? { duration: 0 }
                                    : { type: "spring", stiffness: 420, damping: 32 }
                                }
                                className="absolute inset-0 rounded-md bg-primary shadow-xs"
                              />
                            )}
                            <span className="relative z-10 sm:hidden">
                              {PROFILES[key].shortLabel}
                            </span>
                            <span className="relative z-10 hidden sm:inline">
                              {PROFILES[key].label}
                            </span>
                          </button>
                        )
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={handleCopy}
                      aria-label="Copy code snippet"
                      className="p-1.5 rounded-md border border-border/60 bg-background/80 text-muted-foreground hover:text-foreground hover:border-[#264882]/50 transition-colors cursor-pointer shrink-0"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Syntax-Highlighted Code Body (Wraps cleanly on mobile, zero horizontal scroll) */}
                <div className="relative z-20 px-3 py-3 sm:px-5 sm:py-4 font-mono text-[11px] sm:text-[13px] leading-relaxed overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={mode}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -5 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-1 w-full min-w-0"
                    >
                      {activeProfile.lines.map((line, lineIdx) => (
                        <motion.div
                          key={lineIdx}
                          initial={prefersReducedMotion ? false : { opacity: 0, x: -4 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.16, delay: lineIdx * 0.03 }}
                          className="flex items-start gap-2.5 sm:gap-4 min-w-0"
                        >
                          <span className="select-none text-[10px] sm:text-[11px] text-muted-foreground/45 w-3.5 sm:w-4 text-right shrink-0 pt-[1px]">
                            {lineIdx + 1}
                          </span>
                          <code className="whitespace-pre-wrap break-words sm:whitespace-pre min-w-0 flex-1">
                            {line.tokens.map((tok, tIdx) => (
                              <span key={tIdx} className={tokenClass(tok.tone)}>
                                {tok.text}
                              </span>
                            ))}
                          </code>
                        </motion.div>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Footer Telemetry */}
                <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 px-3 sm:px-4 py-2 text-[10px] sm:text-[11px] font-mono text-muted-foreground bg-muted/30">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    <span className="text-foreground/85 font-medium">{activeProfile.badge}</span>
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1.5 text-muted-foreground/80">
                    <Layers className="h-3 w-3 text-navy-accent" />
                    <span>Clean TypeScript Architecture</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Cpu className="h-3.5 w-3.5 text-navy-accent shrink-0" />
                    <span>{activeProfile.metric}</span>
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto"
          >
            <Button
              asChild
              size="lg"
              variant="glow"
              className="w-full sm:w-auto rounded-full px-6 h-11 text-sm font-semibold gap-2 transition-transform hover:scale-[1.02] active:scale-[0.98]"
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
              className="w-full sm:w-auto rounded-full px-6 h-11 text-sm font-semibold gap-2 bg-card/90 border-border/75 hover:bg-accent/70 hover:border-[#264882]/45 transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Link href="#contact">
                <span>Start Conversation</span>
                <ArrowUpRight className="h-4 w-4 text-navy-accent" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Infinite Tech & Platform Marquee Ribbon */}
      <div className="relative z-10 mt-8 w-full max-w-full border-y border-border/45 bg-card/70 py-2.5 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-28 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-28 bg-gradient-to-l from-background to-transparent z-10" />

        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-7 px-4" aria-hidden={dup === 1}>
              {STACK_MARQUEE.map((tech) => (
                <span
                  key={`${dup}-${tech}`}
                  className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground/90 whitespace-nowrap"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#264882] dark:bg-[#7ea2d6]" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
