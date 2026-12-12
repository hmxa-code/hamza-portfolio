"use client"

import * as React from "react"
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
  Sparkles,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  PanelTopClose,
  PanelTopOpen,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { SpotlightCard, SectionHeader } from "@/components/ui/motion-primitives"

const SKILL_LOGOS = {
  react:
    "https://img.icons8.com/external-tal-revivo-bold-tal-revivo/1200/external-react-a-javascript-library-for-building-user-interfaces-logo-bold-tal-revivo.jpg",
  wordpress:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREZPes2yr1K6gkrm6TyAJ96OCxBvFI5beIqdP8vD43GA&s=10",
  squarespace:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjJ5F_V2-l4bT6kzgQtg1vr5qc9wYFIooJJXfeLmno_Q&s=10",
  wix:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLeLkN_tIvRUxCqn_SFKO9N7yRQ96_P4JqcUYRBc52Wg&s=10",
  ghl:
    "https://wasifahmed.dev/wp-content/uploads/2026/06/Wasif-Ahmed-Portfolio-Slder-Img-11.png",
  nextjs:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRwvpQsSozNuhP8KxlOYtEoXrrJWq59frcD4W95rKISw&s=10",
  typescript:
    "https://img.icons8.com/fluent-systems-regular/1200/typescript.jpg",
  tailwind:
    "https://img.icons8.com/carbon_copy/1200/tailwind_css.jpg",
  shadcn:
    "https://shadcn-docs-nuxt.vercel.app/_vercel/image?url=%2Flogo.svg&w=1536&q=100",
  reactNative:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7Nv66EW75jue0nezd90mGuDZyaY24V5djiAc03iLYWlJkb43GXuBiAqr4&s=10",
  expo:
    "https://cdn.aptoide.com/imgs/7/a/6/7a6d971cd72cddc0757c191dd531756d_icon.png",
  mobileNav:
    "https://static.vecteezy.com/system/resources/previews/024/766/714/non_2x/navigation-pointer-black-glyph-ui-icon-gps-cursor-tracking-location-on-map-user-interface-design-silhouette-symbol-on-white-space-solid-pictogram-for-web-mobile-isolated-illustration-vector.jpg",
  nodejs:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQZumwY_oa8zi4JC5lkdA4S780kBddkNZ3rWr_2HpUG3y8X3yE8GbRoASe&s=10",
  expressjs:
    "https://images.seeklogo.com/logo-png/68/1/express-js-logo-png_seeklogo-681329.png",
  webhooksAuth:
    "https://img.icons8.com/androidL/1200/webhook--v1.jpg",
  mongodb:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP1iSBJP4Ac5U9feoT4ZwYlkrdZQSpsdd3ttC514uzkw&s=10",
  postgresql:
    "https://img.icons8.com/ios7/1200/postgreesql.jpg",
  supabase:
    "https://img.icons8.com/fluent-systems-regular/1200/supabase.jpg",
  mysql:
    "https://images.seeklogo.com/logo-png/9/1/mysql-logo-png_seeklogo-96582.png",
  figma:
    "https://img.icons8.com/androidL/1200/figma.jpg",
  adobeXd:
    "https://img.icons8.com/carbon_copy/1200/adobe-xd.jpg",
  git:
    "https://img.icons8.com/win10/1200/git.jpg",
  github:
    "https://s3-new.macosicons.com/macosicons/parse/Github_Desktop_5uKnDzajB0_lowResPng-88f3b0c8cb.png",
  vercel:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0bWvuqxmK0U_7sS6c9I2XoLxan4P9ZaX_hB1JBWe_NmqPW8ClWACQ07zu&s=10",
  netlify:
    "https://www.netlify.com/assets/logos/monogram/logo-netlify-monogram-lightmode.svg",
} as const

interface LogoBadgeItem {
  src: string
  alt: string
}

interface SkillItem {
  id: string
  name: string
  level: string
  logos: LogoBadgeItem[]
  features: string[]
}

interface SkillCategory {
  id: string
  label: string
  shortLabel: string
  icon: React.ElementType
  description: string
  skills: SkillItem[]
}

function SkillLogoBadge({ src, alt }: LogoBadgeItem) {
  const [failed, setFailed] = React.useState(false)

  if (!src || failed) {
    return (
      <span
        title={alt}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary shadow-2xs"
      >
        <Code2 className="h-4 w-4" />
      </span>
    )
  }

  return (
    <span
      title={alt}
      className="inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border/50 bg-white p-1 shadow-2xs transition-transform duration-300 group-hover:scale-105"
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain"
      />
    </span>
  )
}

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
        logos: [{ src: SKILL_LOGOS.react, alt: "React.js logo" }],
        features: ["Component Architecture", "Hooks & State Flow", "Reusable UI Patterns"],
      },
      {
        id: "nextjs",
        name: "Next.js",
        level: "Core Stack",
        logos: [{ src: SKILL_LOGOS.nextjs, alt: "Next.js logo" }],
        features: ["App Router", "SSR & Route Handling", "SEO-Ready Pages"],
      },
      {
        id: "typescript",
        name: "TypeScript",
        level: "Advanced",
        logos: [{ src: SKILL_LOGOS.typescript, alt: "TypeScript logo" }],
        features: ["Interfaces & Types", "Safer Refactoring", "API Payload Typing"],
      },
      {
        id: "tailwind-css",
        name: "Tailwind CSS",
        level: "Expert",
        logos: [{ src: SKILL_LOGOS.tailwind, alt: "Tailwind CSS logo" }],
        features: ["Responsive Layouts", "Utility Styling", "Consistent Design Tokens"],
      },
      {
        id: "shadcn-ui",
        name: "shadcn/ui",
        level: "Expert",
        logos: [{ src: SKILL_LOGOS.shadcn, alt: "shadcn/ui logo" }],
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
        logos: [{ src: SKILL_LOGOS.reactNative, alt: "React Native logo" }],
        features: ["Cross-Platform Screens", "Custom Components", "API Integration"],
      },
      {
        id: "expo-eas",
        name: "Expo & EAS Build",
        level: "Production Ready",
        logos: [{ src: SKILL_LOGOS.expo, alt: "Expo logo" }],
        features: ["Expo Router", "App Builds & Packaging", "Device Testing Workflows"],
      },
      {
        id: "mobile-ui-nav",
        name: "Mobile UI & Navigation",
        level: "Proficient",
        logos: [{ src: SKILL_LOGOS.mobileNav, alt: "Mobile UI & Navigation icon" }],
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
        logos: [{ src: SKILL_LOGOS.nodejs, alt: "Node.js logo" }],
        features: ["Server Runtime", "Async Workflows", "Backend Integrations"],
      },
      {
        id: "expressjs",
        name: "Express.js",
        level: "Core Stack",
        logos: [{ src: SKILL_LOGOS.expressjs, alt: "Express.js logo" }],
        features: ["REST API Endpoints", "Middleware & Validation", "Error Handling"],
      },
      {
        id: "webhooks-automation-auth",
        name: "Webhooks, Auth & Automation",
        level: "Proficient",
        logos: [{ src: SKILL_LOGOS.webhooksAuth, alt: "Webhooks & Automation icon" }],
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
        id: "mongodb",
        name: "MongoDB",
        level: "Core Stack",
        logos: [{ src: SKILL_LOGOS.mongodb, alt: "MongoDB logo" }],
        features: ["Document Modeling", "Mongoose Schemas", "CRUD & Queries"],
      },
      {
        id: "postgresql",
        name: "PostgreSQL",
        level: "Production Ready",
        logos: [{ src: SKILL_LOGOS.postgresql, alt: "PostgreSQL logo" }],
        features: ["Relational Tables", "Structured Queries", "Schema Design"],
      },
      {
        id: "supabase",
        name: "Supabase",
        level: "Production Ready",
        logos: [{ src: SKILL_LOGOS.supabase, alt: "Supabase logo" }],
        features: ["Postgres & Row Level Security", "Database Webhooks", "Edge Functions"],
      },
      {
        id: "mysql",
        name: "MySQL",
        level: "Proficient",
        logos: [{ src: SKILL_LOGOS.mysql, alt: "MySQL logo" }],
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
        logos: [{ src: SKILL_LOGOS.wordpress, alt: "WordPress logo" }],
        features: ["Business & Agency Sites", "Site Rebuilds & Fixes", "Responsive Layouts"],
      },
      {
        id: "squarespace",
        name: "Squarespace",
        level: "Experienced",
        logos: [{ src: SKILL_LOGOS.squarespace, alt: "Squarespace logo" }],
        features: ["Client Site Builds", "Page & Content Updates", "Structured Sections"],
      },
      {
        id: "wix",
        name: "Wix",
        level: "Experienced",
        logos: [{ src: SKILL_LOGOS.wix, alt: "Wix logo" }],
        features: ["Site Maintenance", "Targeted Page Updates", "Responsive Polish"],
      },
      {
        id: "ghl",
        name: "GoHighLevel (GHL)",
        level: "Experienced",
        logos: [{ src: SKILL_LOGOS.ghl, alt: "GoHighLevel logo" }],
        features: ["Landing Pages & Funnels", "CRM & Lead Flows", "Campaign Setup"],
      },
    ],
  },
  {
    id: "design-tooling",
    label: "UI/UX & Workflow Tools",
    shortLabel: "UI/UX & Tools",
    icon: Palette,
    description:
      "Interface prototyping, version control, and cloud deployments for fast iteration.",
    skills: [
      {
        id: "figma",
        name: "Figma",
        level: "Experienced",
        logos: [{ src: SKILL_LOGOS.figma, alt: "Figma logo" }],
        features: ["UI Wireframes & Layouts", "Design Systems", "Interactive Prototypes"],
      },
      {
        id: "adobe-xd",
        name: "Adobe XD",
        level: "Experienced",
        logos: [{ src: SKILL_LOGOS.adobeXd, alt: "Adobe XD logo" }],
        features: ["Screen Layouts", "Color & Type Guides", "UI Prototypes"],
      },
      {
        id: "git",
        name: "Git",
        level: "Daily Workflow",
        logos: [{ src: SKILL_LOGOS.git, alt: "Git logo" }],
        features: ["Branching & Commits", "Version History", "Clean Workflows"],
      },
      {
        id: "github",
        name: "GitHub",
        level: "Daily Workflow",
        logos: [{ src: SKILL_LOGOS.github, alt: "GitHub logo" }],
        features: ["Repositories & PRs", "Code Collaboration", "Project Tracking"],
      },
      {
        id: "vercel",
        name: "Vercel",
        level: "Daily Workflow",
        logos: [{ src: SKILL_LOGOS.vercel, alt: "Vercel logo" }],
        features: ["Next.js Deployments", "Preview URLs", "Env Configuration"],
      },
      {
        id: "netlify",
        name: "Netlify",
        level: "Daily Workflow",
        logos: [{ src: SKILL_LOGOS.netlify, alt: "Netlify logo" }],
        features: ["Web Hosting", "Build & Deploy Flows", "Site Configuration"],
      },
    ],
  },
]

type FilterTabId = "all" | string

export function Skills() {
  const prefersReducedMotion = useReducedMotion()
  const [activeTab, setActiveTab] = React.useState<FilterTabId>("frontend")
  const [menuOpen, setMenuOpen] = React.useState<boolean>(true)
  const railRef = React.useRef<HTMLDivElement>(null)

  const isAllSelected = activeTab === "all"
  const currentCategory =
    skillCategories.find((cat) => cat.id === activeTab) ?? skillCategories[0]
  const ActiveIcon = isAllSelected ? Layers : currentCategory.icon

  const visibleSkills: (SkillItem & { groupLabel: string })[] = React.useMemo(() => {
    if (isAllSelected) {
      return skillCategories.flatMap((cat) =>
        cat.skills.map((s) => ({ ...s, groupLabel: cat.shortLabel }))
      )
    }
    return currentCategory.skills.map((s) => ({
      ...s,
      groupLabel: currentCategory.shortLabel,
    }))
  }, [isAllSelected, currentCategory])

  const scrollRail = (direction: "left" | "right") => {
    if (!railRef.current) return
    const amount = direction === "left" ? -240 : 240
    railRef.current.scrollBy({ left: amount, behavior: "smooth" })
  }

  const allTabs: {
    id: FilterTabId
    label: string
    shortLabel: string
    icon: React.ElementType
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

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden bg-background py-20 sm:py-24"
    >
      {/* Subtle Ambient Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 h-80 w-80 rounded-full bg-primary/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[130px]"
      />

      <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          headingId="skills-heading"
          badge="Technical Stack"
          badgeIcon={<Sparkles className="h-3.5 w-3.5" />}
          title={
            <>
              Tools &amp;{" "}
              <span className="bg-gradient-to-r from-primary via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                Capabilities
              </span>
            </>
          }
          description="Full-stack web and mobile engineering alongside CMS platforms, CRM funnels, and UI workflows."
        />

        {/* Top Horizontal Category Bar with Animated Pill & Toggle Menu */}
        <div className="mb-6 rounded-2xl border border-border/60 bg-card/75 p-2 backdrop-blur-xl shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <AnimatePresence mode="wait" initial={false}>
              {menuOpen ? (
                <motion.div
                  key="expanded-rail"
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, x: -8 }}
                  transition={{ duration: 0.18 }}
                  className="flex min-w-0 flex-1 items-center gap-1.5"
                >
                  <button
                    type="button"
                    onClick={() => scrollRail("left")}
                    aria-label="Scroll categories left"
                    className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border/50 bg-background/70 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground md:inline-flex cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <div
                    ref={railRef}
                    role="tablist"
                    aria-label="Skill categories"
                    className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5"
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
                          onClick={() => setActiveTab(tab.id)}
                          className={`relative inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm cursor-pointer ${
                            isActive
                              ? "text-primary-foreground"
                              : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="skills-active-tab"
                              transition={
                                prefersReducedMotion
                                  ? { duration: 0 }
                                  : { type: "spring", stiffness: 380, damping: 32 }
                              }
                              className="absolute inset-0 rounded-xl bg-primary shadow-sm shadow-primary/25"
                            />
                          )}
                          <Icon
                            className={`relative z-10 h-4 w-4 shrink-0 ${
                              isActive ? "text-primary-foreground" : "text-primary"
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
                    className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border/50 bg-background/70 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground md:inline-flex cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="collapsed-rail"
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, x: -8 }}
                  transition={{ duration: 0.18 }}
                  className="flex min-w-0 flex-1 items-center gap-2 px-2"
                >
                  <span className="inline-flex items-center gap-2 rounded-xl bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary sm:text-sm">
                    <ActiveTabIcon className="h-4 w-4 shrink-0" />
                    <span>{activeTabMeta.label}</span>
                    <span className="rounded bg-primary/15 px-1.5 py-0.5 font-mono text-[10px]">
                      {activeTabMeta.count}
                    </span>
                  </span>
                  <span className="hidden truncate text-xs text-muted-foreground sm:inline">
                    Category bar collapsed — toggle menu to switch stacks
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-border/60 bg-background/80 px-3 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-accent/60 cursor-pointer"
            >
              {menuOpen ? (
                <>
                  <PanelTopClose className="h-3.5 w-3.5 text-primary" />
                  <span>Hide Menu</span>
                </>
              ) : (
                <>
                  <PanelTopOpen className="h-3.5 w-3.5 text-primary" />
                  <span>Show Menu</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Compact Active Strip Banner */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/55 bg-card/60 px-4 py-3 backdrop-blur-md">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary">
              <ActiveIcon className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-bold tracking-tight sm:text-base">
                  {isAllSelected ? "All Technical Stacks" : currentCategory.label}
                </h3>
                <span className="hidden text-xs text-muted-foreground lg:inline">
                  —{" "}
                  {isAllSelected
                    ? "Complete overview across frontend, mobile, backend, databases, CMS/CRM, and tools."
                    : currentCategory.description}
                </span>
              </div>
            </div>
          </div>

          <Badge
            variant="secondary"
            className="shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[11px]"
          >
            {visibleSkills.length} {visibleSkills.length === 1 ? "Item" : "Items"}
          </Badge>
        </div>

        {/* Staggered Spotlight Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={String(activeTab)}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5"
          >
            {visibleSkills.map((skill, idx) => (
              <motion.div
                key={`${skill.groupLabel}-${skill.id}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.3,
                  delay: prefersReducedMotion ? 0 : Math.min(idx * 0.04, 0.35),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <SpotlightCard className="h-full p-5 sm:p-6 flex flex-col justify-between hover:-translate-y-0.5">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex shrink-0 items-center gap-1.5">
                          {skill.logos.map((logo) => (
                            <SkillLogoBadge
                              key={logo.alt}
                              src={logo.src}
                              alt={logo.alt}
                            />
                          ))}
                        </div>
                        <h4 className="text-base font-bold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-lg">
                          {skill.name}
                        </h4>
                      </div>

                      <span className="shrink-0 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-primary sm:text-[11px]">
                        {skill.level}
                      </span>
                    </div>

                    <ul className="space-y-2 border-t border-border/40 pt-3.5">
                      {skill.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-xs text-muted-foreground sm:text-[13px]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border/40 pt-3 font-mono text-[11px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-primary" />
                      <span>{isAllSelected ? skill.groupLabel : "Hands-On"}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-emerald-500">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Active
                    </span>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
