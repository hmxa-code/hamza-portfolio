"use client"

import * as React from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Sparkles,
  MessageSquare,
  CheckCircle2,
  Clock,
  Copy,
  Check,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { supabase } from "@/lib/supabase"
import { SpotlightCard, SectionHeader } from "@/components/ui/motion-primitives"

export const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

export const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

const QUICK_SUBJECTS = [
  "Full-Stack / SaaS",
  "CRM & Automation",
  "CMS / GHL Funnel",
  "Full-Time / Contract",
]

export function Contact() {
  const prefersReducedMotion = useReducedMotion()
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isSubmitted, setIsSubmitted] = React.useState(false)
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null)
  const [subjectValue, setSubjectValue] = React.useState("")
  const [copiedField, setCopiedField] = React.useState<"email" | "phone" | null>(null)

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
        .from("contact_messages")
        .insert([
          {
            name,
            email,
            inquiry_type: inquiryType,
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
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-14 sm:py-16 bg-background border-t border-border/40 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-1/4 w-[440px] h-[440px] bg-navy-radial pointer-events-none"
      />

      <div className="container max-w-6xl mx-auto px-4 z-10 relative">
        <SectionHeader
          index="05 //"
          headingId="contact-heading"
          badge="Initiate Connection"
          badgeIcon={<Sparkles className="h-3.5 w-3.5" />}
          title={
            <>
              Let&apos;s Build Something{" "}
              <span className="text-navy-gradient">Extraordinary Together</span>
            </>
          }
          description="Have a project in mind, an opportunity to discuss, or just want to connect? Reach out directly or fill in the form below."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Column: Direct Channels + Availability & Socials */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            <SpotlightCard className="flex-1 p-5 sm:p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span>AVAILABLE FOR NEW PROJECTS</span>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                    Direct Channels
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-1">
                    Email or call directly for inquiries regarding full-stack architecture, contract roles, or freelance builds.
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {/* Email Row */}
                <div className="flex items-center justify-between gap-2.5 p-3 rounded-xl border border-border/65 bg-muted/35 hover:bg-muted/65 hover:border-[#264882]/45 dark:hover:border-[#6f90c2]/45 transition-all text-sm group/item">
                  <a
                    href="mailto:forwork.hs2@gmail.com"
                    className="flex items-center gap-3 min-w-0 flex-1"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 border border-[#264882]/20 dark:border-[#6f90c2]/25 text-navy-accent group-hover/item:bg-primary group-hover/item:text-white group-hover/item:border-transparent transition-colors shrink-0">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                        Email Address
                      </p>
                      <p className="font-semibold text-foreground font-mono truncate text-xs sm:text-sm">
                        forwork.hs2@gmail.com
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={(e) => handleCopy(e, "email", "forwork.hs2@gmail.com")}
                    aria-label="Copy email address"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/65 bg-background text-muted-foreground hover:text-navy-accent hover:border-[#264882]/45 transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedField === "email" ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* Phone Row */}
                <div className="flex items-center justify-between gap-2.5 p-3 rounded-xl border border-border/65 bg-muted/35 hover:bg-muted/65 hover:border-[#264882]/45 dark:hover:border-[#6f90c2]/45 transition-all text-sm group/item">
                  <a
                    href="tel:+923485391514"
                    className="flex items-center gap-3 min-w-0 flex-1"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 border border-[#264882]/20 dark:border-[#6f90c2]/25 text-navy-accent group-hover/item:bg-primary group-hover/item:text-white group-hover/item:border-transparent transition-colors shrink-0">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                        Phone / WhatsApp
                      </p>
                      <p className="font-semibold text-foreground font-mono truncate text-xs sm:text-sm">
                        +92 348 5391514
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={(e) => handleCopy(e, "phone", "+92 348 5391514")}
                    aria-label="Copy phone number"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-border/65 bg-background text-muted-foreground hover:text-navy-accent hover:border-[#264882]/45 transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedField === "phone" ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* Location Row */}
                <div className="flex items-center gap-3 p-3 rounded-xl border border-border/65 bg-muted/35 text-sm">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 border border-[#264882]/20 dark:border-[#6f90c2]/25 text-navy-accent shrink-0">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                      Location
                    </p>
                    <p className="font-semibold text-foreground font-mono text-xs sm:text-sm">
                      Karachi, Sindh, Pakistan
                    </p>
                  </div>
                </div>
              </div>
            </SpotlightCard>

            {/* Social & Response Card */}
            <SpotlightCard className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                <Clock className="h-4 w-4 text-navy-accent shrink-0" />
                <span>Response time: &lt; 12 hrs</span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/WorkForUse"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-border/70 bg-muted/40 text-xs font-mono font-medium text-foreground hover:border-[#264882]/50 hover:bg-primary hover:text-white transition-colors"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3 opacity-70" />
                </a>
                <a
                  href="https://linkedin.com/in/mhmzashahid1921"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-border/70 bg-muted/40 text-xs font-mono font-medium text-foreground hover:border-[#264882]/50 hover:bg-primary hover:text-white transition-colors"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3 opacity-70" />
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Column: Form Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.38, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="h-full p-5 sm:p-6 shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-border/50 pb-3.5 mb-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-navy-accent border border-[#264882]/20 dark:border-[#6f90c2]/25">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <h3 className="text-lg font-bold tracking-tight">Send Message</h3>
                </div>
                <span className="text-[11px] font-mono text-muted-foreground px-2.5 py-0.5 rounded-full bg-muted/60 border border-border/50">
                  Secure Transmission
                </span>
              </div>

              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success-state"
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className="py-10 flex flex-col items-center text-center space-y-4 my-auto"
                  >
                    <div className="p-3 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      <CheckCircle2 className="h-10 w-10" />
                    </div>
                    <h4 className="text-2xl font-bold">Message Received!</h4>
                    <p className="text-sm text-muted-foreground max-w-sm">
                      Thank you for reaching out. I&apos;ve received your inquiry and will get back to you shortly.
                    </p>
                    <Button
                      onClick={() => setIsSubmitted(false)}
                      variant="outline"
                      size="sm"
                      className="rounded-full mt-2"
                    >
                      Send Another Message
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
                    <div className="space-y-3.5">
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
                            className="w-full px-3.5 py-2.5 rounded-xl border border-border/80 bg-muted/35 text-sm text-foreground placeholder:text-muted-foreground/70 focus:bg-background focus:outline-none focus:border-[#162d59] dark:focus:border-[#6f90c2] focus:ring-2 focus:ring-[#162d59]/15 transition-all font-medium"
                            placeholder="e.g. John Doe"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="email"
                            className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground"
                          >
                            Your Email
                          </label>
                          <input
                            id="email"
                            name="from_email"
                            required
                            type="email"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-border/80 bg-muted/35 text-sm text-foreground placeholder:text-muted-foreground/70 focus:bg-background focus:outline-none focus:border-[#162d59] dark:focus:border-[#6f90c2] focus:ring-2 focus:ring-[#162d59]/15 transition-all font-medium"
                            placeholder="e.g. john@company.com"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="subject"
                          className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground"
                        >
                          Project / Inquiry Type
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
                                  : "border-border/70 bg-muted/45 text-muted-foreground hover:text-foreground hover:border-[#264882]/45"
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
                          className="w-full px-3.5 py-2.5 rounded-xl border border-border/80 bg-muted/35 text-sm text-foreground placeholder:text-muted-foreground/70 focus:bg-background focus:outline-none focus:border-[#162d59] dark:focus:border-[#6f90c2] focus:ring-2 focus:ring-[#162d59]/15 transition-all font-medium"
                          placeholder="e.g. Full-Stack Web Development / SaaS CRM"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="message"
                          className="block text-[11px] font-mono font-semibold uppercase tracking-wider text-muted-foreground"
                        >
                          Message Details
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={4}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-border/80 bg-muted/35 text-sm text-foreground placeholder:text-muted-foreground/70 focus:bg-background focus:outline-none focus:border-[#162d59] dark:focus:border-[#6f90c2] focus:ring-2 focus:ring-[#162d59]/15 transition-all font-medium resize-none"
                          placeholder="Tell me about your project scope, timeline, or requirements..."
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
                          <span>Send Message</span>
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
