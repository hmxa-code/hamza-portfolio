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
  ShieldCheck,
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

const EMAIL = "hamza209482@gmail.com"
const PHONE = "+92 348 5391514"

const fieldClass =
  "w-full rounded-xl border border-border/80 bg-muted/30 px-3.5 py-2.5 text-sm font-medium text-foreground placeholder:text-muted-foreground/70 transition-all focus:border-[#162d59] focus:bg-background focus:outline-none focus:ring-2 focus:ring-[#162d59]/15 dark:focus:border-[#6f90c2] dark:focus:ring-[#6f90c2]/20"

const labelClass =
  "block text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground"

const iconTileClass =
  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#264882]/25 bg-primary/10 text-navy-accent dark:border-[#6f90c2]/25"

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
      className="section-shell relative overflow-x-clip border-t border-border/40 bg-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-architectural-grid opacity-25 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_50%,transparent_100%)] sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 hidden h-[420px] w-[420px] bg-navy-radial md:block"
      />

      <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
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
          <SpotlightCard className="overflow-hidden rounded-2xl border-border/75 bg-card/90 shadow-sm sm:rounded-3xl">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: Availability, Direct Channels & Engagement Process */}
              <div className="order-2 flex flex-col gap-6 border-b border-border/55 bg-muted/20 p-4 sm:p-6 lg:order-1 lg:col-span-5 lg:border-r lg:border-b-0 lg:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold whitespace-nowrap text-emerald-600 dark:text-emerald-400">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </span>
                    AVAILABLE FOR WORK
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] whitespace-nowrap text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 text-navy-accent" />
                    &lt; 12h SLA
                  </span>
                </div>

                {/* Direct Lines */}
                <div className="space-y-3">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.15em] text-muted-foreground uppercase">
                    Direct Lines
                  </p>

                  <div className="divide-y divide-border/50 overflow-hidden rounded-xl border border-border/60 bg-background/70">
                    <div className="flex items-center gap-2 p-2.5 sm:p-3">
                      <a
                        href={`mailto:${EMAIL}`}
                        className="group flex min-w-0 flex-1 items-center gap-3"
                      >
                        <span className={iconTileClass}>
                          <Mail className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                            Email
                          </span>
                          <span className="block truncate font-mono text-xs font-medium text-foreground transition-colors group-hover:text-navy-accent sm:text-[13px]">
                            {EMAIL}
                          </span>
                        </span>
                      </a>
                      <button
                        type="button"
                        onClick={(e) => handleCopy(e, "email", EMAIL)}
                        aria-label="Copy email address"
                        className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-transparent text-muted-foreground transition-colors hover:border-border/70 hover:bg-accent hover:text-navy-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                      >
                        {copiedField === "email" ? (
                          <Check className="h-4 w-4 text-emerald-500" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    <div className="flex items-center gap-2 p-2.5 sm:p-3">
                      <a
                        href="tel:+923485391514"
                        className="group flex min-w-0 flex-1 items-center gap-3"
                      >
                        <span className={iconTileClass}>
                          <Phone className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                            Phone
                          </span>
                          <span className="block truncate font-mono text-xs font-medium text-foreground transition-colors group-hover:text-navy-accent sm:text-[13px]">
                            {PHONE}
                          </span>
                        </span>
                      </a>
                      <button
                        type="button"
                        onClick={(e) => handleCopy(e, "phone", PHONE)}
                        aria-label="Copy phone number"
                        className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-transparent text-muted-foreground transition-colors hover:border-border/70 hover:bg-accent hover:text-navy-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                      >
                        {copiedField === "phone" ? (
                          <Check className="h-4 w-4 text-emerald-500" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    <div className="flex items-center gap-3 p-2.5 sm:p-3">
                      <span className={iconTileClass}>
                        <MapPin className="h-4 w-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                          Based In
                        </span>
                        <span className="block truncate font-mono text-xs font-medium text-muted-foreground sm:text-[13px]">
                          Karachi, PK • Remote Worldwide
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href="https://github.com/WorkForUse"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Profile"
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-border/65 bg-background/70 px-3 font-mono text-xs font-medium text-foreground transition-colors hover:border-[#264882]/50 hover:bg-primary hover:text-white focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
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
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-border/65 bg-background/70 px-3 font-mono text-xs font-medium text-foreground transition-colors hover:border-[#264882]/50 hover:bg-primary hover:text-white focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                      <BrandGlyph slug="linkedin" className="h-3.5 w-3.5" />
                      <span>LinkedIn</span>
                      <ArrowUpRight className="h-3 w-3 opacity-70" />
                    </a>
                  </div>
                </div>

                {/* 3-Step Engagement Flow */}
                <div className="space-y-3 border-t border-border/55 pt-5">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.15em] text-muted-foreground uppercase">
                    How We Work
                  </p>
                  <ol className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                    {ENGAGEMENT_STEPS.map((item) => (
                      <li
                        key={item.step}
                        className="flex items-start gap-3 rounded-xl border border-border/55 bg-background/60 p-3 transition-colors hover:border-[#264882]/35 dark:hover:border-[#6f90c2]/35"
                      >
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#264882]/25 bg-primary/10 font-mono text-[10px] font-bold text-navy-accent dark:border-[#6f90c2]/25">
                          {item.step}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs leading-snug font-semibold text-foreground sm:text-sm">
                            {item.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                            {item.desc}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Right Column: Clean Production Inquiry Form */}
              <div className="order-1 flex flex-col justify-between p-4 sm:p-6 lg:order-2 lg:col-span-7 lg:p-7">
                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      key="success-state"
                      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      className="my-auto flex flex-col items-center space-y-4 py-10 text-center sm:py-14"
                    >
                      <div className="rounded-full border border-emerald-500/20 bg-emerald-500/10 p-3 text-emerald-500">
                        <CheckCircle2 className="h-10 w-10" />
                      </div>
                      <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                        Inquiry Transmitted
                      </h3>
                      <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                        Thank you for reaching out. Your brief has been logged and I&apos;ll reply
                        shortly.
                      </p>
                      <Button
                        onClick={() => setIsSubmitted(false)}
                        variant="outline"
                        size="sm"
                        className="mt-2 rounded-full"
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
                      className="flex flex-1 flex-col justify-between gap-5"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3 border-b border-border/50 pb-4">
                          <div className="flex min-w-0 items-center gap-3">
                            <span className={iconTileClass}>
                              <Send className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <h3 className="text-base font-bold tracking-tight sm:text-lg">
                                Project Brief
                              </h3>
                              <p className="text-xs text-muted-foreground">
                                Fields marked with * are required
                              </p>
                            </div>
                          </div>
                          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border/60 bg-muted/50 px-2.5 py-1 font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
                            <ShieldCheck className="h-3 w-3 text-navy-accent" />
                            <span className="hidden sm:inline">Encrypted Form</span>
                            <span className="sm:hidden">Secure</span>
                          </span>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div className="space-y-1.5">
                            <label htmlFor="name" className={labelClass}>
                              Your Name *
                            </label>
                            <input
                              id="name"
                              name="from_name"
                              required
                              type="text"
                              autoComplete="name"
                              className={fieldClass}
                              placeholder="e.g. Alex Morgan"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label htmlFor="email" className={labelClass}>
                              Work Email *
                            </label>
                            <input
                              id="email"
                              name="from_email"
                              required
                              type="email"
                              autoComplete="email"
                              inputMode="email"
                              className={fieldClass}
                              placeholder="e.g. alex@company.com"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="subject" className={labelClass}>
                            Engagement Type *
                          </label>
                          <div className="grid grid-cols-2 gap-2 pb-1 sm:flex sm:flex-wrap">
                            {QUICK_SUBJECTS.map((topic) => {
                              const active = subjectValue === topic
                              return (
                                <button
                                  key={topic}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => setSubjectValue(topic)}
                                  className={`inline-flex min-h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
                                    active
                                      ? "border-transparent bg-primary font-semibold text-primary-foreground"
                                      : "border-border/70 bg-muted/35 text-muted-foreground hover:border-[#264882]/45 hover:text-foreground"
                                  }`}
                                >
                                  {active && <Check className="h-3 w-3 shrink-0" />}
                                  <span className="truncate">{topic}</span>
                                </button>
                              )
                            })}
                          </div>
                          <input
                            id="subject"
                            name="subject"
                            required
                            type="text"
                            value={subjectValue}
                            onChange={(e) => setSubjectValue(e.target.value)}
                            className={fieldClass}
                            placeholder="e.g. Full-Stack SaaS Architecture / CRM Platform"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="message" className={labelClass}>
                            Scope &amp; Timeline *
                          </label>
                          <textarea
                            id="message"
                            name="message"
                            required
                            rows={5}
                            className={`${fieldClass} min-h-[120px] resize-y sm:min-h-[132px]`}
                            placeholder="Outline your deliverables, timeline, or role details..."
                          />
                        </div>

                        <AnimatePresence>
                          {errorMsg && (
                            <motion.div
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              role="alert"
                              className="flex items-start gap-2 rounded-xl border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs leading-relaxed text-destructive"
                            >
                              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                              <span>{errorMsg}</span>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="space-y-3">
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          variant="glow"
                          className="h-12 w-full cursor-pointer gap-2 rounded-xl font-semibold transition-all hover:scale-[1.01] active:scale-[0.99]"
                        >
                          {isSubmitting ? (
                            <span className="flex items-center gap-2 font-mono text-xs">
                              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                              TRANSMITTING...
                            </span>
                          ) : (
                            <>
                              <span>Transmit Inquiry</span>
                              <Send className="h-4 w-4" />
                            </>
                          )}
                        </Button>

                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-navy-accent" />
                            Average reply: under 12 hours
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <ShieldCheck className="h-3.5 w-3.5 text-navy-accent" />
                            No spam, ever
                          </span>
                        </div>
                      </div>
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
