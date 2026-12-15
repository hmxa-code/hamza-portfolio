"use client"

import * as React from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import {
  Code2,
  Smartphone,
  Server,
  Database,
  Globe,
  Palette,
  CheckCircle2,
  Layers,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  PanelTopClose,
  PanelTopOpen,
  Navigation,
  Webhook,
  type LucideIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { BrandTile } from "@/components/ui/brand-icon"
import { SpotlightCard, SectionHeader } from "@/components/ui/motion-primitives"
import { type BrandSlug } from "@/lib/brand-logos"

type SkillLogo =
  | { kind: "brand"; slug: BrandSlug; alt: string }
  | { kind: "icon"; icon: LucideIcon; alt: string }

interface SkillItem {
  id: string
  name: string
  level: string
  logo: SkillLogo
  features: string[]
}

interface SkillCategory {
  id: string
  label: string
  shortLabel: string
  icon: LucideIcon
  description: string
  skills: SkillItem[]
}

type SkillWithGroup = SkillItem & { groupLabel: string }

const tileBase =
  "inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#264882]/25 bg-primary/10 text-navy-accent shadow-2xs transition-transform duration-300 group-hover:scale-105 dark:border-[#6f90c2]/25"

function LogoTile({ logo }: { logo: SkillLogo }) {
  if (logo.kind === "brand") {
    return <BrandTile slug={logo.slug} alt={logo.alt} size="md" />
  }

  const Icon = logo.icon
  return (
    <span role="img" aria-label={logo.alt} className={tileBase}>
      <Icon className="h-4 w-4" aria-hidden="true" />
    </span>
  )
}

const brand = (slug: BrandSlug, alt: string): SkillLogo => ({ kind: "brand", slug, alt })

const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend & Web UI",
    shortLabel: "Frontend",
    icon: Code2,
    description:
      "Responsive, type-safe, and interactive web applications built with modern React and Next.js architecture.",
    skills: [
      {
        id: "reactjs",
        name: "React.js",
        level: "Core Stack",
        logo: brand("react", "React.js logo"),
        features: ["Component Architecture", "Hooks & State Flow", "Reusable UI Patterns"],
      },
      {
        id: "nextjs",
        name: "Next.js",
        level: "Core Stack",
        logo: brand("nextjs", "Next.js logo"),
        features: ["App Router", "SSR & Route Handling", "SEO-Ready Pages"],
      },
      {
        id: "typescript",
        name: "TypeScript",
        level: "Advanced",
        logo: brand("typescript", "TypeScript logo"),
        features: ["Interfaces & Types", "Safer Refactoring", "API Payload Typing"],
      },
      {
        id: "tailwind-css",
        name: "Tailwind CSS",
        level: "Expert",
        logo: brand("tailwind", "Tailwind CSS logo"),
        features: ["Responsive Layouts", "Utility Styling", "Consistent Design Tokens"],
      },
      {
        id: "shadcn-ui",
        name: "shadcn/ui",
        level: "Expert",
        logo: brand("shadcn", "shadcn/ui logo"),
        features: ["Accessible Components", "Radix Primitives", "Theme Customization"],
      },
    ],
  },
  {
    id: "mobile",
    label: "Mobile Engineering",
    shortLabel: "Mobile",
    icon: Smartphone,
    description:
      "Cross-platform mobile apps with structured navigation, responsive scaling, and production builds.",
    skills: [
      {
        id: "react-native",
        name: "React Native",
        level: "Core Stack",
        logo: brand("reactNative", "React Native logo"),
        features: ["Cross-Platform Screens", "Custom Components", "API Integration"],
      },
      {
        id: "expo-eas",
        name: "Expo & EAS Build",
        level: "Production Ready",
        logo: brand("expo", "Expo logo"),
        features: ["Expo Router", "App Builds & Packaging", "Device Testing Workflows"],
      },
      {
        id: "mobile-ui-nav",
        name: "Mobile UI & Navigation",
        level: "Proficient",
        logo: { kind: "icon", icon: Navigation, alt: "Mobile UI & Navigation icon" },
        features: ["Adaptive Sizing", "Form & State UX", "Smooth Navigation"],
      },
    ],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    shortLabel: "Backend",
    icon: Server,
    description:
      "RESTful services, authentication flows, and backend logic powering web, mobile, and CRM/ERP apps.",
    skills: [
      {
        id: "nodejs",
        name: "Node.js",
        level: "Core Stack",
        logo: brand("nodejs", "Node.js logo"),
        features: ["Server Runtime", "Async Workflows", "Backend Integrations"],
      },
      {
        id: "nestjs",
        name: "NestJS",
        level: "Core Stack",
        logo: brand("nestjs", "NestJS logo"),
        features: ["Modular Architecture", "Guards & RBAC", "Microservices & REST"],
      },
      {
        id: "expressjs",
        name: "Express.js",
        level: "Core Stack",
        logo: brand("expressjs", "Express.js logo"),
        features: ["REST API Endpoints", "Middleware & Validation", "Error Handling"],
      },
      {
        id: "webhooks-automation-auth",
        name: "Webhooks, Auth & Automation",
        level: "Proficient",
        logo: { kind: "icon", icon: Webhook, alt: "Webhooks & Automation icon" },
        features: ["Event-Driven Triggers", "Auth & Session Flows", "Workflow Pipelines"],
      },
    ],
  },
  {
    id: "database",
    label: "Databases & BaaS",
    shortLabel: "Databases",
    icon: Database,
    description:
      "Relational and document data modeling with clean schemas, queries, and access policies.",
    skills: [
      {
        id: "postgresql",
        name: "PostgreSQL",
        level: "Production Ready",
        logo: brand("postgresql", "PostgreSQL logo"),
        features: ["Relational Tables", "Structured Queries", "Schema Design"],
      },
      {
        id: "supabase",
        name: "Supabase",
        level: "Production Ready",
        logo: brand("supabase", "Supabase logo"),
        features: ["Postgres & Row Level Security", "Database Webhooks", "Edge Functions"],
      },
      {
        id: "mongodb",
        name: "MongoDB",
        level: "Core Stack",
        logo: brand("mongodb", "MongoDB logo"),
        features: ["Document Modeling", "Mongoose Schemas", "CRUD & Queries"],
      },
      {
        id: "redis",
        name: "Redis",
        level: "Production Ready",
        logo: brand("redis", "Redis logo"),
        features: ["Session Caching", "Rate Limiting", "Low-Latency Lookups"],
      },
      {
        id: "mysql",
        name: "MySQL",
        level: "Proficient",
        logo: brand("mysql", "MySQL logo"),
        features: ["Relational Joins", "Schema Design", "App Data Persistence"],
      },
    ],
  },
  {
    id: "cms",
    label: "CMS & CRM Platforms",
    shortLabel: "CMS & CRM",
    icon: Globe,
    description:
      "Client websites, page rebuilds, maintenance, and CRM funnels tailored for business workflows.",
    skills: [
      {
        id: "wordpress",
        name: "WordPress & Elementor",
        level: "Experienced",
        logo: brand("wordpress", "WordPress logo"),
        features: ["Business & Agency Sites", "Site Rebuilds & Fixes", "Responsive Layouts"],
      },
      {
        id: "squarespace",
        name: "Squarespace",
        level: "Experienced",
        logo: brand("squarespace", "Squarespace logo"),
        features: ["Client Site Builds", "Page & Content Updates", "Structured Sections"],
      },
      {
        id: "wix",
        name: "Wix",
        level: "Experienced",
        logo: brand("wix", "Wix logo"),
        features: ["Site Maintenance", "Targeted Page Updates", "Responsive Polish"],
      },
      {
        id: "ghl",
        name: "GoHighLevel (GHL)",
        level: "Experienced",
        logo: brand("ghl", "GoHighLevel logo"),
        features: ["Landing Pages & Funnels", "CRM & Lead Flows", "Campaign Setup"],
      },
      {
        id: "hugo",
        name: "Hugo SSG",
        level: "Experienced",
        logo: brand("hugo", "Hugo SSG logo"),
        features: ["Jamstack Static Sites", "Go Templates", "Sub-1s Page Speeds"],
      },
    ],
  },
  {
    id: "design-tooling",
    label: "UI/UX & Workflow Tools",
    shortLabel: "UI/UX & Tools",
    icon: Palette,
    description:
      "Interface prototyping, version control, containers, and cloud deployments for fast iteration.",
    skills: [
      {
        id: "figma",
        name: "Figma",
        level: "Experienced",
        logo: brand("figma", "Figma logo"),
        features: ["UI Wireframes & Layouts", "Design Systems", "Interactive Prototypes"],
      },
      {
        id: "adobe-xd",
        name: "Adobe XD",
        level: "Experienced",
        logo: brand("adobeXd", "Adobe XD logo"),
        features: ["Screen Layouts", "Color & Type Guides", "UI Prototypes"],
      },
      {
        id: "git",
        name: "Git",
        level: "Daily Workflow",
        logo: brand("git", "Git logo"),
        features: ["Branching & Commits", "Version History", "Clean Workflows"],
      },
      {
        id: "github",
        name: "GitHub",
        level: "Daily Workflow",
        logo: brand("github", "GitHub logo"),
        features: ["Repositories & PRs", "Code Collaboration", "Project Tracking"],
      },
      {
        id: "docker",
        name: "Docker",
        level: "Production Ready",
        logo: brand("docker", "Docker logo"),
        features: ["Containerized Services", "Multi-Stage Builds", "CI/CD Parity"],
      },
      {
        id: "vercel",
        name: "Vercel",
        level: "Daily Workflow",
        logo: brand("vercel", "Vercel logo"),
        features: ["Next.js Deployments", "Preview URLs", "Env Configuration"],
      },
      {
        id: "netlify",
        name: "Netlify",
        level: "Daily Workflow",
        logo: brand("netlify", "Netlify logo"),
        features: ["Web Hosting", "Build & Deploy Flows", "Site Configuration"],
      },
    ],
  },
]

type FilterTabId = "all" | string

export function Skills() {
  const reduceMotion = useReducedMotion()
  const [activeTab, setActiveTab] = React.useState<FilterTabId>("frontend")
  const [menuOpen, setMenuOpen] = React.useState(true)

  const sectionRef = React.useRef<HTMLElement>(null)
  const gridRef = React.useRef<HTMLDivElement>(null)
  const railRef = React.useRef<HTMLDivElement>(null)
  const skipFirstTabAnimation = React.useRef(true)

  const isAllSelected = activeTab === "all"
  const currentCategory =
    skillCategories.find((cat) => cat.id === activeTab) ?? skillCategories[0]
  const ActiveIcon = isAllSelected ? Layers : currentCategory.icon

  const visibleSkills: SkillWithGroup[] = React.useMemo(() => {
    if (isAllSelected) {
      return skillCategories.flatMap((cat) =>
        cat.skills.map((s) => ({ ...s, groupLabel: cat.shortLabel }))
      )
    }
    return currentCategory.skills.map((s) => ({ ...s, groupLabel: currentCategory.shortLabel }))
  }, [isAllSelected, currentCategory])

  const allTabs: {
    id: FilterTabId
    label: string
    shortLabel: string
    icon: LucideIcon
    count: number
  }[] = [
    {
      id: "all",
      label: "All Stacks",
      shortLabel: "All",
      icon: SlidersHorizontal,
      count: skillCategories.reduce((sum, c) => sum + c.skills.length, 0),
    },
    ...skillCategories.map((c) => ({
      id: c.id,
      label: c.label,
      shortLabel: c.shortLabel,
      icon: c.icon,
      count: c.skills.length,
    })),
  ]

  const activeTabMeta = allTabs.find((t) => t.id === activeTab) ?? allTabs[1]
  const ActiveTabIcon = activeTabMeta.icon

  /* GSAP: orchestrated scroll reveal when section enters view */
  React.useEffect(() => {
    if (reduceMotion || !sectionRef.current) return
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      gsap.from(".skills-reveal", {
        opacity: 0,
        y: 16,
        duration: 0.65,
        ease: "power3.out",
        stagger: 0.09,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      })

      if (gridRef.current) {
        gsap.from(".skill-card", {
          opacity: 0,
          y: 16,
          scale: 0.98,
          duration: 0.55,
          ease: "power3.out",
          stagger: { each: 0.05, from: "start" },
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 85%",
            once: true,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [reduceMotion])

  /* GSAP: restagger grid cards on tab switch */
  React.useEffect(() => {
    if (skipFirstTabAnimation.current) {
      skipFirstTabAnimation.current = false
      return
    }
    if (reduceMotion || !gridRef.current) return

    const cards = gridRef.current.querySelectorAll(".skill-card")
    gsap.fromTo(
      cards,
      { opacity: 0, y: 12, scale: 0.975 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.42,
        ease: "power3.out",
        stagger: 0.04,
        clearProps: "transform,opacity",
      }
    )
  }, [activeTab, reduceMotion])

  const scrollRail = (direction: "left" | "right") => {
    railRef.current?.scrollBy({
      left: direction === "left" ? -240 : 240,
      behavior: reduceMotion ? "auto" : "smooth",
    })
  }

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-labelledby="skills-heading"
      className="section-shell relative overflow-x-clip border-t border-border/35 bg-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 -right-24 hidden h-80 w-80 bg-navy-radial md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -left-24 hidden h-72 w-72 bg-navy-radial md:block"
      />

      <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="skills-reveal">
          <SectionHeader
            index="02 //"
            headingId="skills-heading"
            badge="Technical Stack"
            title={
              <>
                Tools &amp; <span className="text-navy-gradient">Capabilities</span>
              </>
            }
            description="Full-stack web and mobile engineering alongside CMS platforms, CRM funnels, and UI workflows."
          />
        </div>

        {/* Category rail */}
        <div className="skills-reveal rounded-2xl border border-border/65 bg-card/90 p-1.5 shadow-xs">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <AnimatePresence mode="wait" initial={false}>
              {menuOpen ? (
                <motion.div
                  key="expanded-rail"
                  initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, x: -6 }}
                  transition={{ duration: 0.16 }}
                  className="flex min-w-0 flex-1 items-center gap-1.5"
                >
                  <button
                    type="button"
                    onClick={() => scrollRail("left")}
                    aria-label="Scroll categories left"
                    className="hidden h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border/60 bg-background/70 text-muted-foreground transition-colors hover:border-[#264882]/45 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:inline-flex"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <div
                    ref={railRef}
                    role="tablist"
                    aria-label="Skill categories"
                    className="no-scrollbar scroll-mask-x flex min-w-0 flex-1 snap-x snap-mandatory items-center gap-1 overflow-x-auto px-2 py-0.5 sm:px-1"
                  >
                    {allTabs.map((tab) => {
                      const Icon = tab.icon
                      const isActive = activeTab === tab.id
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-controls="skills-panel"
                          onClick={(e) => {
                            setActiveTab(tab.id)
                            e.currentTarget.scrollIntoView({
                              behavior: reduceMotion ? "auto" : "smooth",
                              inline: "center",
                              block: "nearest",
                            })
                          }}
                          className={`relative inline-flex shrink-0 snap-start cursor-pointer items-center gap-1.5 sm:gap-2 rounded-xl px-2.5 sm:px-3 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:text-sm ${
                            isActive
                              ? "text-primary-foreground"
                              : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="skills-active-tab"
                              transition={
                                reduceMotion
                                  ? { duration: 0 }
                                  : { type: "spring", stiffness: 380, damping: 32 }
                              }
                              className="absolute inset-0 rounded-xl bg-primary shadow-xs"
                            />
                          )}
                          <Icon
                            aria-hidden="true"
                            className={`relative z-10 h-3.5 w-3.5 shrink-0 ${
                              isActive ? "text-primary-foreground" : "text-navy-accent"
                            }`}
                          />
                          <span className="relative z-10 sm:hidden">{tab.shortLabel}</span>
                          <span className="relative z-10 hidden sm:inline">{tab.label}</span>
                          <span
                            className={`relative z-10 rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                              isActive
                                ? "bg-primary-foreground/15 text-primary-foreground"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {tab.count}
                          </span>
                        </button>
                      )
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollRail("right")}
                    aria-label="Scroll categories right"
                    className="hidden h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border/60 bg-background/70 text-muted-foreground transition-colors hover:border-[#264882]/45 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:inline-flex"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="collapsed-rail"
                  initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, x: -6 }}
                  transition={{ duration: 0.16 }}
                  className="flex min-w-0 flex-1 items-center gap-3 px-2"
                >
                  <span className="inline-flex items-center gap-2 rounded-xl bg-primary/10 px-3 py-1 text-xs font-medium text-navy-accent sm:text-sm">
                    <ActiveTabIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{activeTabMeta.label}</span>
                    <span className="rounded bg-primary/15 px-1.5 py-0.5 font-mono text-[10px]">
                      {activeTabMeta.count}
                    </span>
                  </span>
                  <span className="hidden truncate text-xs text-muted-foreground sm:inline">
                    Menu hidden. Open it to switch stacks.
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-border/60 bg-background/80 px-2.5 sm:px-3 text-xs font-medium text-foreground transition-colors hover:border-[#264882]/45 hover:bg-accent/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {menuOpen ? (
                <>
                  <PanelTopClose className="h-3.5 w-3.5 text-navy-accent" aria-hidden="true" />
                  <span className="hidden sm:inline">Hide menu</span>
                </>
              ) : (
                <>
                  <PanelTopOpen className="h-3.5 w-3.5 text-navy-accent" aria-hidden="true" />
                  <span className="hidden sm:inline">Show menu</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Active category summary */}
        <div className="skills-reveal mt-3.5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/60 bg-card/85 px-3.5 py-2.5 sm:px-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#264882]/25 bg-primary/10 text-navy-accent dark:border-[#6f90c2]/25">
              <ActiveIcon className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold tracking-tight sm:text-base">
                {isAllSelected ? "All technical stacks" : currentCategory.label}
              </h3>
              <p className="mt-0.5 hidden text-xs text-muted-foreground lg:block">
                {isAllSelected
                  ? "Complete overview across frontend, mobile, backend, databases, CMS/CRM, and tools."
                  : currentCategory.description}
              </p>
            </div>
          </div>

          <Badge variant="secondary" className="shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[11px]">
            {visibleSkills.length} {visibleSkills.length === 1 ? "item" : "items"}
          </Badge>
        </div>

        {/* Skill grid */}
        <div
          ref={gridRef}
          id="skills-panel"
          role="tabpanel"
          aria-label={isAllSelected ? "All technical stacks" : currentCategory.label}
          className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"
        >
          {visibleSkills.map((skill) => (
            <div key={`${skill.groupLabel}-${skill.id}`} className="skill-card h-full">
              <SpotlightCard className="group h-full p-3.5 sm:p-4.5 transition-transform duration-300 hover:-translate-y-0.5">
                <div className="flex h-full flex-col justify-between gap-2.5 sm:gap-3">
                  <div className="space-y-2.5 sm:space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <LogoTile logo={skill.logo} />
                        <h4 className="min-w-0 text-[15px] font-bold tracking-tight text-foreground transition-colors group-hover:text-navy-accent sm:text-base">
                          {skill.name}
                        </h4>
                      </div>
                      <span className="shrink-0 rounded-full border border-[#264882]/25 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-navy-accent dark:border-[#6f90c2]/25">
                        {skill.level}
                      </span>
                    </div>

                    <ul className="space-y-1.5 border-t border-border/45 pt-2.5">
                      {skill.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-xs text-muted-foreground sm:text-[13px]"
                        >
                          <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between border-t border-border/45 pt-2.5 font-mono text-[11px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-navy-accent" aria-hidden="true" />
                      <span>{isAllSelected ? skill.groupLabel : "Hands-on"}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Active
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
