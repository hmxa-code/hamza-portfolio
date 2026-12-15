"use client"

import * as React from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
  type Variants,
} from "framer-motion"
import {
  ArrowUpRight,
  Terminal,
  ShieldCheck,
  Cpu,
  Code2,
  Copy,
  Check,
  Layers,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { BrandGlyph } from "@/components/ui/brand-icon"
import { STACK_LOGOS } from "@/lib/brand-logos"

type ProfileMode = "fullstack" | "systems" | "cms"
type Tone = "keyword" | "symbol" | "key" | "string" | "muted"
type Token = [text: string, tone: Tone]

interface Profile {
  label: string
  shortLabel: string
  file: string
  shortFile: string
  badge: string
  metric: string
  raw: string
  lines: Token[][]
}

const header = (name: string): Token[] => [
  ["export const ", "keyword"],
  [name, "symbol"],
  [" = {", "muted"],
]

const row = (key: string, items: string[]): Token[] => {
  const tokens: Token[] = [[key, "key"], ["[", "muted"]]
  items.forEach((item, i) => {
    if (i > 0) tokens.push([", ", "muted"])
    tokens.push([`"${item}"`, "string"])
  })
  tokens.push(["],", "muted"])
  return tokens
}

const footer: Token[] = [
  ["} ", "muted"],
  ["as const", "keyword"],
  [";", "muted"],
]

const PROFILES: Record<ProfileMode, Profile> = {
  fullstack: {
    label: "Full-Stack",
    shortLabel: "Stack",
    file: "~/dimension/profile.config.ts",
    shortFile: "profile.config.ts",
    badge: "READY FOR SHIP",
    metric: "99.98% Uptime",
    raw: `export const StackEngine = {
  frontend: ["Next.js", "React", "TypeScript", "TailwindCSS"],
  backend:  ["Node.js", "NestJS", "Express", "REST APIs"],
  data:     ["PostgreSQL", "Supabase", "MongoDB", "Redis"],
} as const;`,
    lines: [
      header("StackEngine"),
      row("  frontend: ", ["Next.js", "React", "TypeScript", "TailwindCSS"]),
      row("  backend:  ", ["Node.js", "NestJS", "Express", "REST APIs"]),
      row("  data:     ", ["PostgreSQL", "Supabase", "MongoDB", "Redis"]),
      footer,
    ],
  },
  systems: {
    label: "CRM & SaaS",
    shortLabel: "CRM",
    file: "~/dimension/crm-engine.ts",
    shortFile: "crm-engine.ts",
    badge: "PRODUCTION GRADE",
    metric: "12ms Avg Query",
    raw: `export const WorkflowCore = {
  domains:  ["Multi-Mode CRM", "RBAC Auth", "Lead Pipelines"],
  mobile:   ["React Native", "Expo Router", "EAS Build"],
  shipping: ["Docker", "AWS Fargate", "CI/CD Pipelines"],
} as const;`,
    lines: [
      header("WorkflowCore"),
      row("  domains:  ", ["Multi-Mode CRM", "RBAC Auth", "Lead Pipelines"]),
      row("  mobile:   ", ["React Native", "Expo Router", "EAS Build"]),
      row("  shipping: ", ["Docker", "AWS Fargate", "CI/CD Pipelines"]),
      footer,
    ],
  },
  cms: {
    label: "CMS & Funnels",
    shortLabel: "CMS",
    file: "~/dimension/delivery-matrix.ts",
    shortFile: "delivery-matrix.ts",
    badge: "CONVERSION READY",
    metric: "10+ Live Sites",
    raw: `export const WebDelivery = {
  cms:      ["WordPress", "Squarespace", "Wix", "Elementor"],
  funnels:  ["GoHighLevel", "CRM Automation", "Lead Intake"],
  jamstack: ["Hugo SSG", "Tailwind CSS", "Figma to Web"],
} as const;`,
    lines: [
      header("WebDelivery"),
      row("  cms:      ", ["WordPress", "Squarespace", "Wix", "Elementor"]),
      row("  funnels:  ", ["GoHighLevel", "CRM Automation", "Lead Intake"]),
      row("  jamstack: ", ["Hugo SSG", "Tailwind CSS", "Figma to Web"]),
      footer,
    ],
  },
}

const ROTATING_ROLES = [
  "Full-Stack Systems Architect",
  "SaaS & CRM Workflow Engineer",
  "CMS, Jamstack & Funnel Builder",
]

const EASE = [0.22, 1, 0.36, 1] as const

const stage: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.03 } },
}

const rise: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
}

const cardIn: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.985 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: EASE } },
}

function tokenClass(tone: Tone) {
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

function LogoTrack({ hidden }: { hidden: boolean }) {
  return (
    <div
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-7 pr-7 sm:gap-11 sm:pr-11"
    >
      {STACK_LOGOS.map((logo) => (
        <span
          key={`${hidden ? "b" : "a"}-${logo.slug}`}
          className="inline-flex items-center gap-2 whitespace-nowrap text-muted-foreground/90 transition-colors duration-200 hover:text-foreground"
        >
          <BrandGlyph slug={logo.slug} className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-navy-accent/85" />
          <span className="font-mono text-[11px] sm:text-xs">{logo.name}</span>
        </span>
      ))}
    </div>
  )
}

export function Hero() {
  const reduceMotion = useReducedMotion()
  const sectionRef = React.useRef<HTMLElement>(null)
  const [mode, setMode] = React.useState<ProfileMode>("fullstack")
  const [copied, setCopied] = React.useState(false)
  const [roleIndex, setRoleIndex] = React.useState(0)

  React.useEffect(() => {
    if (reduceMotion) return
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length)
    }, 3200)
    return () => window.clearInterval(id)
  }, [reduceMotion])

  /* GSAP: subtle scroll-driven parallax depth on watermark */
  React.useEffect(() => {
    if (reduceMotion || !sectionRef.current) return
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      gsap.to(".hero-watermark", {
        y: 48,
        opacity: 0.01,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reduceMotion])

  // Pointer-reactive tilt and spotlight (fine pointers only; disabled on touch).
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 20, mass: 0.6 })
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 20, mass: 0.6 })

  const rotateX = useTransform(smoothY, [-0.5, 0.5], reduceMotion ? ["0deg", "0deg"] : ["3.5deg", "-3.5deg"])
  const rotateY = useTransform(smoothX, [-0.5, 0.5], reduceMotion ? ["0deg", "0deg"] : ["-4.5deg", "4.5deg"])
  const spotlightX = useTransform(smoothX, [-0.5, 0.5], [-100, 100])
  const spotlightY = useTransform(smoothY, [-0.5, 0.5], [-70, 70])
  const glareX = useTransform(smoothX, [-0.5, 0.5], ["15%", "85%"])
  const glareY = useTransform(smoothY, [-0.5, 0.5], ["15%", "85%"])
  const cardGlare = useMotionTemplate`radial-gradient(320px circle at ${glareX} ${glareY}, var(--spotlight-tint), transparent 65%)`

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduceMotion) return
    if (window.matchMedia("(pointer: coarse)").matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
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

  const active = PROFILES[mode]
  const initial = reduceMotion ? "show" : "hidden"

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-labelledby="hero-heading"
      className="group relative w-full max-w-full overflow-x-clip bg-background pt-20 pb-5 sm:pt-24 sm:pb-7 lg:pt-25 lg:pb-8 selection:bg-primary selection:text-primary-foreground"
    >
      {/* Architectural grid, faded toward the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_60%,transparent_100%)]"
      />

      {/* Navy beams: tablet & desktop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[22%] left-0 h-px w-40 bg-gradient-to-r from-transparent via-[#3b639e]/45 to-transparent animate-beam-x sm:w-56" />
        <div
          className="absolute top-[66%] left-0 h-px w-48 bg-gradient-to-r from-transparent via-[#5b7db1]/40 to-transparent animate-beam-x sm:w-64"
          style={{ animationDelay: "3.5s" }}
        />
        <div className="absolute top-0 left-[20%] hidden h-40 w-px bg-gradient-to-b from-transparent via-[#3b639e]/40 to-transparent animate-beam-y md:block" />
        <div
          className="absolute top-0 right-[20%] hidden h-40 w-px bg-gradient-to-b from-transparent via-[#5b7db1]/40 to-transparent animate-beam-y md:block"
          style={{ animationDelay: "4.2s" }}
        />
      </div>

      {/* Pointer spotlight (fine pointers only) */}
      <motion.div
        aria-hidden="true"
        style={{ x: spotlightX, y: spotlightY }}
        className="pointer-events-none absolute top-1/3 left-1/2 hidden h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-navy-radial md:block"
      />

      {/* Subtle watermark kept calm behind content */}
      <div
        aria-hidden="true"
        className="hero-watermark pointer-events-none absolute inset-x-0 top-[36%] flex -translate-y-1/2 select-none items-center justify-center overflow-hidden opacity-[0.022] dark:opacity-[0.045]"
      >
        <span className="whitespace-nowrap text-[16vw] leading-none font-black tracking-tighter text-foreground uppercase md:text-[10.5vw]">
          DEV.DIMENSION
        </span>
      </div>

      <div className="container relative z-10 mx-auto min-w-0 max-w-5xl px-4 sm:px-6">
        <motion.div
          variants={stage}
          initial={initial}
          animate="show"
          className="flex min-w-0 flex-col items-center space-y-3.5 text-center sm:space-y-4.5"
        >
          {/* Identity + rotating role */}
          <motion.div
            variants={rise}
            className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-[#264882]/25 bg-card/90 px-2.5 py-1 shadow-xs backdrop-blur-sm dark:border-[#6f90c2]/25"
          >
            <span className="inline-flex shrink-0 items-center rounded-full bg-primary px-2.5 py-0.5 font-mono text-[10px] font-semibold text-primary-foreground">
              HAMZA SHAHID
            </span>
            <span className="flex h-4 min-w-0 items-center overflow-hidden pr-1">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={roleIndex}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="truncate font-mono text-[11px] text-muted-foreground sm:text-xs"
                >
                  {ROTATING_ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          {/* Headline + intro (balanced above-the-fold typography) */}
          <motion.div variants={rise} className="min-w-0 max-w-4xl space-y-2.5 sm:space-y-3">
            <h1
              id="hero-heading"
              className="text-balance font-black tracking-[-0.032em] leading-[1.06] text-[1.95rem] min-[400px]:text-[2.25rem] sm:text-5xl lg:text-[3.6rem]"
            >
              Architecting Digital{" "}
              <span className="relative inline-block whitespace-nowrap">
                <span className="text-navy-gradient">Realities.</span>
                <motion.span
                  aria-hidden="true"
                  className="absolute right-0 -bottom-1 left-0 h-[3px] origin-left rounded-full bg-gradient-to-r from-[#162d59] via-[#3b639e] to-transparent dark:from-[#6f90c2] dark:via-[#a8c1e5]"
                  initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.75, delay: 0.35, ease: EASE }}
                />
              </span>
            </h1>

            <p className="mx-auto max-w-2xl text-pretty text-[13px] leading-relaxed text-muted-foreground sm:text-[15px] lg:text-base">
              Full-stack developer engineering production SaaS platforms, CRM and ERP workflows, and
              high-converting web systems with{" "}
              <span className="font-semibold text-foreground">Next.js</span>,{" "}
              <span className="font-semibold text-foreground">TypeScript</span>, and{" "}
              <span className="font-semibold text-foreground">Node.js</span>.
            </p>
          </motion.div>

          {/* Terminal card: clean filenames, zero token clipping on mobile */}
          <motion.div
            variants={cardIn}
            className="w-full min-w-0 max-w-2xl sm:[perspective:1200px]"
          >
            <motion.div
              style={{ rotateX, rotateY }}
              className="relative w-full min-w-0 rounded-2xl bg-gradient-to-b from-[#264882]/45 via-border/80 to-border/25 p-px shadow-[0_16px_42px_-12px_rgba(0,0,0,0.16)] dark:from-[#6f90c2]/40"
            >
              <div className="relative min-w-0 overflow-hidden rounded-[15px] border border-border/50 bg-card/95 text-left">
                {!reduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 hidden md:block"
                    style={{ background: cardGlare }}
                  />
                )}

                {/* Window bar */}
                <div className="relative z-20 flex min-w-0 items-center justify-between gap-2 border-b border-border/60 bg-muted/45 px-3 py-2 sm:px-4">
                  <div className="flex min-w-0 flex-1 items-center gap-2">
                    <div className="mr-0.5 hidden shrink-0 items-center gap-1.5 sm:flex">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-500/75" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-500/75" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/75" />
                    </div>
                    <div className="shrink-0 rounded-md bg-primary/10 p-1 text-navy-accent">
                      <Terminal className="h-3.5 w-3.5" />
                    </div>
                    <span className="min-w-0 truncate font-mono text-[10px] sm:text-xs text-muted-foreground">
                      <span className="sm:hidden">{active.shortFile}</span>
                      <span className="hidden sm:inline">{active.file}</span>
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <div
                      role="tablist"
                      aria-label="Stack profile view"
                      className="inline-flex rounded-lg border border-border/50 bg-muted/90 p-0.5 font-mono text-[10px] sm:text-[11px]"
                    >
                      {(Object.keys(PROFILES) as ProfileMode[]).map((key) => {
                        const isActive = mode === key
                        return (
                          <button
                            key={key}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setMode(key)}
                            className={`relative cursor-pointer rounded-md px-2 py-1 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:px-2.5 ${
                              isActive
                                ? "text-primary-foreground"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="hero-terminal-tab"
                                transition={
                                  reduceMotion
                                    ? { duration: 0 }
                                    : { type: "spring", stiffness: 420, damping: 32 }
                                }
                                className="absolute inset-0 rounded-md bg-primary shadow-xs"
                              />
                            )}
                            <span className="relative z-10 sm:hidden">{PROFILES[key].shortLabel}</span>
                            <span className="relative z-10 hidden sm:inline">{PROFILES[key].label}</span>
                          </button>
                        )
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={handleCopy}
                      aria-label={copied ? "Copied" : "Copy code snippet"}
                      className="inline-flex items-center gap-1 shrink-0 cursor-pointer rounded-md border border-border/60 bg-background/80 p-1.5 text-muted-foreground transition-colors hover:border-[#264882]/50 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Code body: token-safe wrapping on mobile (zero clipping), single-line on sm+ */}
                <div className="relative z-20 overflow-hidden px-3 py-2.5 font-mono text-[11px] leading-[1.6] sm:px-5 sm:py-3 sm:text-[12.5px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={mode}
                      initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="w-full min-w-0 space-y-0.5 sm:space-y-1"
                    >
                      {active.lines.map((line, lineIdx) => (
                        <motion.div
                          key={lineIdx}
                          initial={reduceMotion ? false : { opacity: 0, x: -4 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.14, delay: lineIdx * 0.025 }}
                          className="flex min-w-0 items-start gap-2 sm:gap-3.5"
                        >
                          <span className="w-3.5 shrink-0 pt-px text-right text-[10px] text-muted-foreground/45 select-none sm:w-4 sm:text-[11px]">
                            {lineIdx + 1}
                          </span>
                          <code className="flex min-w-0 flex-1 flex-wrap items-baseline sm:block sm:whitespace-pre">
                            {line.map(([text, tone], tIdx) => (
                              <span
                                key={tIdx}
                                className={`${tokenClass(tone)} ${
                                  tone === "string" ? "whitespace-nowrap" : ""
                                }`}
                              >
                                {text}
                              </span>
                            ))}
                            {lineIdx === active.lines.length - 1 && (
                              <span
                                aria-hidden="true"
                                className="ml-1 inline-block h-3.5 w-1.5 translate-y-[2px] rounded-[1px] bg-primary/70 motion-safe:animate-pulse"
                              />
                            )}
                          </code>
                        </motion.div>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Telemetry footer */}
                <div className="relative z-20 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-border/60 bg-muted/35 px-3 py-1.5 font-mono text-[10px] text-muted-foreground sm:px-4 sm:py-2 sm:text-[11px]">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span className="font-medium text-foreground/85">{active.badge}</span>
                  </span>
                  <span className="hidden items-center gap-1.5 text-muted-foreground/80 md:inline-flex">
                    <Layers className="h-3 w-3 text-navy-accent" />
                    <span>Clean TypeScript Architecture</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Cpu className="h-3.5 w-3.5 shrink-0 text-navy-accent" />
                    <span>{active.metric}</span>
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* CTAs: compact & visible above the fold on both desktop & mobile */}
          <motion.div
            variants={rise}
            className="flex w-full flex-col items-stretch justify-center gap-2.5 pt-0.5 sm:w-auto sm:flex-row sm:items-center sm:gap-3"
          >
            <Button
              asChild
              size="lg"
              variant="glow"
              className="h-10 sm:h-10.5 w-full gap-2 rounded-full px-6 text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98] sm:w-auto"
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
              className="h-10 sm:h-10.5 w-full gap-2 rounded-full border-border/75 bg-card/90 px-6 text-sm font-semibold transition-transform hover:scale-[1.02] hover:border-[#264882]/45 hover:bg-accent/70 active:scale-[0.98] sm:w-auto"
            >
              <Link href="#contact">
                <span>Start Conversation</span>
                <ArrowUpRight className="h-4 w-4 text-navy-accent" />
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Tech marquee: unified BRAND_PATHS / STACK_LOGOS */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.65, delay: 0.45 }}
        className="relative z-10 mt-6 w-full max-w-full overflow-hidden border-y border-border/45 bg-card/70 py-2.5 sm:mt-8 sm:py-3"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-background to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-background to-transparent sm:w-28" />

        <div className="flex w-max animate-marquee motion-reduce:animate-none group-hover:[animation-play-state:paused]">
          <LogoTrack hidden={false} />
          <LogoTrack hidden />
        </div>
      </motion.div>
    </section>
  )
}
