// "use client"

// import * as React from "react"
// import Link from "next/link"
// import { ArrowUp, Mail, Phone, MapPin, Sparkles } from "lucide-react"

// import { Button } from "@/components/ui/button"
// import { GithubIcon, LinkedinIcon } from "@/components/sections/Contact"

// const footerNavs = [
//   { name: "About", href: "#about" },
//   { name: "Skills", href: "#skills" },
//   { name: "Experience", href: "#experience" },
//   { name: "Projects", href: "#projects" },
//   { name: "Contact", href: "#contact" },
// ]

// export function Footer() {
//   const [karachiTime, setKarachiTime] = React.useState<string>("")

//   React.useEffect(() => {
//     const update = () => {
//       try {
//         setKarachiTime(
//           new Intl.DateTimeFormat("en-US", {
//             timeZone: "Asia/Karachi",
//             hour: "2-digit",
//             minute: "2-digit",
//             hour12: true,
//           }).format(new Date())
//         )
//       } catch {
//         setKarachiTime("")
//       }
//     }
//     update()
//     const id = window.setInterval(update, 30000)
//     return () => window.clearInterval(id)
//   }, [])

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" })
//   }

//   return (
//     <footer className="relative border-t border-border/50 bg-background pt-12 pb-24 md:pb-10 overflow-x-clip">
//       {/* Subtle Top Horizon Beam */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#264882]/45 dark:via-[#6f90c2]/45 to-transparent"
//       />

//       {/* Calm Navy Radial Glow */}
//       <div
//         aria-hidden="true"
//         className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-navy-radial pointer-events-none"
//       />

//       <div className="container max-w-6xl mx-auto px-4 z-10 relative space-y-8">
//         {/* Top Grid Layer */}
//         <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
//           {/* Brand & Tagline */}
//           <div className="md:col-span-5 space-y-3.5">
//             <Link href="/" className="inline-block">
//               <span className="font-black text-2xl tracking-tight leading-none">
//                 <span className="text-foreground">Dev</span>
//                 <span className="text-navy-gradient">.dimension</span>
//               </span>
//             </Link>

//             <p className="text-sm text-muted-foreground/90 max-w-sm leading-relaxed">
//               Architecting high-throughput SaaS platforms, enterprise CRMs, and next-generation web applications with precision and modern UI engineering.
//             </p>

//             <div className="flex flex-wrap items-center gap-2 pt-0.5">
//               <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-3 py-1 rounded-full border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10">
//                 <span className="relative flex h-1.5 w-1.5">
//                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
//                   <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
//                 </span>
//                 SYSTEM ONLINE &amp; READY
//               </span>

//               {karachiTime && (
//                 <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-3 py-1 rounded-full border border-border/60 text-muted-foreground bg-card/60">
//                   PKT {karachiTime}
//                 </span>
//               )}
//             </div>
//           </div>

//           {/* Quick Navigation Links */}
//           <div className="md:col-span-3 space-y-2.5">
//             <p className="text-xs font-mono font-semibold text-muted-foreground tracking-wider uppercase">
//               Navigation
//             </p>
//             <ul className="space-y-1.5">
//               {footerNavs.map((item) => (
//                 <li key={item.name}>
//                   <Link
//                     href={item.href}
//                     className="text-sm font-medium text-muted-foreground hover:text-navy-accent transition-colors inline-block"
//                   >
//                     {item.name}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Direct Channels & Socials */}
//           <div className="md:col-span-4 space-y-2.5">
//             <p className="text-xs font-mono font-semibold text-muted-foreground tracking-wider uppercase">
//               Direct Contact
//             </p>

//             <div className="space-y-2 text-xs font-mono text-muted-foreground">
//               <a
//                 href="mailto:forwork.hs2@gmail.com"
//                 className="flex items-center gap-2 hover:text-navy-accent transition-colors"
//               >
//                 <Mail className="h-3.5 w-3.5 text-navy-accent shrink-0" />
//                 <span>forwork.hs2@gmail.com</span>
//               </a>
//               <a
//                 href="tel:+923485391514"
//                 className="flex items-center gap-2 hover:text-navy-accent transition-colors"
//               >
//                 <Phone className="h-3.5 w-3.5 text-navy-accent shrink-0" />
//                 <span>+92 348 5391514</span>
//               </a>
//               <div className="flex items-center gap-2">
//                 <MapPin className="h-3.5 w-3.5 text-navy-accent shrink-0" />
//                 <span>Karachi, Sindh, Pakistan</span>
//               </div>
//             </div>

//             <div className="flex items-center gap-2 pt-1.5">
//               <a
//                 href="https://github.com/WorkForUse"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label="GitHub Profile"
//                 className="p-2 rounded-xl border border-border/65 hover:border-[#264882]/50 transition-colors text-foreground hover:text-navy-accent bg-background/50"
//               >
//                 <GithubIcon className="h-4 w-4" />
//               </a>
//               <a
//                 href="https://linkedin.com/in/mhmzashahid1921"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 aria-label="LinkedIn Profile"
//                 className="p-2 rounded-xl border border-border/65 hover:border-[#264882]/50 transition-colors text-foreground hover:text-navy-accent bg-background/50"
//               >
//                 <LinkedinIcon className="h-4 w-4" />
//               </a>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Copyright & Back-to-Top Bar */}
//         <div className="pt-6 border-t border-border/45 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
//           <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
//             <span>© {new Date().getFullYear()} Hamza Shahid.</span>
//             <span>•</span>
//             <span className="flex items-center gap-1 text-foreground/80">
//               <Sparkles className="h-3 w-3 text-navy-accent" /> Next.js &amp; Tailwind CSS
//             </span>
//           </div>

//           <Button
//             onClick={scrollToTop}
//             variant="outline"
//             size="sm"
//             className="rounded-full text-xs gap-1.5 h-8 border-border/65 hover:border-[#264882]/50 hover:bg-primary/10 transition-all cursor-pointer"
//           >
//             <span>Back to top</span>
//             <ArrowUp className="h-3.5 w-3.5 text-navy-accent" />
//           </Button>
//         </div>
//       </div>
//     </footer>
//   )
// }

"use client"

import * as React from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useReducedMotion } from "framer-motion"
import { ArrowUp, ArrowUpRight, Mail, Phone, MapPin, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { GithubIcon, LinkedinIcon } from "@/components/sections/Contact"

const footerNavs = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
]

const CONTACT_EMAIL = "forwork.hs2@gmail.com"
const CONTACT_PHONE = "+92 348 5391514"

const socials = [
  { label: "GitHub profile", href: "https://github.com/WorkForUse", Icon: GithubIcon },
  { label: "LinkedIn profile", href: "https://linkedin.com/in/mhmzashahid1921", Icon: LinkedinIcon },
]

const columnHeading = "font-mono text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase"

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

  /* GSAP: headline lines rise out of a mask, then the columns fade in together */
  React.useEffect(() => {
    if (reduceMotion || !sectionRef.current) return
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      gsap.from(".footer-line-inner", {
        yPercent: 110,
        duration: 1,
        ease: "power4.out",
        stagger: 0.12,
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
      })

      gsap.from(".footer-reveal", {
        opacity: 0,
        y: 16,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: sectionRef.current, start: "top 60%", once: true },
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
      className="relative overflow-x-clip border-t border-border/50 bg-background pt-16 pb-24 sm:pt-20 md:pb-10"
    >
      {/* Quiet grid and one navy glow, kept behind the content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 hidden h-[260px] w-[560px] -translate-x-1/2 bg-navy-radial md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#264882]/45 to-transparent dark:via-[#6f90c2]/45"
      />

      <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Oversized CTA headline */}
        <div className="footer-reveal flex flex-col gap-8 pb-14 sm:pb-16 md:flex-row md:items-end md:justify-between md:gap-12">
          <h2 className="font-black tracking-[-0.035em] leading-[0.95] text-[clamp(2.75rem,9.5vw,7.25rem)]">
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="footer-line-inner block text-foreground">Let&apos;s build</span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="footer-line-inner block text-navy-gradient">what&apos;s next.</span>
            </span>
          </h2>

          <Button
            asChild
            size="lg"
            variant="glow"
            className="h-12 w-full gap-2 rounded-full px-7 text-sm font-semibold transition-transform hover:scale-[1.02] active:scale-[0.98] sm:w-auto"
          >
            <Link href="#contact">
              <span>Start a conversation</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="footer-reveal h-px w-full bg-border/55" />

        {/* Link columns */}
        <div className="footer-reveal grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 md:py-14 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="space-y-5 sm:col-span-2 lg:col-span-5">
            <Link href="/" className="inline-flex items-baseline gap-0.5 text-2xl font-black tracking-tight">
              <span className="text-foreground">Dev</span>
              <span className="text-navy-gradient">.dimension</span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-pretty text-muted-foreground">
              Architecting high-throughput SaaS platforms, enterprise CRMs, and next-generation web
              applications with precision and modern UI engineering.
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                System online &amp; ready
              </span>

              {karachiTime && (
                <span className="inline-flex items-center rounded-full border border-border/60 bg-card/60 px-3 py-1 font-mono text-[11px] text-muted-foreground">
                  PKT {karachiTime}
                </span>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav aria-labelledby="footer-nav-heading" className="space-y-4 lg:col-span-3 lg:col-start-7">
            <p id="footer-nav-heading" className={columnHeading}>
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-1">
              {footerNavs.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-navy-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <span className="relative">
                      {item.name}
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-current transition-all duration-300 group-hover:w-full" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="space-y-4 lg:col-span-4">
            <p className={columnHeading}>Direct contact</p>

            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="group flex min-w-0 items-center gap-2.5 text-muted-foreground transition-colors hover:text-navy-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <Mail className="h-4 w-4 shrink-0 text-navy-accent" aria-hidden="true" />
                  <span className="truncate">{CONTACT_EMAIL}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
                  className="flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-navy-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <Phone className="h-4 w-4 shrink-0 text-navy-accent" aria-hidden="true" />
                  <span>{CONTACT_PHONE}</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0 text-navy-accent" aria-hidden="true" />
                <span>Karachi, Sindh, Pakistan</span>
              </li>
            </ul>

            <div className="flex items-center gap-2 pt-1">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border/65 bg-background/60 text-foreground shadow-[0_1px_2px_rgba(15,35,70,0.05)] transition-colors hover:border-[#264882]/50 hover:text-navy-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none dark:shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-reveal flex flex-col items-center justify-between gap-4 border-t border-border/45 pt-6 font-mono text-xs text-muted-foreground sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-center sm:justify-start sm:text-left">
            <span>© {year} Hamza Shahid</span>
            <span aria-hidden="true" className="hidden sm:inline">•</span>
            <span className="inline-flex items-center gap-1.5 text-foreground/80">
              <Sparkles className="h-3 w-3 text-navy-accent" aria-hidden="true" />
              Next.js &amp; Tailwind CSS
            </span>
          </div>

          <Button
            type="button"
            onClick={scrollToTop}
            variant="outline"
            size="sm"
            className="h-8 cursor-pointer gap-1.5 rounded-full border-border/65 text-xs transition-all hover:border-[#264882]/50 hover:bg-primary/10"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 text-navy-accent" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </footer>
  )
}