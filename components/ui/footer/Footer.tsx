"use client"

import * as React from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowUp, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { BrandGlyph } from "@/components/ui/brand-icon"
import { type BrandSlug } from "@/lib/brand-logos"

const footerNavs = [
  { num: "01", name: "About", href: "#about" },
  { num: "02", name: "Skills", href: "#skills" },
  { num: "03", name: "Experience", href: "#experience" },
  { num: "04", name: "Projects", href: "#projects" },
  { num: "05", name: "Contact", href: "#contact" },
]

const specialties = [
  "Next.js & TypeScript SaaS",
  "Enterprise CRM & RBAC",
  "WordPress, Wix & Squarespace",
  "GoHighLevel & Hugo Jamstack",
]

const socials: { label: string; href: string; slug: BrandSlug }[] = [
  { label: "GitHub", href: "https://github.com/WorkForUse", slug: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/mhmzashahid1921", slug: "linkedin" },
]

export function Footer() {
  const reduceMotion = useReducedMotion()
  const sectionRef = React.useRef<HTMLElement>(null)
  const [karachiTime, setKarachiTime] = React.useState<string>("")
  const year = new Date().getFullYear()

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

  /* GSAP: masked headline rise + subtle column reveal */
  React.useEffect(() => {
    if (reduceMotion || !sectionRef.current) return
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      gsap.from(".footer-line-inner", {
        yPercent: 110,
        duration: 0.9,
        ease: "power4.out",
        stagger: 0.1,
        clearProps: "transform",
        scrollTrigger: { trigger: sectionRef.current, start: "top 85%", once: true },
      })

      gsap.from(".footer-reveal", {
        opacity: 0,
        y: 14,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.07,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: sectionRef.current, start: "top 82%", once: true },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reduceMotion])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })
  }

  return (
    <footer
      ref={sectionRef}
      className="footer-dock-clearance relative overflow-x-clip border-t border-border/55 bg-background pt-10 sm:pt-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-25 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#264882]/45 to-transparent dark:via-[#6f90c2]/45"
      />

      <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Site Index Row (Zero duplication with Contact form/cards) */}
        <div className="footer-reveal grid grid-cols-1 gap-8 pb-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Summary + Live Clock */}
          <div className="space-y-3.5 sm:col-span-2 lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-baseline gap-0.5 text-2xl font-black tracking-tight"
            >
              <span className="text-foreground">Dev</span>
              <span className="text-navy-gradient">.dimension</span>
            </Link>

            <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-pretty text-muted-foreground">
              Full-stack engineering studio of Hamza Shahid — building scalable SaaS platforms,
              business CRMs, and high-converting web systems.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/70 px-3 py-1 font-mono text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Operational
              </span>
              <span aria-hidden="true" className="text-border">•</span>
              <span>{karachiTime ? `PKT ${karachiTime}` : "UTC+5"}</span>
            </div>
          </div>

          {/* Sitemap Navigation */}
          <nav aria-labelledby="footer-nav-heading" className="space-y-3 lg:col-span-3">
            <p
              id="footer-nav-heading"
              className="font-mono text-[10px] font-semibold tracking-[0.16em] text-muted-foreground uppercase"
            >
              Index
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-1">
              {footerNavs.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-muted-foreground transition-colors hover:text-navy-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <span className="font-mono text-[10px] text-muted-foreground/55 group-hover:text-navy-accent transition-colors">
                      {item.num}
                    </span>
                    <span className="relative">
                      {item.name}
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-current transition-all duration-300 group-hover:w-full" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Engineering Focus & Quick Icon Links */}
          <div className="space-y-3 lg:col-span-4">
            <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
              Practice Areas
            </p>
            <ul className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-1 gap-2">
              {specialties.map((item) => (
                <li key={item} className="text-xs sm:text-sm text-muted-foreground flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#264882] dark:bg-[#6f90c2] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2 pt-2">
              {socials.map(({ label, href, slug }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} profile`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border/65 bg-card/70 text-muted-foreground transition-colors hover:border-[#264882]/50 hover:text-navy-accent"
                >
                  <BrandGlyph slug={slug} className="h-4 w-4" />
                </a>
              ))}
              <a
                href="mailto:forwork.hs2@gmail.com"
                aria-label="Send email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border/65 bg-card/70 text-muted-foreground transition-colors hover:border-[#264882]/50 hover:text-navy-accent"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Monumental Display Sign-Off (Intentional Oversized Typography) */}
        <div className="border-t border-border/50 py-6 sm:py-9 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h2 className="footer-display-title font-black select-none">
            <span className="block overflow-hidden pb-[0.05em]">
              <span className="footer-line-inner block text-foreground">Let&apos;s build</span>
            </span>
            <span className="block overflow-hidden pb-[0.05em]">
              <span className="footer-line-inner block text-navy-gradient">what&apos;s next.</span>
            </span>
          </h2>

          <motion.div
            whileHover={reduceMotion ? undefined : { y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            className="shrink-0"
          >
            <Button
              type="button"
              onClick={scrollToTop}
              variant="outline"
              size="sm"
              className="h-9 cursor-pointer gap-2 rounded-full border-border/70 px-4 font-mono text-xs transition-all hover:border-[#264882]/50 hover:bg-primary/10"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5 text-navy-accent" aria-hidden="true" />
            </Button>
          </motion.div>
        </div>

        {/* Slim Engineering Copyright Bar */}
        <div className="footer-reveal flex flex-col items-center justify-between gap-2.5 border-t border-border/45 pt-5 font-mono text-[11px] text-muted-foreground sm:flex-row">
          <span>© {year} Hamza Shahid. All rights reserved.</span>
          <span className="inline-flex items-center gap-2 text-foreground/80">
            <span>Crafted with</span>
            <span className="inline-flex items-center gap-1 text-navy-accent">
              <BrandGlyph slug="nextjs" className="h-3.5 w-3.5" />
              Next.js
            </span>
            <span>&amp;</span>
            <span className="inline-flex items-center gap-1 text-navy-accent">
              <BrandGlyph slug="tailwind" className="h-3.5 w-3.5" />
              Tailwind CSS
            </span>
          </span>
        </div>
      </div>
    </footer>
  )
}
