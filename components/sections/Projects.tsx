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
  Layers,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { SpotlightCard, SectionHeader } from "@/components/ui/motion-primitives"

type ProjectCategory =
  | "all"
  | "saas"
  | "wordpress"
  | "squarespace"
  | "wix"
  | "ghl"
  | "jamstack"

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
  jamstack:
    "https://static.wixstatic.com/media/1fe0aa_6a82e3074ef24a77a133210d7fd5814a~mv2.png/v1/fit/w_2500,h_1330,al_c/1fe0aa_6a82e3074ef24a77a133210d7fd5814a~mv2.png",
} as const

interface Project {
  id: string
  title: string
  category: ProjectCategory
  categoryLabel: string
  logoUrl?: string
  logoAlt?: string
  description: string
  tags: string[]
  liveUrl?: string
  isFeatured?: boolean
  linkComingSoon?: boolean
  metrics?: string
  subLinks?: { name: string; url: string }[]
}

function PlatformLogo({ src, alt }: { src?: string; alt?: string }) {
  const [failed, setFailed] = React.useState(false)

  if (!src || failed) {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0">
        <Layers className="h-3.5 w-3.5" />
      </span>
    )
  }

  return (
    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white p-1 border border-border/50 shadow-xs shrink-0 overflow-hidden">
      <img
        src={src}
        alt={alt ?? "Platform logo"}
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
    category: "saas",
    categoryLabel: "React / Next.js SaaS",
    logoUrl: PLATFORM_LOGOS.react,
    logoAlt: "React & Next.js Logo",
    description:
      "Professional recommendation platform where users request, track, verify, and share verified recommendation letters with tamper-resistant records and analytics.",
    tags: ["Next.js", "NestJS", "TypeScript", "Redis", "shadcn/ui", "AWS S3", "Docker"],
    liveUrl: "https://www.recommendas.com/",
    isFeatured: true,
    metrics: "Production SaaS App",
  },
  {
    id: "wholcure-crm",
    title: "Wholcure CRM Platform",
    category: "saas",
    categoryLabel: "React / Next.js CRM",
    logoUrl: PLATFORM_LOGOS.react,
    logoAlt: "React & Next.js Logo",
    description:
      "Multi-module business CRM system built for lead tracking, sales pipelines, RBAC permissions, and operational workflows.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "RBAC"],
    isFeatured: true,
    linkComingSoon: true,
    metrics: "CRM Platform",
  },
  {
    id: "coremedix-health",
    title: "CoreMedix Health",
    category: "wordpress",
    categoryLabel: "WordPress • Nash IT Solutions",
    logoUrl: PLATFORM_LOGOS.wordpress,
    logoAlt: "WordPress Logo",
    description:
      "WordPress health & wellness website rebuilt twice under Nash IT Solutions with refined storefront layouts, product sections, and responsive page structure.",
    tags: ["WordPress", "Rebuilt 2x", "Nash IT Solutions", "Responsive UI"],
    liveUrl: "https://coremedixhealth.com/",
    metrics: "Rebuilt 2 Times",
  },
  {
    id: "umairix",
    title: "Umairix",
    category: "wordpress",
    categoryLabel: "WordPress • ProxDigi",
    logoUrl: PLATFORM_LOGOS.wordpress,
    logoAlt: "WordPress Logo",
    description:
      "Project-based WordPress website built under ProxDigi with clean page layouts, structured sections, and mobile-friendly responsiveness.",
    tags: ["WordPress", "ProxDigi", "Project-Based", "Web Layout"],
    liveUrl: "https://umairix.com/",
    metrics: "ProxDigi Build",
  },
  {
    id: "sun-profaction",
    title: "SunPower / Profaction PK",
    category: "wordpress",
    categoryLabel: "WordPress • Nash IT Solutions",
    logoUrl: PLATFORM_LOGOS.wordpress,
    logoAlt: "WordPress Logo",
    description:
      "WordPress website created under Nash IT Solutions for solar energy solutions, service presentation, and inquiry sections.",
    tags: ["WordPress", "Nash IT Solutions", "Solar Energy", "Landing Sections"],
    liveUrl: "https://sun.profactionpk.com/",
    metrics: "Nash IT Build",
  },
  {
    id: "champions-karachi",
    title: "Champions Karachi",
    category: "wordpress",
    categoryLabel: "WordPress • Nash IT Solutions",
    logoUrl: PLATFORM_LOGOS.wordpress,
    logoAlt: "WordPress Logo",
    description:
      "WordPress web presence developed under Nash IT Solutions featuring product/service showcases and clean responsive sections.",
    tags: ["WordPress", "Nash IT Solutions", "Showcase Site", "Responsive"],
    liveUrl: "https://championfanskarachi.com/",
    metrics: "Nash IT Build",
  },
  {
    id: "raw-building-group",
    title: "Raw Building Group",
    category: "squarespace",
    categoryLabel: "Squarespace • Nozentra",
    logoUrl: PLATFORM_LOGOS.squarespace,
    logoAlt: "Squarespace Logo",
    description:
      "Squarespace website build and page/content rebuild completed under Nozentra with clear service hierarchy and structured content blocks.",
    tags: ["Squarespace", "Nozentra", "Page Rebuild", "Content Structure"],
    liveUrl: "https://www.rawbuildinggroup.com.au/",
    metrics: "Site & Content Rebuild",
  },
  {
    id: "mysolectric",
    title: "MySolectric",
    category: "wix",
    categoryLabel: "Wix • Nozentra",
    logoUrl: PLATFORM_LOGOS.wix,
    logoAlt: "Wix Logo",
    description:
      "Wix website maintenance and targeted task updates handled under Nozentra to keep live pages accurate, clean, and up to date.",
    tags: ["Wix", "Nozentra", "Website Maintenance", "Task Updates"],
    liveUrl: "https://www.mysolectric.com/",
    metrics: "Maintenance & Updates",
  },
  {
    id: "ghl-cdl-ecosystem",
    title: "CDL & Driving Schools Funnel Pages",
    category: "ghl",
    categoryLabel: "GHL Landing Pages & Web",
    logoUrl: PLATFORM_LOGOS.ghl,
    logoAlt: "GoHighLevel Logo",
    description:
      "Landing pages, campaign funnels, and lead-intake flows linked with CRM workflows for commercial driving academies.",
    tags: ["GoHighLevel (GHL)", "Landing Pages", "CRM Funnels", "Lead Capture"],
    liveUrl: "https://cdlprodriver.com/home",
    isFeatured: true,
    metrics: "5 Live Academy Pages",
    subLinks: [
      { name: "Pegasus CDL", url: "https://www.pegasus.partnerscdl.com/home-page-638504" },
      { name: "Burien Driving Academy", url: "https://buriendrivingacademy.partnerscdl.com/home-page-905782" },
      { name: "ProDriver CDL", url: "https://prodrivercdlschool.stridesol.com/home-page-999113" },
      { name: "Antelope Truck Driving", url: "https://antelopetruckdrivingschool.stridesol.com/" },
      { name: "CDL Pro Driver", url: "https://cdlprodriver.com/home" },
    ],
  },
  {
    id: "thomas-pools",
    title: "Thomas Pools & Hardscape",
    category: "jamstack",
    categoryLabel: "Hugo Jamstack SSG",
    logoUrl: PLATFORM_LOGOS.jamstack,
    logoAlt: "Hugo Jamstack Logo",
    description:
      "Fast static web architecture built with Hugo SSG and Tailwind CSS for strong performance and clean responsive sections.",
    tags: ["Hugo", "Jamstack", "Tailwind CSS", "HTML5/JS", "SSG"],
    liveUrl: "https://thomaspools.us/",
    metrics: "Sub-Second Load Time",
  },
]

const categories: { key: ProjectCategory; label: string; logoUrl?: string }[] = [
  { key: "all", label: "All Works" },
  { key: "wordpress", label: "WordPress", logoUrl: PLATFORM_LOGOS.wordpress },
  { key: "squarespace", label: "Squarespace", logoUrl: PLATFORM_LOGOS.squarespace },
  { key: "wix", label: "Wix", logoUrl: PLATFORM_LOGOS.wix },
  { key: "ghl", label: "GoHighLevel", logoUrl: PLATFORM_LOGOS.ghl },
  { key: "saas", label: "React / SaaS", logoUrl: PLATFORM_LOGOS.react },
  { key: "jamstack", label: "Hugo Jamstack", logoUrl: PLATFORM_LOGOS.jamstack },
]

export function Projects() {
  const prefersReducedMotion = useReducedMotion()
  const [activeFilter, setActiveFilter] = React.useState<ProjectCategory>("all")
  const [selectedProject, setSelectedProject] = React.useState<Project | null>(null)

  const filteredProjects = React.useMemo(
    () =>
      projectsData.filter((project) =>
        activeFilter === "all" ? true : project.category === activeFilter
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

  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative py-24 bg-background overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/10 rounded-full blur-[150px] pointer-events-none"
      />

      <div className="container max-w-6xl mx-auto px-4 z-10 relative">
        <SectionHeader
          headingId="projects-heading"
          badge="Featured Portfolio"
          badgeIcon={<Sparkles className="h-3.5 w-3.5" />}
          title={
            <>
              Selected Production{" "}
              <span className="bg-gradient-to-r from-primary via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                Projects &amp; Work
              </span>
            </>
          }
          description="Client websites, CMS builds and maintenance, CRM-linked funnel landing pages, Jamstack sites, and full-stack web apps."
        />

        {/* Animated Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter projects by platform"
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          {categories.map((cat) => {
            const isActive = activeFilter === cat.key
            const count =
              cat.key === "all"
                ? projectsData.length
                : projectsData.filter((p) => p.category === cat.key).length

            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(cat.key)}
                className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer border ${
                  isActive
                    ? "text-primary-foreground border-transparent"
                    : "bg-card/65 text-muted-foreground hover:bg-accent/70 hover:text-foreground border-border/50"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 30 }
                    }
                    className="absolute inset-0 rounded-full bg-primary shadow-md shadow-primary/25"
                  />
                )}
                {cat.logoUrl && (
                  <span className="relative z-10 inline-flex h-4 w-4 items-center justify-center rounded-full bg-white p-0.5 overflow-hidden shrink-0">
                    <img
                      src={cat.logoUrl}
                      alt={`${cat.label} icon`}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </span>
                )}
                <span className="relative z-10">{cat.label}</span>
                <span
                  className={`relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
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

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.28,
                  delay: prefersReducedMotion ? 0 : Math.min(idx * 0.03, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full"
              >
                <SpotlightCard
                  featured={project.isFeatured}
                  className="h-full p-6 sm:p-7 flex flex-col justify-between hover:-translate-y-1"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 min-w-0">
                        <PlatformLogo src={project.logoUrl} alt={project.logoAlt} />
                        <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 truncate">
                          {project.categoryLabel}
                        </span>
                      </div>

                      {project.isFeatured && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/30 shrink-0">
                          <Flame className="h-3 w-3 fill-amber-500" /> FEATURED
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors flex items-center gap-2">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground/90 mt-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {project.subLinks && project.subLinks.length > 0 && (
                      <div className="pt-2 space-y-1.5 border-t border-border/30">
                        <p className="text-[11px] font-mono font-semibold text-foreground/80 flex items-center gap-1">
                          <LayoutGrid className="h-3 w-3 text-primary" /> Live Academy Pages:
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.subLinks.map((sub, i) => (
                            <a
                              key={i}
                              href={sub.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[10px] font-mono px-2 py-0.5 rounded bg-accent/60 hover:bg-primary/20 hover:text-primary border border-border/40 transition-colors inline-flex items-center gap-1"
                            >
                              <span>{sub.name}</span>
                              <ExternalLink className="h-2.5 w-2.5" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-mono bg-accent/55 text-muted-foreground px-2 py-0.5 rounded border border-border/35"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 mt-6 border-t border-border/40 flex items-center justify-between gap-2">
                    {project.metrics ? (
                      <span className="text-[11px] font-mono text-emerald-500 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" /> {project.metrics}
                      </span>
                    ) : (
                      <span />
                    )}

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Inspect ${project.title} details`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border/60 bg-background/70 text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>

                      {project.linkComingSoon ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground bg-muted/60 px-3 py-1.5 rounded-full border border-border">
                          <Lock className="h-3 w-3" /> Soon
                        </span>
                      ) : project.liveUrl ? (
                        <Button
                          asChild
                          size="sm"
                          variant="outline"
                          className="rounded-full text-xs font-mono gap-1.5 h-8 border-border/60 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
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
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Project Inspection Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-background/75 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl border border-border/70 bg-card/95 backdrop-blur-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border/60 px-6 py-4 bg-muted/30">
                <div className="flex items-center gap-2.5 min-w-0">
                  <PlatformLogo src={selectedProject.logoUrl} alt={selectedProject.logoAlt} />
                  <span className="text-xs font-mono font-semibold text-primary truncate">
                    {selectedProject.categoryLabel}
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

              <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 id="project-modal-title" className="text-2xl font-bold tracking-tight">
                      {selectedProject.title}
                    </h3>
                    {selectedProject.isFeatured && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/30">
                        <Flame className="h-3 w-3 fill-amber-500" /> FEATURED
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                {selectedProject.metrics && (
                  <div className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2 text-xs font-mono text-emerald-500 font-semibold">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Delivery Outcome: {selectedProject.metrics}</span>
                  </div>
                )}

                {selectedProject.subLinks && selectedProject.subLinks.length > 0 && (
                  <div className="space-y-2.5 rounded-xl border border-border/50 bg-muted/25 p-4">
                    <p className="text-xs font-mono font-semibold text-foreground flex items-center gap-1.5">
                      <LayoutGrid className="h-3.5 w-3.5 text-primary" /> Live Academy Pages (
                      {selectedProject.subLinks.length})
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedProject.subLinks.map((sub, i) => (
                        <a
                          key={i}
                          href={sub.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-2 rounded-lg border border-border/50 bg-background/70 px-3 py-2 text-xs font-mono hover:border-primary/50 hover:text-primary transition-colors"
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
                        className="text-xs font-mono bg-accent/60 text-foreground/85 px-2.5 py-1 rounded-md border border-border/40"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-border/60 px-6 py-4 bg-muted/20">
                <span className="text-[11px] font-mono text-muted-foreground">ESC to close</span>
                {selectedProject.linkComingSoon ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground bg-muted/60 px-3.5 py-2 rounded-full border border-border">
                    <Lock className="h-3.5 w-3.5" /> Link Coming Soon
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
