"use client"

import * as React from "react"
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion"
import {
  Briefcase,
  Calendar,
  MapPin,
  Sparkles,
  Building2,
  CheckCircle2,
  FolderGit2,
  Layers,
} from "lucide-react"

import { SpotlightCard, SectionHeader } from "@/components/ui/motion-primitives"

type ExperienceCategory = "project" | "job"
type FilterTab = "all" | "project" | "job"

interface ExperienceItem {
  id: string
  category: ExperienceCategory
  role: string
  company: string
  location: string
  period: string
  type: string
  description: string
  highlights: string[]
  techStack: string[]
  isFeatured?: boolean
}

const projectExperiences: ExperienceItem[] = [
  {
    id: "cms-web-builds",
    category: "project",
    role: "CMS, Funnel & Website Builder",
    company: "ProxDigi • Nash IT Solutions • Nozentra",
    location: "Remote / Client Projects",
    period: "Project-Based",
    type: "CMS & Landing Pages",
    description:
      "Built, rebuilt, and maintained client websites, landing pages, and CRM-linked funnel pages across WordPress, Squarespace, Wix, and GoHighLevel.",
    highlights: [
      "Delivered WordPress websites including Umairix (under ProxDigi), SunPower / Profaction PK and Champions Karachi (under Nash IT Solutions), and a 2-phase rebuild for CoreMedix Health.",
      "Built and rebuilt pages and site content on Squarespace for Raw Building Group and handled Wix website maintenance and small task updates for MySolectric under Nozentra.",
      "Created GoHighLevel landing pages and funnel layouts linked with CRM workflows for campaign and lead-generation pages.",
    ],
    techStack: [
      "WordPress",
      "Squarespace",
      "Wix",
      "GoHighLevel (GHL)",
      "Landing Pages",
      "CMS & Maintenance",
    ],
    isFeatured: true,
  },
  {
    id: "hugo-jamstack",
    category: "project",
    role: "Frontend & Jamstack Developer",
    company: "Client Projects (Hugo SSG)",
    location: "Remote",
    period: "Feb 2026 – Mar 2026",
    type: "Project-Based",
    description:
      "Delivered fast static websites and landing pages using Hugo and Tailwind CSS, translating Figma UI/UX layouts into responsive production pages.",
    highlights: [
      "Built static sites with Hugo SSG and Go templates focused on clean markup, SEO readiness, and fast load performance.",
      "Converted Figma UI/UX designs into responsive components using Tailwind CSS.",
      "Streamlined asset optimization and layout structure for strong Lighthouse performance scores.",
    ],
    techStack: ["Hugo", "Jamstack", "Go Templates", "Tailwind CSS", "Figma", "HTML5/CSS3"],
  },
  {
    id: "stridesol",
    category: "project",
    role: "Web Development & Funnel Specialist",
    company: "StrideSol",
    location: "Karachi, Pakistan",
    period: "2 Months (Night Shift)",
    type: "Project-Based",
    description:
      "Completed a 2-month night-shift project-based engagement building GoHighLevel landing pages and sales funnels linked to CRM workflows alongside web development project tasks.",
    highlights: [
      "Built GoHighLevel (GHL) landing pages, sales funnels, and scheduling flows connected with CRM lead workflows.",
      "Configured funnel steps and lead-capture flows to support client campaign conversion goals.",
      "Completed assigned web development project tasks and page updates within the 2-month night-shift engagement.",
    ],
    techStack: ["GoHighLevel (GHL)", "CRM Funnels", "Landing Pages", "Automation", "Web Tasks"],
  },
  {
    id: "coding-agency",
    category: "project",
    role: "UI/UX & Web Design Trainee",
    company: "Coding Agency",
    location: "Remote",
    period: "Aug 2024 – Sep 2024 (On-Off Learning Phase)",
    type: "Project-Based",
    description:
      "Early entry into the IT field during on-off working periods alongside Aptech studies, building foundational design discipline from scratch.",
    highlights: [
      "Learned the basic UI/UX design workflow as an early step into IT while studying at Aptech.",
      "Understood color schemes and practiced design fundamentals in Figma and Adobe XD.",
      "Built foundational design structures manually without relying on AI tools.",
    ],
    techStack: ["UI/UX Workflow", "Figma", "Adobe XD", "Color Schemes", "Manual Layout Structure"],
  },
]

const jobExperiences: ExperienceItem[] = [
  {
    id: "wholcure",
    category: "job",
    role: "Full Stack Developer & Team Coordinator",
    company: "Wholcure",
    location: "Remote / Onsite",
    period: "Apr 2026 – Mid Nov 2026",
    type: "Internship to Role",
    description:
      "Began with an unpaid learning/internship phase before transitioning into an active role focused on CRM workflows, full-stack feature delivery, and team coordination until operations concluded in mid-November due to company-wide financial constraints.",
    highlights: [
      "Built core CRM understanding and contributed across modules including leads, sales pipelines, companies, real estate, medical, finance, and role-based access control (RBAC).",
      "Developed frontend interfaces in Next.js and backend services in Node.js with dark/light UI support and AI-assisted development workflows.",
      "Assisted with task coordination and team alignment through project phases until operations ended in mid-November amid company financial restructuring.",
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "RBAC", "Tailwind CSS", "CRM Workflows"],
    isFeatured: true,
  },
  {
    id: "thinkasa",
    category: "job",
    role: "Full Stack Developer",
    company: "ASA Global Digital (ThinkASA)",
    location: "Remote",
    period: "Jul 2025 – Dec 2025",
    type: "Full-Time Remote",
    description:
      "Built and maintained Recommendas, a long-term SaaS product — a professional recommendation platform for requesting, verifying, and sharing recommendation letters.",
    highlights: [
      "Led full architectural migration from initial React.js & Bootstrap setup to Next.js with NestJS and shadcn UI for improved scalability and SEO.",
      "Configured database layer with serverless hybrid PostgreSQL setups using NeonDB and Supabase for efficient schema management and branching.",
      "Built user dashboard with live status widgets, recommendation request lifecycle, and Redis caching for session management under load.",
      "Set up Docker, AWS S3 private buckets, AWS Fargate microservices, and CI/CD pipelines for build and deployment automation.",
    ],
    techStack: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "NeonDB",
      "Supabase",
      "Redis",
      "AWS S3",
      "AWS Fargate",
      "Docker",
    ],
    isFeatured: true,
  },
  {
    id: "devmate",
    category: "job",
    role: "Backend Engineer Intern",
    company: "Devmate Solutions",
    location: "Remote",
    period: "Dec 2024 – Feb 2025",
    type: "Internship",
    description:
      "Architected and implemented enterprise backend RESTful microservices using Node.js, NestJS, and TypeScript for cross-platform Flutter mobile applications.",
    highlights: [
      "Engineered high-performance backend REST APIs tailored to consume data smoothly within Flutter mobile client interfaces.",
      "Designed, optimized, and maintained relational (MySQL) and non-relational (MongoDB) database schemas.",
      "Integrated secure JWT authentication middleware, error-handling filters, and automated request validations.",
    ],
    techStack: ["Node.js", "NestJS", "TypeScript", "Flutter Backend", "MySQL", "MongoDB", "JWT Auth"],
  },
  {
    id: "virtuasoftech",
    category: "job",
    role: "UI/UX Designer",
    company: "VirtuaSoftech",
    location: "Remote",
    period: "Nov 2024 – Feb 2025",
    type: "Unpaid Role",
    description:
      "Worked in an unpaid UI/UX role starting with foundational tasks and deepening practical UI/UX skills across project assignments and interactive prototyping.",
    highlights: [
      "Completed initial foundational tasks assigned by the team while strengthening core UI/UX design principles.",
      "Worked on project-based design tasks and learned prototyping fundamentals to demonstrate interactive flows.",
      "Created wireframes, usability-focused user journeys, and reusable Figma components for consistent screen layouts.",
    ],
    techStack: ["Figma", "UI/UX Design", "Wireframing", "Prototyping", "Design Systems"],
  },
]

function ExperienceGroup({
  title,
  subtitle,
  icon,
  items,
}: {
  title: string
  subtitle: string
  icon: React.ReactNode
  items: ExperienceItem[]
}) {
  const prefersReducedMotion = useReducedMotion()
  const timelineRef = React.useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 55%"],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border/60">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary">
            {icon}
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">{title}</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">{subtitle}</p>
          </div>
        </div>
        <span className="text-xs font-mono text-muted-foreground">
          {items.length} {items.length === 1 ? "Entry" : "Entries"}
        </span>
      </div>

      <div ref={timelineRef} className="relative ml-3 sm:ml-6 space-y-8 pl-6 sm:pl-9">
        {/* Background static spine */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-2 bottom-2 w-[2px] bg-border/50 rounded-full"
        />

        {/* Scroll-linked glowing progress spine */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale, transformOrigin: "top" }}
            className="absolute left-0 top-2 bottom-2 w-[2px] bg-gradient-to-b from-primary via-indigo-400 to-cyan-400 rounded-full shadow-[0_0_12px_rgba(var(--primary-rgb),0.55)]"
          />
        )}

        {items.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="relative group"
          >
            {/* Timeline Node Marker */}
            <div className="absolute -left-[39px] sm:-left-[51px] top-3 h-8 w-8 rounded-full border border-primary/45 bg-background flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200 shadow-sm z-10">
              {exp.isFeatured && !prefersReducedMotion && (
                <span className="absolute inset-0 rounded-full bg-primary/25 animate-ping opacity-40" />
              )}
              {exp.category === "project" ? (
                <FolderGit2 className="relative z-10 h-3.5 w-3.5" />
              ) : (
                <Briefcase className="relative z-10 h-3.5 w-3.5" />
              )}
            </div>

            <SpotlightCard featured={exp.isFeatured} className="p-6 sm:p-7 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-border/40 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-lg sm:text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                      {exp.role}
                    </h4>
                    {exp.isFeatured && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/25 font-semibold">
                        FEATURED
                      </span>
                    )}
                  </div>

                  <p className="text-sm font-semibold text-muted-foreground flex flex-wrap items-center gap-2 mt-1">
                    <Building2 className="h-4 w-4 text-primary shrink-0" />
                    <span>{exp.company}</span>
                    <span>•</span>
                    <span className="text-xs font-mono font-normal text-primary/90">{exp.type}</span>
                  </p>
                </div>

                <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-muted-foreground shrink-0">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/50 border border-border/40">
                    <Calendar className="h-3.5 w-3.5 text-primary" />
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] pt-0.5">
                    <MapPin className="h-3 w-3" /> {exp.location}
                  </span>
                </div>
              </div>

              <p className="text-sm text-muted-foreground/95 leading-relaxed">{exp.description}</p>

              <div className="space-y-2">
                {exp.highlights.map((item, hIndex) => (
                  <div
                    key={hIndex}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-border/35 flex flex-wrap gap-1.5">
                {exp.techStack.map((tech, tIndex) => (
                  <span
                    key={tIndex}
                    className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-accent/55 text-foreground/85 border border-border/40"
                  >
                    #{tech}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export function Experience() {
  const prefersReducedMotion = useReducedMotion()
  const [activeTab, setActiveTab] = React.useState<FilterTab>("all")

  const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: "all", label: "All Experience", count: projectExperiences.length + jobExperiences.length },
    { id: "project", label: "Project-Based", count: projectExperiences.length },
    { id: "job", label: "Job-Wise", count: jobExperiences.length },
  ]

  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative py-24 bg-background overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 left-10 w-80 h-80 bg-indigo-500/10 rounded-full blur-[130px] pointer-events-none"
      />

      <div className="container max-w-5xl mx-auto px-4 z-10 relative">
        <SectionHeader
          headingId="experience-heading"
          badge="Experience & Execution"
          badgeIcon={<Sparkles className="h-3.5 w-3.5" />}
          title={
            <>
              Project-Based &amp;{" "}
              <span className="bg-gradient-to-r from-primary via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                Job Experience
              </span>
            </>
          }
          description="Organized across project-based deliveries and role-based engineering experience across web, CMS, full-stack, and UI/UX workflows."
        />

        <div className="flex justify-center mb-12">
          <div
            role="tablist"
            aria-label="Experience filter"
            className="inline-flex items-center p-1 rounded-xl bg-card/75 backdrop-blur-md border border-border/60 shadow-xs"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="experience-filter-tab"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 30 }
                      }
                      className="absolute inset-0 rounded-lg bg-primary shadow-sm shadow-primary/25"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                  <span
                    className={`relative z-10 rounded px-1.5 py-0.5 font-mono text-[10px] ${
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
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="space-y-16"
          >
            {(activeTab === "all" || activeTab === "project") && (
              <ExperienceGroup
                title="Project-Based Experience"
                subtitle="CMS builds, landing pages, funnels, static sites, and early learning-stage design work"
                icon={<Layers className="h-5 w-5" />}
                items={projectExperiences}
              />
            )}

            {(activeTab === "all" || activeTab === "job") && (
              <ExperienceGroup
                title="Job-Wise Experience"
                subtitle="Full-stack, backend, CRM, and UI/UX roles across team and product environments"
                icon={<Briefcase className="h-5 w-5" />}
                items={jobExperiences}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
