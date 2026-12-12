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
    <section id="about" aria-labelledby="about-heading" className="relative py-24 overflow-hidden bg-background">
      {/* Subtle Background Grid & Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-architectural-grid opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_55%,transparent_100%)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[140px] pointer-events-none"
      />

      <div className="container max-w-6xl mx-auto px-4 z-10 relative">
        <SectionHeader
          headingId="about-heading"
          badge="Architecture & Identity"
          badgeIcon={<Sparkles className="h-3.5 w-3.5" />}
          title={
            <>
              Engineering High-Impact <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-primary via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                Digital Solutions
              </span>
            </>
          }
          description="Building full-stack web apps, CRM-backed workflows, conversion-focused landing pages, and maintainable CMS websites."
        />

        {/* BENTO GRID LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Bento Card 1: Main Bio + Delivery Pipeline */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-2 lg:col-span-2"
          >
            <SpotlightCard className="h-full p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="p-2.5 w-fit rounded-xl bg-primary/10 text-primary border border-primary/20">
                    <Code2 className="h-6 w-6" />
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-muted/80 text-muted-foreground border border-border/60">
                    Full Stack &amp; Web Builder
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                  Full Stack Developer &amp; Practical Web Builder
                </h3>

                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  I build web applications, CRM-backed workflows, and client websites from initial layout through production deployment. My stack spans React, Next.js, Node.js, and NestJS alongside WordPress, Squarespace, Wix, GoHighLevel, and Hugo.
                </p>

                {/* Interactive End-to-End Delivery Pipeline */}
                <div className="pt-2">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-2.5">
                    End-to-End Delivery Flow
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    {pipelineSteps.map((step, idx) => (
                      <React.Fragment key={step.label}>
                        <div className="rounded-lg border border-border/60 bg-muted/45 px-2.5 py-1.5 transition-colors group-hover:border-primary/30">
                          <p className="text-[11px] font-semibold text-foreground leading-none">
                            {step.label}
                          </p>
                          <p className="text-[9px] font-mono text-muted-foreground mt-1 leading-none">
                            {step.sub}
                          </p>
                        </div>
                        {idx < pipelineSteps.length - 1 && (
                          <ArrowRight className="h-3 w-3 text-primary/60 shrink-0 hidden sm:block" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-border/60 flex items-center justify-between text-xs font-mono text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Globe className="h-4 w-4 text-primary" /> Remote &amp; Onsite Ready
                </span>
                <span>Karachi, Pakistan</span>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Bento Card 2: Track Record with Count-Up Metrics */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-1 lg:col-span-2"
          >
            <SpotlightCard className="h-full p-6 sm:p-8 flex flex-col justify-between">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 w-fit rounded-xl bg-primary/10 text-primary border border-primary/20">
                  <BarChart3 className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-foreground">Track Record</h3>
                  <p className="text-xs text-muted-foreground">
                    Practical delivery across web products, funnels &amp; client sites
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-xl border border-border/60 bg-muted/40 hover:border-primary/40 transition-colors flex flex-col justify-between space-y-2.5"
                  >
                    <AnimatedCounter
                      value={stat.value}
                      className="text-xl sm:text-2xl font-black text-primary font-mono leading-tight"
                    />
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-foreground">{stat.label}</p>
                      <p className="text-[11px] font-mono text-muted-foreground">{stat.note}</p>
                      <div className="h-1 w-full rounded-full bg-border/60 overflow-hidden">
                        <motion.div
                          initial={prefersReducedMotion ? false : { scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true, amount: "some" }}
                          transition={{ duration: 0.8, delay: 0.15 + index * 0.07 }}
                          style={{ transformOrigin: "0% 50%" }}
                          className={`h-full rounded-full bg-gradient-to-r from-primary to-cyan-400 ${stat.fill}`}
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
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-2 lg:col-span-2"
          >
            <SpotlightCard className="h-full p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2.5 w-fit rounded-xl bg-primary/10 text-primary border border-primary/20">
                    <Layers className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-foreground">
                      Core Competencies
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Engineering, CMS execution &amp; workflow delivery
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {highlights.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.3, delay: 0.1 + index * 0.06 }}
                      className="flex items-start gap-2.5 rounded-xl border border-border/40 bg-muted/25 p-3 text-sm text-muted-foreground hover:border-primary/30 hover:text-foreground transition-colors"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="leading-snug">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-border/60 text-xs font-mono text-muted-foreground flex items-center justify-between">
                <span>Clean &amp; Maintainable Code</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                  Ship-Focused
                </span>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Bento Card 4: Academic Foundation */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-1 lg:col-span-2"
          >
            <SpotlightCard className="h-full p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 w-fit rounded-xl bg-primary/10 text-primary border border-primary/20">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-foreground">
                      Academic Foundation
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Formal software &amp; business IT track
                    </p>
                  </div>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="relative rounded-xl border border-primary/25 bg-primary/5 p-4 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-foreground">
                        Higher Diploma in Software Engineering (HDSE)
                      </p>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-background/80 border border-border/60 text-muted-foreground shrink-0">
                        2025
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">Aptech Computer Education</p>
                  </div>

                  <div className="relative rounded-xl border border-border/60 bg-muted/35 p-4 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-foreground">
                        Bachelor of Business &amp; IT (BBIT)
                      </p>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-primary/10 border border-primary/25 text-primary shrink-0">
                        2026 – Ongoing
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">Virtual University of Pakistan</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-border/60 flex items-center gap-2 text-xs text-muted-foreground">
                <Cpu className="h-4 w-4 text-primary shrink-0" />
                <span>Continuous Learning &amp; Practical Problem Solving</span>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
