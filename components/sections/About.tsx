"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  Code2,
  Sparkles,
  BarChart3,
  Layers,
  Cpu,
  Globe,
  CheckCircle2,
  GraduationCap,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"

const stats = [
  { label: "Live Sites & Funnels", value: "10+", note: "Web & Client Work" },
  { label: "CMS & Funnel Stacks", value: "4+", note: "WP • SQSP • Wix • GHL" },
  { label: "SaaS & CRM Systems", value: "2", note: "Full-Stack Builds" },
  { label: "Availability", value: "Flexible", note: "Remote & Karachi" },
]

const highlights = [
  "Full-stack web development with React, Next.js, Node.js & NestJS",
  "CMS builds, rebuilds & maintenance across WordPress, Squarespace & Wix",
  "Landing pages & CRM-connected funnels via GoHighLevel & Hugo",
  "REST APIs, role-based access (RBAC) & practical UI/UX execution",
]

export function About() {
  return (
    <section id="about" className="relative py-24 overflow-hidden bg-background">
      {/* Subtle Background Grid & Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-4 z-10 relative">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <Badge
            variant="outline"
            className="px-4 py-1.5 rounded-full border-primary/30 bg-primary/5 text-primary gap-2"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Architecture & Identity</span>
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            Engineering High-Impact <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-primary via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Digital Solutions
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl text-base sm:text-lg">
            Building full-stack web apps, CRM-backed workflows, conversion-focused landing pages, and maintainable CMS websites.
          </p>
        </div>

        {/* BENTO GRID LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Bento Card 1: Main Bio */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4 }}
            className="md:col-span-2 lg:col-span-2 p-6 sm:p-8 rounded-2xl border border-border/70 bg-card/80 backdrop-blur-xl shadow-xs hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="p-2.5 w-fit rounded-xl bg-primary/10 text-primary border border-primary/20">
                  <Code2 className="h-6 w-6" />
                </div>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-muted text-muted-foreground border border-border/60">
                  Full Stack & Web Builder
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                Full Stack Developer & Practical Web Builder
              </h3>

              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                I build web applications, CRM-backed workflows, and client websites from initial layout through production deployment. My stack spans React, Next.js, Node.js, and NestJS alongside WordPress, Squarespace, Wix, GoHighLevel, and Hugo.
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-border/60 flex items-center justify-between text-xs font-mono text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Globe className="h-4 w-4 text-primary" /> Remote & Onsite Ready
              </span>
              <span>Karachi, Pakistan</span>
            </div>
          </motion.div>

          {/* Bento Card 2: Track Record */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="md:col-span-1 lg:col-span-2 p-6 sm:p-8 rounded-2xl border border-border/70 bg-card/80 backdrop-blur-xl shadow-xs hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 w-fit rounded-xl bg-primary/10 text-primary border border-primary/20">
                <BarChart3 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight text-foreground">Track Record</h3>
                <p className="text-xs text-muted-foreground">
                  Practical delivery across web products, funnels & client sites
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl border border-border/60 bg-muted/40 hover:border-primary/35 transition-colors flex flex-col justify-between space-y-1.5"
                >
                  <span className="text-xl sm:text-2xl font-black text-primary font-mono leading-tight">
                    {stat.value}
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-foreground">{stat.label}</p>
                    <p className="text-[11px] font-mono text-muted-foreground">{stat.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Bento Card 3: Core Competencies */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, delay: 0.16 }}
            className="md:col-span-2 lg:col-span-2 p-6 sm:p-8 rounded-2xl border border-border/70 bg-card/80 backdrop-blur-xl shadow-xs hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-primary/10 text-primary border border-primary/20">
                  <Layers className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-foreground">
                    Core Competencies
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Engineering, CMS execution & workflow delivery
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {highlights.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-border/60 text-xs font-mono text-muted-foreground flex items-center justify-between">
              <span>Clean & Maintainable Code</span>
              <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                Ship-Focused
              </span>
            </div>
          </motion.div>

          {/* Bento Card 4: Academic Foundation */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, delay: 0.24 }}
            className="md:col-span-1 lg:col-span-2 p-6 sm:p-8 rounded-2xl border border-border/70 bg-card/80 backdrop-blur-xl shadow-xs hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="p-2.5 w-fit rounded-xl bg-primary/10 text-primary border border-primary/20">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold tracking-tight text-foreground">
                Academic Foundation
              </h3>

              <div className="space-y-3.5 text-sm">
                <div className="border-l-2 border-primary/50 pl-3.5 space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-foreground">
                      Higher Diploma in Software Engineering (HDSE)
                    </p>
                    <span className="text-[11px] font-mono text-muted-foreground shrink-0">
                      2025
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">Aptech Computer Education</p>
                </div>

                <div className="border-l-2 border-border pl-3.5 space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-foreground">
                      Bachelor of Business & IT (BBIT)
                    </p>
                    <span className="text-[11px] font-mono text-primary shrink-0">
                      2026 – Ongoing
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">Virtual University of Pakistan</p>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-border/60 flex items-center gap-2 text-xs text-muted-foreground">
              <Cpu className="h-4 w-4 text-primary" />
              <span>Continuous Learning & Practical Problem Solving</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}