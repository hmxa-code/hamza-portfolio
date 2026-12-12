"use client"

import * as React from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import {
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Lock,
  Flame,
  LayoutGrid,
  Maximize2,
  X,
  Code2,
  Globe,
  Zap,
  Layers,
  Server,
  Briefcase,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { SpotlightCard, SectionHeader } from "@/components/ui/motion-primitives"

type FilterGroup = "all" | "saas" | "cms" | "funnels"

type PlatformKind =
  | "nextjs"
  | "wordpress"
  | "squarespace"
  | "wix"
  | "ghl"
  | "hugo"

const PLATFORM_LOGOS = {
  wordpress:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREZPes2yr1K6gkrm6TyAJ96OCxBvFI5beIqdP8vD43GA&s=10",
  squarespace:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjJ5F_V2-l4bT6kzgQtg1vr5qc9wYFIooJJXfeLmno_Q&s=10",
  wix:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLeLkN_tIvRUxCqn_SFKO9N7yRQ96_P4JqcUYRBc52Wg&s=10",
  ghl:
    "https://wasifahmed.dev/wp-content/uploads/2026/06/Wasif-Ahmed-Portfolio-Slder-Img-11.png",
  react:
    "https://img.icons8.com/external-tal-revivo-bold-tal-revivo/1200/external-react-a-javascript-library-for-building-user-interfaces-logo-bold-tal-revivo.jpg",
  nextjs:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRwvpQsSozNuhP8KxlOYtEoXrrJWq59frcD4W95rKISw&s=10",
  jamstack:
    "https://static.wixstatic.com/media/1fe0aa_6a82e3074ef24a77a133210d7fd5814a~mv2.png/v1/fit/w_2500,h_1330,al_c/1fe0aa_6a82e3074ef24a77a133210d7fd5814a~mv2.png",
} as const

interface Project {
  id: string
  title: string
  filterGroup: Exclude<FilterGroup, "all">
  platform: PlatformKind
  logoUrl: string
  logoAlt: string
  categoryLabel: string
  clientLabel: string
  description: string
  scopeSummary: string
  highlights?: { label: string; value: string }[]
  tags: string[]
  liveUrl?: string
  isFeatured?: boolean
  wideInAll?: boolean
  linkComingSoon?: boolean
  metrics: string
  subLinks?: { name: string; url: string }[]
}

function TabLogo({
  src,
  alt,
  fallback: FallbackIcon,
  isActive,
}: {
  src?: string
  alt: string
  fallback: React.ElementType
  isActive: boolean
}) {
  const [failed, setFailed] = React.useState(false)

  if (!src || failed) {
    return (
      <FallbackIcon
        className={`relative z-10 h-3.5 w-3.5 shrink-0 ${
          isActive ? "text-primary-foreground" : "text-navy-accent"
        }`}
      />
    )
  }

  return (
    <span className="relative z-10 inline-flex h-4 w-4 items-center justify-center rounded-full bg-white p-0.5 overflow-hidden shrink-0">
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

function PlatformIconBadge({
  platform,
  logoUrl,
  logoAlt,
}: {
  platform: PlatformKind
  logoUrl?: string
  logoAlt?: string
}) {
  const [failed, setFailed] = React.useState(false)

  const fallbackMap: Record<PlatformKind, React.ElementType> = {
    nextjs: Code2,
    wordpress: Globe,
    squarespace: Layers,
    wix: Briefcase,
    ghl: Zap,
    hugo: Server,
  }
  const FallbackIcon = fallbackMap[platform]

  if (!logoUrl || failed) {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-navy-accent border border-[#264882]/25 dark:border-[#6f90c2]/25 shrink-0">
        <FallbackIcon className="h-3.5 w-3.5" />
      </span>
    )
  }

  return (
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white p-1 border border-border/55 shadow-xs shrink-0 overflow-hidden">
      <img
        src={logoUrl}
        alt={logoAlt ?? "Platform logo"}
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-contain"
      />
    </span>
  )
}

const projectsData: Project[] = [
  {
    id: "recommendas",
    title: "Recommendas Platform",
    filterGroup: "saas",
    platform: "nextjs",
    logoUrl: PLATFORM_LOGOS.react,
    logoAlt: "React & Next.js Logo",
    categoryLabel: "React / Next.js SaaS",
    clientLabel: "ASA Global Digital",
    description:
      "Production SaaS platform where professionals request, track, verify, and share tamper-resistant recommendation letters with live status lifecycles and analytics.",
    scopeSummary: "Full architectural migration from React/Bootstrap to Next.js, NestJS & AWS",
    highlights: [
      { label: "Frontend", value: "Next.js + shadcn/ui" },
      { label: "Backend & Cache", value: "NestJS + Redis" },
      { label: "Data & Cloud", value: "NeonDB, Supabase & AWS" },
    ],
    tags: ["Next.js", "NestJS", "TypeScript", "Redis", "shadcn/ui", "AWS S3", "Docker"],
    liveUrl: "https://www.recommendas.com/",
    isFeatured: true,
    wideInAll: true,
    metrics: "Production SaaS",
  },
  {
    id: "wholcure-crm",
    title: "Wholcure CRM Platform",
    filterGroup: "saas",
    platform: "nextjs",
    logoUrl: PLATFORM_LOGOS.nextjs,
    logoAlt: "Next.js Logo",
    categoryLabel: "Next.js Enterprise CRM",
    clientLabel: "Wholcure",
    description:
      "Multi-module business CRM system engineered for lead tracking, sales pipelines, company records, and role-based access control (RBAC).",
    scopeSummary: "Leads, pipelines, finance/medical modules & RBAC permissions",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "RBAC"],
    isFeatured: true,
    linkComingSoon: true,
    metrics: "Multi-Module CRM",
  },
  {
    id: "coremedix-health",
    title: "CoreMedix Health",
    filterGroup: "cms",
    platform: "wordpress",
    logoUrl: PLATFORM_LOGOS.wordpress,
    logoAlt: "WordPress Logo",
    categoryLabel: "WordPress",
    clientLabel: "Nash IT Solutions",
    description:
      "Health & wellness website rebuilt across two full iterations with refined storefront layouts, structured product sections, and mobile responsiveness.",
    scopeSummary: "2-phase layout overhaul, product sections & responsive UI",
    tags: ["WordPress", "Rebuilt 2x", "Nash IT Solutions", "Responsive UI"],
    liveUrl: "https://coremedixhealth.com/",
    metrics: "Rebuilt 2x",
  },
  {
    id: "umairix",
    title: "Umairix",
    filterGroup: "cms",
    platform: "wordpress",
    logoUrl: PLATFORM_LOGOS.wordpress,
    logoAlt: "WordPress Logo",
    categoryLabel: "WordPress",
    clientLabel: "ProxDigi",
    description:
      "Project-based agency & business WordPress website featuring clean page hierarchy, structured service blocks, and mobile-ready responsiveness.",
    scopeSummary: "End-to-end WordPress page layout & responsive build",
    tags: ["WordPress", "ProxDigi", "Project-Based", "Web Layout"],
    liveUrl: "https://umairix.com/",
    metrics: "ProxDigi Build",
  },
  {
    id: "sun-profaction",
    title: "SunPower / Profaction PK",
    filterGroup: "cms",
    platform: "wordpress",
    logoUrl: PLATFORM_LOGOS.wordpress,
    logoAlt: "WordPress Logo",
    categoryLabel: "WordPress",
    clientLabel: "Nash IT Solutions",
    description:
      "Solar energy solutions website crafted for clear service presentation, solution breakdowns, and conversion-ready inquiry sections.",
    scopeSummary: "Solar services showcase, inquiry sections & mobile polish",
    tags: ["WordPress", "Nash IT Solutions", "Solar Energy", "Landing Sections"],
    liveUrl: "https://sun.profactionpk.com/",
    metrics: "Nash IT Build",
  },
  {
    id: "champions-karachi",
    title: "Champions Karachi",
    filterGroup: "cms",
    platform: "wordpress",
    logoUrl: PLATFORM_LOGOS.wordpress,
    logoAlt: "WordPress Logo",
    categoryLabel: "WordPress",
    clientLabel: "Nash IT Solutions",
    description:
      "Commercial web presence built for product and service showcases with clean grid sections, fast navigation, and responsive adaptation.",
    scopeSummary: "Product catalog sections & responsive WordPress UI",
    tags: ["WordPress", "Nash IT Solutions", "Showcase Site", "Responsive"],
    liveUrl: "https://championfanskarachi.com/",
    metrics: "Nash IT Build",
  },
  {
    id: "raw-building-group",
    title: "Raw Building Group",
    filterGroup: "cms",
    platform: "squarespace",
    logoUrl: PLATFORM_LOGOS.squarespace,
    logoAlt: "Squarespace Logo",
    categoryLabel: "Squarespace",
    clientLabel: "Nozentra",
    description:
      "Australian construction & building site build and content rebuild with clear service hierarchy and structured responsive page blocks.",
    scopeSummary: "Page architecture rebuild, copy layout & service blocks",
    tags: ["Squarespace", "Nozentra", "Page Rebuild", "Content Structure"],
    liveUrl: "https://www.rawbuildinggroup.com.au/",
    metrics: "Site Rebuild",
  },
  {
    id: "mysolectric",
    title: "MySolectric",
    filterGroup: "cms",
    platform: "wix",
    logoUrl: PLATFORM_LOGOS.wix,
    logoAlt: "Wix Logo",
    categoryLabel: "Wix",
    clientLabel: "Nozentra",
    description:
      "Ongoing Wix website maintenance and targeted task updates ensuring live pages stay accurate, visually clean, and responsive across devices.",
    scopeSummary: "Ongoing site maintenance, UI fixes & page updates",
    tags: ["Wix", "Nozentra", "Website Maintenance", "Task Updates"],
    liveUrl: "https://www.mysolectric.com/",
    metrics: "Maintained Site",
  },
  {
    id: "ghl-cdl-ecosystem",
    title: "CDL & Driving Schools Funnel Pages",
    filterGroup: "funnels",
    platform: "ghl",
    logoUrl: PLATFORM_LOGOS.ghl,
    logoAlt: "GoHighLevel Logo",
    categoryLabel: "GoHighLevel (GHL)",
    clientLabel: "StrideSol / PartnersCDL",
    description:
      "Conversion-focused landing pages, campaign funnels, and lead-intake flows integrated directly with CRM workflows across 5 commercial driving academies.",
    scopeSummary: "5 live academy funnels with CRM lead-capture automation",
    tags: ["GoHighLevel (GHL)", "Landing Pages", "CRM Funnels", "Lead Capture"],
    liveUrl: "https://cdlprodriver.com/home",
    isFeatured: true,
    wideInAll: true,
    metrics: "5 Live Pages",
    subLinks: [
      { name: "Pegasus CDL", url: "https://www.pegasus.partnerscdl.com/home-page-638504" },
      { name: "Burien Driving", url: "https://buriendrivingacademy.partnerscdl.com/home-page-905782" },
      { name: "ProDriver CDL", url: "https://prodrivercdlschool.stridesol.com/home-page-999113" },
      { name: "Antelope Truck", url: "https://antelopetruckdrivingschool.stridesol.com/" },
      { name: "CDL Pro Driver", url: "https://cdlprodriver.com/home" },
    ],
  },
  {
    id: "thomas-pools",
    title: "Thomas Pools & Hardscape",
    filterGroup: "funnels",
    platform: "hugo",
    logoUrl: PLATFORM_LOGOS.jamstack,
    logoAlt: "Hugo Jamstack Logo",
    categoryLabel: "Hugo Jamstack SSG",
    clientLabel: "Client Project",
    description:
      "High-speed static web architecture engineered with Hugo SSG, Go templates, and Tailwind CSS from Figma designs for sub-second load times.",
    scopeSummary: "Figma to Hugo SSG + Tailwind CSS static production build",
    tags: ["Hugo", "Jamstack", "Tailwind CSS", "Figma", "SSG"],
    liveUrl: "https://thomaspools.us/",
    metrics: "Sub-1s Load",
  },
]

const filterTabs: {
  key: FilterGroup
  label: string
  shortLabel: string
  icon: React.ElementType
  logoUrl?: string
}[] = [
  { key: "all", label: "All Projects", shortLabel: "All", icon: LayoutGrid },
  {
    key: "saas",
    label: "SaaS & Web Apps",
    shortLabel: "SaaS & Apps",
    icon: Code2,
    logoUrl: PLATFORM_LOGOS.react,
  },
  {
    key: "cms",
    label: "CMS & Client Sites",
    shortLabel: "CMS Sites",
    icon: Globe,
    logoUrl: PLATFORM_LOGOS.wordpress,
  },
  {
    key: "funnels",
    label: "Funnels & Jamstack",
    shortLabel: "Funnels & SSG",
    icon: Zap,
    logoUrl: PLATFORM_LOGOS.ghl,
  },
]

export function Projects() {
  const prefersReducedMotion = useReducedMotion()
  const [activeFilter, setActiveFilter] = React.useState<FilterGroup>("all")
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null)

  const filteredProjects = React.useMemo(
    () =>
      projectsData.filter((project) =>
        activeFilter === "all" ? true : project.filterGroup === activeFilter
      ),
    [activeFilter]
  )

  React.useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [selectedProject])

  const useTwoColGrid = filteredProjects.length === 2

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-14 sm:py-16 bg-background overflow-x-clip border-t border-border/35"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[480px] h-[340px] bg-navy-radial pointer-events-none"
      />

      <div className="container max-w-6xl mx-auto px-4 z-10 relative">
        <SectionHeader
          index="04 //"
          headingId="projects-heading"
          badge="Featured Portfolio"
          badgeIcon={<Sparkles className="h-3.5 w-3.5" />}
          title={
            <>
              Selected Production{" "}
              <span className="text-navy-gradient">Projects &amp; Work</span>
            </>
          }
          description="Client websites, CMS builds and maintenance, CRM-linked funnel landing pages, Jamstack sites, and full-stack web apps."
        />

        {/* Clean Segmented Filter Bar (2x2 on mobile, single row on sm+) */}
        <div className="flex justify-center mb-8">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="grid grid-cols-2 sm:inline-flex w-full sm:w-auto gap-1 rounded-2xl border border-border/70 bg-card/95 p-1 shadow-xs"
          >
            {filterTabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeFilter === tab.key
              const count =
                tab.key === "all"
                  ? projectsData.length
                  : projectsData.filter((p) => p.filterGroup === tab.key).length

              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`relative inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 rounded-xl bg-primary shadow-xs"
                    />
                  )}
                  <TabLogo
                    src={tab.logoUrl}
                    alt={`${tab.label} icon`}
                    fallback={Icon}
                    isActive={isActive}
                  />
                  <span className="relative z-10 sm:hidden truncate">{tab.shortLabel}</span>
                  <span className="relative z-10 hidden sm:inline whitespace-nowrap">
                    {tab.label}
                  </span>
                  <span
                    className={`relative z-10 rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                      isActive
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Balanced Bento Grid (Zero Empty Voids & Zero Orphans) */}
        <div
          className={`grid grid-cols-1 gap-4 sm:gap-5 ${
            useTwoColGrid ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const spanWide = activeFilter === "all" && project.wideInAll
              const visibleTags = project.tags.slice(0, spanWide ? 6 : 4)
              const extraTagsCount = project.tags.length - visibleTags.length

              return (
                <motion.div
                  key={project.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.25,
                    delay: prefersReducedMotion ? 0 : Math.min(idx * 0.03, 0.22),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`h-full ${spanWide ? "lg:col-span-2" : ""}`}
                >
                  <SpotlightCard
                    featured={project.isFeatured}
                    className="h-full p-5 flex flex-col justify-between hover:-translate-y-0.5"
                  >
                    <div className="space-y-3.5">
                      {/* Card Top Meta Row */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2 min-w-0">
                          <PlatformIconBadge
                            platform={project.platform}
                            logoUrl={project.logoUrl}
                            logoAlt={project.logoAlt}
                          />
                          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                            <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-navy-accent border border-[#264882]/20 dark:border-[#6f90c2]/20 truncate">
                              {project.categoryLabel}
                            </span>
                            <span className="text-[11px] font-mono text-muted-foreground truncate hidden sm:inline">
                              • {project.clientLabel}
                            </span>
                          </div>
                        </div>

                        {project.isFeatured && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 shrink-0">
                            <Flame className="h-3 w-3 fill-amber-500" /> FEATURED
                          </span>
                        )}
                      </div>

                      {/* Title & Description */}
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold tracking-tight group-hover:text-navy-accent transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm text-muted-foreground/95 mt-1.5 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      {/* Wide Card Highlights OR Structured Scope Strip */}
                      {spanWide && project.highlights ? (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                          {project.highlights.map((hl) => (
                            <div
                              key={hl.label}
                              className="rounded-xl border border-border/60 bg-muted/40 px-3 py-2"
                            >
                              <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                                {hl.label}
                              </p>
                              <p className="text-xs font-semibold text-foreground mt-0.5 truncate">
                                {hl.value}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : project.subLinks && project.subLinks.length > 0 ? (
                        <div className="rounded-xl border border-border/55 bg-muted/30 p-3 space-y-2">
                          <p className="text-[11px] font-mono font-semibold text-foreground/85 flex items-center gap-1.5">
                            <LayoutGrid className="h-3 w-3 text-navy-accent shrink-0" />
                            <span>Live Academy Pages ({project.subLinks.length}):</span>
                          </p>
                          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1.5">
                            {project.subLinks.map((sub, i) => (
                              <a
                                key={i}
                                href={sub.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[10px] font-mono px-2 py-1.5 rounded-lg bg-background/80 hover:bg-primary hover:text-white border border-border/55 transition-colors inline-flex items-center justify-between gap-1 min-w-0"
                              >
                                <span className="truncate">{sub.name}</span>
                                <ExternalLink className="h-2.5 w-2.5 shrink-0" />
                              </a>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <div className="rounded-xl border border-border/55 bg-muted/35 px-3 py-2">
                          <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                            Delivery Scope
                          </p>
                          <p className="text-xs font-medium text-foreground/90 mt-0.5 leading-snug">
                            {project.scopeSummary}
                          </p>
                        </div>
                      )}

                      {/* Concise Tag Row */}
                      <div className="flex flex-wrap gap-1.5">
                        {visibleTags.map((tag, i) => (
                          <span
                            key={i}
                            className="text-[11px] font-mono bg-accent/55 text-muted-foreground px-2 py-0.5 rounded-md border border-border/45"
                          >
                            #{tag}
                          </span>
                        ))}
                        {extraTagsCount > 0 && (
                          <span className="text-[11px] font-mono text-navy-accent px-2 py-0.5 rounded-md bg-primary/8 border border-[#264882]/20">
                            +{extraTagsCount}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Uniform Footer Bar */}
                    <div className="pt-3.5 mt-4 border-t border-border/50 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold inline-flex items-center gap-1.5 whitespace-nowrap">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        <span>{project.metrics}</span>
                      </span>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          aria-label={`Inspect ${project.title} details`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border/70 bg-background text-muted-foreground hover:border-[#264882]/50 hover:text-navy-accent transition-colors cursor-pointer"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                        </button>

                        {project.linkComingSoon ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground bg-muted/70 px-3 py-1 rounded-full border border-border whitespace-nowrap">
                            <Lock className="h-3 w-3" /> Coming Soon
                          </span>
                        ) : project.liveUrl ? (
                          <Button
                            asChild
                            size="sm"
                            variant="outline"
                            className="rounded-full text-xs font-mono gap-1.5 h-8 px-3 border-border/70 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all whitespace-nowrap"
                          >
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                              <span>Visit Live</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </Button>
                        ) : null}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Interactive Project Inspection Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-background/75 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl border border-border/75 bg-card/95 backdrop-blur-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border/60 px-5 py-3.5 bg-muted/35">
                <div className="flex items-center gap-2.5 min-w-0">
                  <PlatformIconBadge
                    platform={selectedProject.platform}
                    logoUrl={selectedProject.logoUrl}
                    logoAlt={selectedProject.logoAlt}
                  />
                  <span className="text-xs font-mono font-semibold text-navy-accent truncate">
                    {selectedProject.categoryLabel} • {selectedProject.clientLabel}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="rounded-lg p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 id="project-modal-title" className="text-xl sm:text-2xl font-bold tracking-tight">
                      {selectedProject.title}
                    </h3>
                    {selectedProject.isFeatured && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                        <Flame className="h-3 w-3 fill-amber-500" /> FEATURED
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="rounded-xl border border-border/60 bg-muted/35 p-3.5 space-y-1">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                    Delivery Scope
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-foreground">
                    {selectedProject.scopeSummary}
                  </p>
                </div>

                <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Outcome: {selectedProject.metrics}</span>
                </div>

                {selectedProject.subLinks && selectedProject.subLinks.length > 0 && (
                  <div className="space-y-2 rounded-xl border border-border/55 bg-muted/25 p-3.5">
                    <p className="text-xs font-mono font-semibold text-foreground flex items-center gap-1.5">
                      <LayoutGrid className="h-3.5 w-3.5 text-navy-accent" /> Live Academy Pages (
                      {selectedProject.subLinks.length})
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedProject.subLinks.map((sub, i) => (
                        <a
                          key={i}
                          href={sub.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-2 rounded-lg border border-border/55 bg-background/75 px-3 py-2 text-xs font-mono hover:border-[#264882]/50 hover:text-navy-accent transition-colors"
                        >
                          <span className="truncate">{sub.name}</span>
                          <ExternalLink className="h-3 w-3 shrink-0" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <p className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                    Stack &amp; Scope
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-xs font-mono bg-accent/60 text-foreground/85 px-2.5 py-1 rounded-md border border-border/45"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-border/60 px-5 py-3.5 bg-muted/25">
                <span className="text-[11px] font-mono text-muted-foreground">ESC to close</span>
                {selectedProject.linkComingSoon ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground bg-muted/60 px-3.5 py-1.5 rounded-full border border-border">
                    <Lock className="h-3.5 w-3.5" /> Coming Soon
                  </span>
                ) : selectedProject.liveUrl ? (
                  <Button asChild size="sm" variant="glow" className="rounded-full gap-1.5 px-5">
                    <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer">
                      <span>Launch Live Site</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </Button>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
