"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowUp, Mail, Phone, MapPin, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { GithubIcon, LinkedinIcon } from "@/components/sections/Contact"

const footerNavs = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
]

export function Footer() {
  const [karachiTime, setKarachiTime] = React.useState<string>("")

  React.useEffect(() => {
    const update = () => {
      try {
        setKarachiTime(
          new Intl.DateTimeFormat("en-US", {
            timeZone: "Asia/Karachi",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          }).format(new Date())
        )
      } catch {
        setKarachiTime("")
      }
    }
    update()
    const id = window.setInterval(update, 30000)
    return () => window.clearInterval(id)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative border-t border-border/45 bg-background/85 backdrop-blur-xl pt-16 pb-24 md:pb-12 overflow-hidden">
      {/* Subtle Top Horizon Beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent"
      />

      {/* Background Radial Glow */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-primary/10 rounded-full blur-[140px] pointer-events-none"
      />

      <div className="container max-w-6xl mx-auto px-4 z-10 relative space-y-12">
        {/* Top Grid Layer */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand & Tagline */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-black text-2xl tracking-tight leading-none">
                <span className="bg-gradient-to-r from-foreground via-foreground to-foreground/75 bg-clip-text text-transparent">
                  Dev
                </span>
                <span className="bg-gradient-to-r from-primary via-indigo-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(var(--primary-rgb),0.4)]">
                  .dimension
                </span>
              </span>
            </Link>

            <p className="text-sm text-muted-foreground/90 max-w-sm leading-relaxed">
              Architecting high-throughput SaaS platforms, enterprise CRMs, and next-generation web applications with precision and modern UI engineering.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-3 py-1 rounded-full border border-emerald-500/30 text-emerald-500 bg-emerald-500/10">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                </span>
                SYSTEM ONLINE &amp; READY
              </span>

              {karachiTime && (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-3 py-1 rounded-full border border-border/60 text-muted-foreground bg-card/60">
                  PKT {karachiTime}
                </span>
              )}
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-mono font-semibold text-muted-foreground tracking-wider uppercase">
              Navigation
            </p>
            <ul className="space-y-2">
              {footerNavs.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors inline-block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Channels & Socials */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-mono font-semibold text-muted-foreground tracking-wider uppercase">
              Direct Contact
            </p>

            <div className="space-y-2 text-xs font-mono text-muted-foreground">
              <a
                href="mailto:forwork.hs2@gmail.com"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>forwork.hs2@gmail.com</span>
              </a>
              <a
                href="tel:+923485391514"
                className="flex items-center gap-2 hover:text-primary transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>+92 348 5391514</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>Karachi, Sindh, Pakistan</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <a
                href="https://github.com/WorkForUse"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2 rounded-xl border border-border/60 hover:border-primary transition-colors text-foreground hover:text-primary bg-background/50"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com/in/mhmzashahid1921"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-xl border border-border/60 hover:border-primary transition-colors text-foreground hover:text-primary bg-background/50"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top Bar */}
        <div className="pt-8 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span>© {new Date().getFullYear()} Hamza Shahid.</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-foreground/80">
              <Sparkles className="h-3 w-3 text-primary" /> Next.js &amp; Tailwind CSS
            </span>
          </div>

          <Button
            onClick={scrollToTop}
            variant="outline"
            size="sm"
            className="rounded-full text-xs gap-1.5 h-8 border-border/60 hover:border-primary hover:bg-primary/10 transition-all cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 text-primary" />
          </Button>
        </div>
      </div>
    </footer>
  )
}
