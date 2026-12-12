"use client"

import * as React from "react"
import { motion } from "framer-motion"
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Sparkles,
  MessageSquare,
  CheckCircle2,
  Clock
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { supabase } from "@/lib/supabase"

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

export function Contact() {
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [isSubmitted, setIsSubmitted] = React.useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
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
      setIsSubmitted(true)
    } catch (error) {
      console.error("Supabase Insert Error:", error)
      alert("Failed to send message. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="relative py-24 bg-background overflow-hidden">
      <div className="absolute bottom-0 right-1/3 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-purple-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-4 z-10 relative">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <Badge variant="outline" className="px-4 py-1.5 rounded-full border-primary/30 bg-primary/5 text-primary gap-2">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Initiate Connection</span>
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            Let's Build Something <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-primary via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Extraordinary Together
            </span>
          </h2>
          <p className="text-muted-foreground max-w-xl text-base sm:text-lg">
            Have a project in mind, an opportunity to discuss, or just want to connect? Reach out directly or fill in the form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-6 sm:p-7 rounded-2xl border border-border/50 bg-background/60 backdrop-blur-xl shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>AVAILABLE FOR NEW PROJECTS</span>
              </div>

              <h3 className="text-xl font-bold tracking-tight">Direct Channels</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Feel free to email or call directly for immediate inquiries regarding full-stack architecture, contract roles, or freelance work.
              </p>

              <div className="space-y-3 pt-2">
                <a
                  href="mailto:forwork.hs2@gmail.com"
                  className="flex items-center gap-3.5 p-3 rounded-xl border border-border/40 bg-accent/30 hover:bg-primary/10 hover:border-primary/40 transition-all text-sm group"
                >
                  <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-muted-foreground">EMAIL ADDRESS</p>
                    <p className="font-semibold text-foreground font-mono">forwork.hs2@gmail.com</p>
                  </div>
                </a>

                <a
                  href="tel:+923485391514"
                  className="flex items-center gap-3.5 p-3 rounded-xl border border-border/40 bg-accent/30 hover:bg-primary/10 hover:border-primary/40 transition-all text-sm group"
                >
                  <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-muted-foreground">PHONE / WHATSAPP</p>
                    <p className="font-semibold text-foreground font-mono">+92 348 5391514</p>
                  </div>
                </a>

                <div className="flex items-center gap-3.5 p-3 rounded-xl border border-border/40 bg-accent/30 text-sm">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-muted-foreground">LOCATION</p>
                    <p className="font-semibold text-foreground font-mono">Karachi, Sindh, Pakistan</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="p-6 rounded-2xl border border-border/50 bg-background/60 backdrop-blur-xl shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                <Clock className="h-4 w-4 text-primary shrink-0" />
                <span>Typical response time: &lt; 12 hours</span>
              </div>

              <div className="flex items-center gap-2">
                <Button asChild size="icon" variant="outline" className="h-9 w-9 rounded-xl border-border/60 hover:border-primary">
                  <a href="https://github.com/WorkForUse" target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile">
                    <GithubIcon className="h-4 w-4" />
                  </a>
                </Button>
                <Button asChild size="icon" variant="outline" className="h-9 w-9 rounded-xl border-border/60 hover:border-primary">
                  <a href="https://linkedin.com/in/mhmzashahid1921" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile">
                    <LinkedinIcon className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-border/50 bg-background/60 backdrop-blur-xl shadow-xl relative"
          >
            <div className="flex items-center justify-between border-b border-border/40 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-bold">Send Message</h3>
              </div>
              <span className="text-xs font-mono text-muted-foreground">Secure Transmission</span>
            </div>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 flex flex-col items-center text-center space-y-4"
              >
                <div className="p-3 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h4 className="text-2xl font-bold">Message Received!</h4>
                <p className="text-sm text-muted-foreground max-w-sm">
                  Thank you for reaching out. I've received your inquiry and will get back to you shortly.
                </p>
                <Button
                  onClick={() => setIsSubmitted(false)}
                  variant="outline"
                  size="sm"
                  className="rounded-full mt-4"
                >
                  Send Another Message
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-mono font-semibold text-muted-foreground">
                      YOUR NAME
                    </label>
                    <input
                      id="name"
                      name="from_name"
                      required
                      type="text"
                      className="w-full px-4 py-2.5 rounded-xl border border-border/60 bg-background/50 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium"
                      placeholder="e.g. John Doe"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-mono font-semibold text-muted-foreground">
                      YOUR EMAIL
                    </label>
                    <input
                      id="email"
                      name="from_email"
                      required
                      type="email"
                      className="w-full px-4 py-2.5 rounded-xl border border-border/60 bg-background/50 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium"
                      placeholder="e.g. john@company.com"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-mono font-semibold text-muted-foreground">
                    PROJECT / INQUIRY TYPE
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    required
                    type="text"
                    className="w-full px-4 py-2.5 rounded-xl border border-border/60 bg-background/50 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium"
                    placeholder="e.g. Full-Stack Web Development / SaaS CRM"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-mono font-semibold text-muted-foreground">
                    MESSAGE DETAILS
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-xl border border-border/60 bg-background/50 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium resize-none"
                    placeholder="Tell me about your project scope, timeline, or requirements..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-11 rounded-xl gap-2 font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:scale-[1.01] active:scale-[0.99] mt-2"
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
              </form>
            )}
          </motion.div>

        </div>

      </div>
    </section>
  )
}