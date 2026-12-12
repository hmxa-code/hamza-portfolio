"use client"

import * as React from "react"
import { motion, useReducedMotion } from "framer-motion"
import {
  Code2,
  Sparkles,
  BarChart3,
  Layers,
  Cpu,
  Globe,
  CheckCircle2,
  GraduationCap,
  ArrowRight,
} from "lucide-react"

import {
  SpotlightCard,
  SectionHeader,
  AnimatedCounter,
} from "@/components/ui/motion-primitives"

const stats = [
  { label: "Live Sites & Funnels", value: "10+", note: "Web & Client Work", fill: "w-[88%]" },
  { label: "CMS & Funnel Stacks", value: "4+", note: "WP • SQSP • Wix • GHL", fill: "w-[80%]" },
  { label: "SaaS & CRM Systems", value: "2", note: "Full-Stack Builds", fill: "w-[72%]" },
  { label: "Availability", value: "Flexible", note: "Remote & Karachi", fill: "w-full" },
]

const highlights = [
  "Full-stack web development with React, Next.js, Node.js & NestJS",
  "CMS builds, rebuilds & maintenance across WordPress, Squarespace & Wix",
  "Landing pages & CRM-connected funnels via GoHighLevel & Hugo",
  "REST APIs, role-based access (RBAC) & practical UI/UX execution",
]

const pipelineSteps = [
  { label: "Figma UI", sub: "Wireframe" },
  { label: "Next.js", sub: "Frontend" },
  { label: "NestJS", sub: "APIs & Auth" },
  { label: "Postgres", sub: "Data Layer" },
  { label: "Cloud", sub: "Ship & CI" },
]

export function About() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-14 sm:py-16 overflow-x-clip bg-background border-t border-border/35"
    >
      {/* Subtle Background Grid & Calm Navy Accent */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-architectural-grid opacity-35 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_55%,transparent_100%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-0 w-96 h-96 bg-navy-radial pointer-events-none"
      />

      <div className="container max-w-6xl mx-auto px-4 z-10 relative">
        <SectionHeader
          index="01 //"
          headingId="about-heading"
          badge="Architecture & Identity"
          badgeIcon={<Sparkles className="h-3.5 w-3.5" />}
          title={
            <>
              Engineering High-Impact{" "}
              <span className="text-navy-gradient">Digital Solutions</span>
            </>
          }
          description="Building full-stack web apps, CRM-backed workflows, conversion-focused landing pages, and maintainable CMS websites."
        />

        {/* BENTO GRID LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* Bento Card 1: Main Bio + Delivery Pipeline */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-2 lg:col-span-2"
          >
            <SpotlightCard className="h-full p-5 sm:p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="p-2 w-fit rounded-xl bg-primary/10 text-navy-accent border border-[#264882]/25 dark:border-[#6f90c2]/25">
                    <Code2 className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-muted/80 text-muted-foreground border border-border/60">
                    Full Stack &amp; Web Builder
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                  Full Stack Developer &amp; Practical Web Builder
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed">
                  I build web applications, CRM-backed workflows, and client websites from initial layout through production deployment. My stack spans React, Next.js, Node.js, and NestJS alongside WordPress, Squarespace, Wix, GoHighLevel, and Hugo.
                </p>

                {/* End-to-End Delivery Pipeline */}
                <div className="pt-1">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-2">
                    End-to-End Delivery Flow
                  </p>
                  <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-1.5">
                    {pipelineSteps.map((step, idx) => (
                      <React.Fragment key={step.label}>
                        <div className="rounded-lg border border-border/65 bg-muted/45 px-2.5 py-1.5 transition-colors group-hover:border-[#264882]/35 dark:group-hover:border-[#6f90c2]/35 min-w-0">
                          <p className="text-[11px] font-semibold text-foreground leading-none truncate">
                            {step.label}
                          </p>
                          <p className="text-[9px] font-mono text-muted-foreground mt-1 leading-none truncate">
                            {step.sub}
                          </p>
                        </div>
                        {idx < pipelineSteps.length - 1 && (
                          <ArrowRight className="h-3 w-3 text-navy-accent/70 shrink-0 hidden sm:block" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between text-xs font-mono text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 text-navy-accent" /> Remote &amp; Onsite Ready
                </span>
                <span>Karachi, Pakistan</span>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Bento Card 2: Track Record */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-1 lg:col-span-2"
          >
            <SpotlightCard className="h-full p-5 sm:p-6 flex flex-col justify-between">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 w-fit rounded-xl bg-primary/10 text-navy-accent border border-[#264882]/25 dark:border-[#6f90c2]/25">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                    Track Record
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Practical delivery across web products, funnels &amp; client sites
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="p-3.5 rounded-xl border border-border/60 bg-muted/40 hover:border-[#264882]/40 dark:hover:border-[#6f90c2]/40 transition-colors flex flex-col justify-between space-y-2"
                  >
                    <AnimatedCounter
                      value={stat.value}
                      className="text-xl sm:text-2xl font-black text-navy-accent font-mono leading-tight"
                    />
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-foreground">{stat.label}</p>
                      <p className="text-[11px] font-mono text-muted-foreground">{stat.note}</p>
                      <div className="h-1 w-full rounded-full bg-border/60 overflow-hidden">
                        <motion.div
                          initial={prefersReducedMotion ? false : { scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, amount: "some" }}
                          transition={{ duration: 0.75, delay: 0.12 + index * 0.06 }}
                          style={{ transformOrigin: "0% 50%" }}
                          className={`h-full rounded-full bg-gradient-to-r from-[#162d59] to-[#4a74b0] dark:from-[#4e74ab] dark:to-[#8aaad6] ${stat.fill}`}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Bento Card 3: Core Competencies */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-2 lg:col-span-2"
          >
            <SpotlightCard className="h-full p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 w-fit rounded-xl bg-primary/10 text-navy-accent border border-[#264882]/25 dark:border-[#6f90c2]/25">
                    <Layers className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                      Core Competencies
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Engineering, CMS execution &amp; workflow delivery
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {highlights.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: -6 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.28, delay: 0.08 + index * 0.05 }}
                      className="flex items-start gap-2.5 rounded-xl border border-border/50 bg-muted/30 p-3 text-xs sm:text-[13px] text-muted-foreground hover:border-[#264882]/35 dark:hover:border-[#6f90c2]/35 hover:text-foreground transition-colors"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-border/60 text-xs font-mono text-muted-foreground flex items-center justify-between">
                <span>Clean &amp; Maintainable Code</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                  Ship-Focused
                </span>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Bento Card 4: Academic Foundation */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-1 lg:col-span-2"
          >
            <SpotlightCard className="h-full p-5 sm:p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 w-fit rounded-xl bg-primary/10 text-navy-accent border border-[#264882]/25 dark:border-[#6f90c2]/25">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                      Academic Foundation
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Formal software &amp; business IT track
                    </p>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="relative rounded-xl border border-[#264882]/25 dark:border-[#6f90c2]/25 bg-primary/6 p-3.5 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold text-foreground text-sm">
                        Higher Diploma in Software Engineering (HDSE)
                      </p>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-background/80 border border-border/60 text-muted-foreground shrink-0">
                        2025
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">Aptech Computer Education</p>
                  </div>

                  <div className="relative rounded-xl border border-border/60 bg-muted/35 p-3.5 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold text-foreground text-sm">
                        Bachelor of Business &amp; IT (BBIT)
                      </p>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-primary/10 border border-[#264882]/25 dark:border-[#6f90c2]/25 text-navy-accent shrink-0">
                        2026 – Ongoing
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">Virtual University of Pakistan</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-border/60 flex items-center gap-2 text-xs text-muted-foreground">
                <Cpu className="h-4 w-4 text-navy-accent shrink-0" />
                <span>Continuous Learning &amp; Practical Problem Solving</span>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
