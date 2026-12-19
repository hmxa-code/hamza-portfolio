"use client"

import * as React from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Clock,
  Copy,
  Check,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { BrandGlyph } from "@/components/ui/brand-icon"
import { supabase } from "@/lib/supabase"
import { SpotlightCard, SectionHeader } from "@/components/ui/motion-primitives"

const QUICK_SUBJECTS = [
  "Full-Stack / SaaS",
  "CRM & Automation",
  "CMS / GHL Funnel",
  "Full-Time / Contract",
]

const ENGAGEMENT_STEPS = [
  {
    step: "01",
    title: "Scope & Architecture",
    desc: "Align on business goals, stack selection, and delivery milestones.",
  },
  {
    step: "02",
    title: "Iterative Engineering",
    desc: "Clean TypeScript builds, responsive UI, and transparent progress.",
  },
  {
    step: "03",
    title: "Production Handover",
    desc: "Deployed, tested, and ready for real-world traffic and scale.",
  },
]

export function Contact() {
  const prefersReducedMotion = useReducedMotion()
  const sectionRef = React.useRef<HTMLElement>(null)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isSubmitted, setIsSubmitted] = React.useState(false)
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null)
  const [subjectValue, setSubjectValue] = React.useState("")
  const [copiedField, setCopiedField] = React.useState<"email" | "phone" | null>(null)

  React.useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      gsap.from(".contact-reveal", {
        opacity: 0,
        y: 18,
        duration: 0.65,
        ease: "power3.out",
        stagger: 0.1,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReducedMotion])

  const handleCopy = async (e: React.MouseEvent, field: "email" | "phone", text: string) => {
    e.preventDefault()
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(text)
      setCopiedField(field)
      window.setTimeout(() => setCopiedField(null), 1600)
    } catch {
      setCopiedField(null)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorMsg(null)
    const form = e.currentTarget
    const formData = new FormData(form)

    const name = String(formData.get("from_name") ?? "").trim()
    const email = String(formData.get("from_email") ?? "").trim()
    const inquiryType = String(formData.get("subject") ?? "").trim()
    const message = String(formData.get("message") ?? "").trim()

    setIsSubmitting(true)

    try {
      const { error } = await supabase
        .from("contact_inquiries")
        .insert([
          {
            name,
            email,
            engagement_type: inquiryType,
            message,
          },
        ])

      if (error) {
        throw error
      }

      form.reset()
      setSubjectValue("")
      setIsSubmitted(true)
    } catch (error) {
      console.error("Supabase Insert Error:", error)
      setErrorMsg("Unable to transmit message right now. Please try email or WhatsApp directly.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="section-shell relative bg-background border-t border-border/40 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-1/4 w-[440px] h-[440px] bg-navy-radial pointer-events-none"
      />

      <div className="container max-w-6xl mx-auto px-4 sm:px-6 z-10 relative">
        <div className="contact-reveal">
          <SectionHeader
            index="05 //"
            headingId="contact-heading"
            badge="Project & Role Inquiries"
            title={
              <>
                Initiate a <span className="text-navy-gradient">Technical Conversation</span>
              </>
            }
            description="Share your product scope, engineering role, or website build requirements — expect a direct response within 12 hours."
          />
        </div>

        {/* Single Unified Enterprise Split Desk */}
        <div className="contact-reveal">
          <SpotlightCard className="rounded-3xl border-border/75 bg-card/85 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: Engagement Process & Direct Channels */}
              <div className="lg:col-span-5 p-4 sm:p-6 lg:p-7 flex flex-col justify-between gap-5 sm:gap-6 border-b lg:border-b-0 lg:border-r border-border/55 bg-muted/20">
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-[10px] font-mono font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                      </span>
                      AVAILABLE FOR WORK
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground">
                      <Clock className="h-3.5 w-3.5 text-navy-accent" />
                      &lt; 12h SLA
                    </span>
                  </div>

                  {/* 3-Step Engagement Flow */}
                  <div className="space-y-3">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                      How We Work
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-3">
                      {ENGAGEMENT_STEPS.map((item) => (
                        <div key={item.step} className="flex items-start gap-3">
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#264882]/25 bg-primary/10 font-mono text-[10px] font-bold text-navy-accent dark:border-[#6f90c2]/25">
                            {item.step}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-semibold text-foreground leading-snug">
                              {item.title}
                            </p>
                            <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Clean Hairline Direct Lines (No Cluttered Nested Cards) */}
                <div className="space-y-3 pt-4 border-t border-border/55">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                    Direct Lines
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 divide-y sm:divide-y-0 lg:divide-y divide-border/50 rounded-xl border border-border/60 bg-background/60 overflow-hidden">
                    <div className="flex items-center justify-between gap-2 px-3 py-2.5 sm:border-r lg:border-r-0 border-border/50 group/row">
                      <a
                        href="mailto:hamza209482@gmail.com"
                        className="flex items-center gap-2.5 min-w-0 flex-1 text-xs font-mono text-foreground hover:text-navy-accent transition-colors"
                      >
                        <Mail className="h-3.5 w-3.5 text-navy-accent shrink-0" />
                        <span className="truncate">hamza209482@gmail.com</span>
                      </a>
                      <button
                        type="button"
                        onClick={(e) => handleCopy(e, "email", "hamza209482@gmail.com")}
                        aria-label="Copy email address"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-navy-accent transition-colors shrink-0 cursor-pointer"
                      >
                        {copiedField === "email" ? (
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 px-3 py-2.5 group/row">
                      <a
                        href="tel:+923485391514"
                        className="flex items-center gap-2.5 min-w-0 flex-1 text-xs font-mono text-foreground hover:text-navy-accent transition-colors"
                      >
                        <Phone className="h-3.5 w-3.5 text-navy-accent shrink-0" />
                        <span className="truncate">+92 348 5391514</span>
                      </a>
                      <button
                        type="button"
                        onClick={(e) => handleCopy(e, "phone", "+92 348 5391514")}
                        aria-label="Copy phone number"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-navy-accent transition-colors shrink-0 cursor-pointer"
                      >
                        {copiedField === "phone" ? (
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 px-3 py-2.5 text-xs font-mono text-muted-foreground sm:col-span-2 lg:col-span-1 sm:border-t lg:border-t-0 border-border/50">
                      <span className="flex items-center gap-2.5 min-w-0">
                        <MapPin className="h-3.5 w-3.5 text-navy-accent shrink-0" />
                        <span className="truncate">Karachi, PK • Remote Worldwide</span>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <a
                      href="https://github.com/WorkForUse"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Profile"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 h-8 px-3 rounded-lg border border-border/65 bg-background/70 text-xs font-mono font-medium text-foreground hover:border-[#264882]/50 hover:bg-primary hover:text-white transition-colors"
                    >
                      <BrandGlyph slug="github" className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3 w-3 opacity-70" />
                    </a>
                    <a
                      href="https://linkedin.com/in/muhammad-hamza-scnd-acc"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn Profile"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 h-8 px-3 rounded-lg border border-border/65 bg-background/70 text-xs font-mono font-medium text-foreground hover:border-[#264882]/50 hover:bg-primary hover:text-white transition-colors"
                    >
                      <BrandGlyph slug="linkedin" className="h-3.5 w-3.5" />
                      <span>LinkedIn</span>
                      <ArrowUpRight className="h-3 w-3 opacity-70" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Clean Production Inquiry Form */}
              <div className="lg:col-span-7 p-4 sm:p-6 lg:p-7 flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      key="success-state"
                      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      className="py-12 flex flex-col items-center text-center space-y-4 my-auto"
                    >
                      <div className="p-3 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                        <CheckCircle2 className="h-10 w-10" />
                      </div>
                      <h3 className="text-2xl font-bold">Inquiry Transmitted</h3>
                      <p className="text-sm text-muted-foreground max-w-sm">
                        Thank you for reaching out. Your brief has been logged and I&apos;ll reply shortly.
                      </p>
                      <Button
                        onClick={() => setIsSubmitted(false)}
                        variant="outline"
                        size="sm"
                        className="rounded-full mt-2"
                      >
                        Send Another Brief
                      </Button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form-state"
                      initial={prefersReducedMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onSubmit={handleSubmit}
                      className="space-y-4 flex-1 flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between border-b border-border/50 pb-3">
                          <h3 className="text-base sm:text-lg font-bold tracking-tight">
                            Project Brief
                          </h3>
                          <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
                            Encrypted Form
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          <div className="space-y-1.5">
                            <label
                              htmlFor="name"
                              className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground"
                            >
                              Your Name
                            </label>
                            <input
                              id="name"
                              name="from_name"
                              required
                              type="text"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-border/80 bg-muted/30 text-sm text-foreground placeholder:text-muted-foreground/70 focus:bg-background focus:outline-none focus:border-[#162d59] dark:focus:border-[#6f90c2] focus:ring-2 focus:ring-[#162d59]/15 transition-all font-medium"
                              placeholder="e.g. Alex Morgan"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label
                              htmlFor="email"
                              className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground"
                            >
                              Work Email
                            </label>
                            <input
                              id="email"
                              name="from_email"
                              required
                              type="email"
                              className="w-full px-3.5 py-2.5 rounded-xl border border-border/80 bg-muted/30 text-sm text-foreground placeholder:text-muted-foreground/70 focus:bg-background focus:outline-none focus:border-[#162d59] dark:focus:border-[#6f90c2] focus:ring-2 focus:ring-[#162d59]/15 transition-all font-medium"
                              placeholder="e.g. alex@company.com"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="subject"
                            className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground"
                          >
                            Engagement Type
                          </label>
                          <div className="flex flex-wrap gap-1.5 pb-1">
                            {QUICK_SUBJECTS.map((topic) => (
                              <button
                                key={topic}
                                type="button"
                                onClick={() => setSubjectValue(topic)}
                                className={`text-[11px] font-mono px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                                  subjectValue === topic
                                    ? "border-transparent bg-primary text-primary-foreground font-semibold"
                                    : "border-border/70 bg-muted/35 text-muted-foreground hover:text-foreground hover:border-[#264882]/45"
                                }`}
                              >
                                {topic}
                              </button>
                            ))}
                          </div>
                          <input
                            id="subject"
                            name="subject"
                            required
                            type="text"
                            value={subjectValue}
                            onChange={(e) => setSubjectValue(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-border/80 bg-muted/30 text-sm text-foreground placeholder:text-muted-foreground/70 focus:bg-background focus:outline-none focus:border-[#162d59] dark:focus:border-[#6f90c2] focus:ring-2 focus:ring-[#162d59]/15 transition-all font-medium"
                            placeholder="e.g. Full-Stack SaaS Architecture / CRM Platform"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="message"
                            className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground"
                          >
                            Scope &amp; Timeline
                          </label>
                          <textarea
                            id="message"
                            name="message"
                            required
                            rows={4}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-border/80 bg-muted/30 text-sm text-foreground placeholder:text-muted-foreground/70 focus:bg-background focus:outline-none focus:border-[#162d59] dark:focus:border-[#6f90c2] focus:ring-2 focus:ring-[#162d59]/15 transition-all font-medium resize-none"
                            placeholder="Outline your deliverables, timeline, or role details..."
                          />
                        </div>

                        <AnimatePresence>
                          {errorMsg && (
                            <motion.div
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              className="flex items-center gap-2 rounded-xl border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive"
                            >
                              <AlertCircle className="h-4 w-4 shrink-0" />
                              <span>{errorMsg}</span>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        variant="glow"
                        className="w-full h-11 rounded-xl gap-2 font-semibold transition-all hover:scale-[1.01] active:scale-[0.99] mt-2 cursor-pointer"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-2 font-mono text-xs">
                            <span className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-primary-foreground border-t-transparent" />
                            TRANSMITTING...
                          </span>
                        ) : (
                          <>
                            <span>Transmit Inquiry</span>
                            <Send className="h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  )
}
