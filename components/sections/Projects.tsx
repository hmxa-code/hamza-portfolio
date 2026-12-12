"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Lock,
  Flame,
  LayoutGrid,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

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

  if (!src || failed) return null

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
  const [activeFilter, setActiveFilter] = React.useState<ProjectCategory>("all")

  const filteredProjects = projectsData.filter((project) =>
    activeFilter === "all" ? true : project.category === activeFilter
  )

  return (
    <section id="projects" className="relative py-24 bg-background overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-4 z-10 relative">
        <div className="flex flex-col items-center text-center space-y-4 mb-14">
          <Badge
            variant="outline"
            className="px-4 py-1.5 rounded-full border-primary/30 bg-primary/5 text-primary gap-2"
          >
            <span>Featured Portfolio</span>
          </Badge>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            Selected Production{" "}
            <span className="bg-gradient-to-r from-primary via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Projects & Work
            </span>
          </h2>

          <p className="text-muted-foreground max-w-2xl text-base sm:text-lg">
            Client websites, CMS builds and maintenance, CRM-linked funnel landing pages, Jamstack sites, and full-stack web apps.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setActiveFilter(cat.key)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                activeFilter === cat.key
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-105"
                  : "bg-accent/40 text-muted-foreground hover:bg-accent hover:text-foreground border border-border/40"
              }`}
            >
              {cat.logoUrl && (
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white p-0.5 overflow-hidden shrink-0">
                  <img
                    src={cat.logoUrl}
                    alt={`${cat.label} icon`}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </span>
              )}
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                key={project.id}
                className={`group relative p-6 sm:p-7 rounded-2xl border bg-background/60 backdrop-blur-xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${
                  project.isFeatured
                    ? "border-primary/50 ring-1 ring-primary/20"
                    : "border-border/50 hover:border-primary/40"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2">
                      <PlatformLogo src={project.logoUrl} alt={project.logoAlt} />
                      <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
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
                        className="text-[11px] font-mono bg-accent/50 text-muted-foreground px-2 py-0.5 rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-border/40 flex items-center justify-between gap-2">
                  {project.metrics && (
                    <span className="text-[11px] font-mono text-emerald-500 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" /> {project.metrics}
                    </span>
                  )}

                  {project.linkComingSoon ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground bg-muted/60 px-3 py-1.5 rounded-full border border-border">
                      <Lock className="h-3 w-3" /> Link Coming Soon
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
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}