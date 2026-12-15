"use client"

import * as React from "react"
import Link from "next/link"
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion"
import {
  ArrowUpRight,
  User,
  Cpu,
  Briefcase,
  Clock,
  Mail,
  Command,
  Search,
  Copy,
  Check,
  Sun,
  Moon,
  X,
} from "lucide-react"
import { useTheme } from "next-themes"

import { BrandGlyph } from "@/components/ui/brand-icon"
import { ThemeToggle } from "@/components/ui/theme/ThemeToggle"

const navItems = [
  { name: "About", href: "#about", icon: User, number: "01" },
  { name: "Skills", href: "#skills", icon: Cpu, number: "02" },
  { name: "Experience", href: "#experience", icon: Clock, number: "03" },
  { name: "Projects", href: "#projects", icon: Briefcase, number: "04" },
  { name: "Contact", href: "#contact", icon: Mail, number: "05" },
]

export function Header() {
  const prefersReducedMotion = useReducedMotion()
  const { resolvedTheme, setTheme } = useTheme()
  const [activeSection, setActiveSection] = React.useState("")
  const [scrolled, setScrolled] = React.useState(false)
  const [cmdOpen, setCmdOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const [copiedId, setCopiedId] = React.useState<string | null>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)

  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  })

  React.useEffect(() => {
    let ticking = false

    const updateActiveSection = () => {
      const y = window.scrollY
      setScrolled(y > 20)

      if (y < 140) {
        setActiveSection("")
        ticking = false
        return
      }

      const sections = navItems.map((item) => item.href.substring(1))
      const scrollPosition = y + 200

      let matched = ""
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const top = element.offsetTop
          const height = element.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            matched = `#${section}`
            break
          }
        }
      }
      setActiveSection(matched)
      ticking = false
    }

    const handleScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(updateActiveSection)
      }
    }

    updateActiveSection()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setCmdOpen((prev) => !prev)
      } else if (e.key === "Escape") {
        setCmdOpen(false)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  React.useEffect(() => {
    if (cmdOpen) {
      setQuery("")
      const t = window.setTimeout(() => inputRef.current?.focus(), 40)
      return () => window.clearTimeout(t)
    }
  }, [cmdOpen])

  const copyText = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedId(id)
      window.setTimeout(() => setCopiedId(null), 1600)
    } catch {
      setCopiedId(null)
    }
  }

  const commandActions = React.useMemo(
    () => [
      ...navItems.map((item) => ({
        id: `nav-${item.name}`,
        group: "Navigate",
        label: `Jump to ${item.name}`,
        hint: item.number,
        renderIcon: () => {
          const Icon = item.icon
          return <Icon className="h-3.5 w-3.5" />
        },
        onSelect: () => {
          setCmdOpen(false)
          document.getElementById(item.href.slice(1))?.scrollIntoView({ behavior: "smooth" })
        },
      })),
      {
        id: "copy-email",
        group: "Quick Actions",
        label: "Copy Email (forwork.hs2@gmail.com)",
        hint: copiedId === "copy-email" ? "Copied!" : "Copy",
        renderIcon: () =>
          copiedId === "copy-email" ? (
            <Check className="h-3.5 w-3.5 text-emerald-500" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          ),
        onSelect: () => copyText("copy-email", "forwork.hs2@gmail.com"),
      },
      {
        id: "copy-phone",
        group: "Quick Actions",
        label: "Copy Phone (+92 348 5391514)",
        hint: copiedId === "copy-phone" ? "Copied!" : "Copy",
        renderIcon: () =>
          copiedId === "copy-phone" ? (
            <Check className="h-3.5 w-3.5 text-emerald-500" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          ),
        onSelect: () => copyText("copy-phone", "+92 348 5391514"),
      },
      {
        id: "toggle-theme",
        group: "Preferences",
        label: `Switch to ${resolvedTheme === "dark" ? "Light" : "Dark"} Mode`,
        hint: "Theme",
        renderIcon: () =>
          resolvedTheme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />,
        onSelect: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark")
          setCmdOpen(false)
        },
      },
      {
        id: "open-github",
        group: "External",
        label: "Open GitHub (@WorkForUse)",
        hint: "External",
        renderIcon: () => <BrandGlyph slug="github" className="h-3.5 w-3.5" />,
        onSelect: () => {
          window.open("https://github.com/WorkForUse", "_blank", "noopener,noreferrer")
          setCmdOpen(false)
        },
      },
      {
        id: "open-linkedin",
        group: "External",
        label: "Open LinkedIn Profile",
        hint: "External",
        renderIcon: () => <BrandGlyph slug="linkedin" className="h-3.5 w-3.5" />,
        onSelect: () => {
          window.open("https://linkedin.com/in/mhmzashahid1921", "_blank", "noopener,noreferrer")
          setCmdOpen(false)
        },
      },
    ],
    [copiedId, resolvedTheme, setTheme]
  )

  const filteredActions = commandActions.filter((action) =>
    action.label.toLowerCase().includes(query.toLowerCase().trim())
  )

  return (
    <>
      {/* Top Floating Glass Navigation Header */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-3 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none"
      >
        <header
          className={`relative max-w-6xl mx-auto pointer-events-auto overflow-hidden rounded-full border backdrop-blur-2xl transition-all duration-300 ${
            scrolled
              ? "border-border/75 bg-background/88 shadow-[0_10px_32px_rgba(0,0,0,0.14)]"
              : "border-border/50 bg-background/75 shadow-[0_6px_22px_rgba(0,0,0,0.06)]"
          }`}
        >
          <div className="px-3.5 sm:px-5 h-13 flex items-center justify-between gap-2 sm:gap-3">
            {/* Brand Logo */}
            <Link href="/" className="flex items-center gap-2 group relative py-1 shrink-0">
              <div className="flex flex-col">
                <span className="font-black text-base sm:text-lg tracking-tight leading-none group-hover:opacity-90 transition-opacity">
                  <span className="text-foreground">Dev</span>
                  <span className="text-navy-gradient">.dimension</span>
                </span>

                <span className="inline-flex md:hidden lg:inline-flex items-center gap-1.5 text-[9px] font-mono text-muted-foreground mt-0.5 tracking-wider">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                  </span>
                  AVAILABLE FOR WORK
                </span>
              </div>
            </Link>

            {/* Desktop & Tablet Navigation Links with Sliding Layout Pill */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-0.5 rounded-full border border-border/50 bg-accent/35 p-1 backdrop-blur-md"
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`relative text-xs font-mono font-medium md:px-2.5 lg:px-3 py-1.5 rounded-full transition-colors duration-200 ${
                      isActive
                        ? "text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="desktop-nav-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                        className="absolute inset-0 rounded-full bg-primary shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{item.name}</span>
                  </Link>
                )
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                aria-label="Open quick command palette"
                className="inline-flex sm:hidden items-center justify-center h-9 w-9 rounded-full border border-border/40 bg-accent/30 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <Command className="h-4 w-4 text-navy-accent" />
              </button>

              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                aria-label="Open quick command palette"
                className="hidden lg:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-full border border-border/60 bg-accent/40 text-[11px] font-mono text-muted-foreground hover:text-foreground hover:border-[#264882]/50 transition-colors cursor-pointer"
              >
                <Command className="h-3 w-3 text-navy-accent" />
                <span>K</span>
              </button>

              <ThemeToggle />

              <Link
                href="#contact"
                className="hidden sm:inline-flex items-center justify-center rounded-full px-3.5 lg:px-4 h-8 text-xs font-semibold gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Integrated Scroll Progress Rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
            className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#162d59] via-[#345c9b] to-[#6f90c2] dark:from-[#3d6199] dark:via-[#6f90c2] dark:to-[#9cb7de] opacity-85"
          />
        </header>
      </motion.div>

      {/* Mobile Bottom Navigation Dock */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="mobile-dock-safe fixed inset-x-3 z-50 md:hidden pointer-events-none"
      >
        <nav
          aria-label="Mobile navigation"
          className="pointer-events-auto mx-auto max-w-md rounded-2xl border border-border/70 bg-background/92 backdrop-blur-2xl shadow-[0_10px_30px_rgba(0,0,0,0.22)] px-1.5 py-1.5 flex items-center justify-between gap-1"
        >
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`relative flex flex-col items-center justify-center flex-1 h-12 rounded-xl transition-colors duration-200 min-w-0 ${
                  isActive
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                aria-label={item.name}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 400, damping: 30 }
                    }
                    className="absolute inset-0 rounded-xl bg-primary shadow-xs"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4" />
                <span className="relative z-10 text-[9px] font-mono mt-0.5 font-medium tracking-tight truncate max-w-full px-1">
                  {item.name}
                </span>
              </Link>
            )
          })}
        </nav>
      </motion.div>

      {/* Quick Command Palette Modal (Cmd/Ctrl + K) */}
      <AnimatePresence>
        {cmdOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-[70] flex items-start justify-center pt-[14vh] px-4 bg-background/75 backdrop-blur-md"
            onClick={() => setCmdOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Quick command palette"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-border/75 bg-card/95 backdrop-blur-2xl shadow-2xl"
            >
              <div className="flex items-center gap-2.5 border-b border-border/60 px-4 py-3">
                <Search className="h-4 w-4 text-navy-accent shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type a command or jump to a section..."
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
                <button
                  type="button"
                  onClick={() => setCmdOpen(false)}
                  aria-label="Close command palette"
                  className="rounded-lg p-1 text-muted-foreground hover:bg-accent hover:text-foreground transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-80 overflow-y-auto p-2 space-y-1">
                {filteredActions.length === 0 ? (
                  <p className="py-8 text-center text-xs font-mono text-muted-foreground">
                    No matching commands.
                  </p>
                ) : (
                  filteredActions.map((action) => (
                    <button
                      key={action.id}
                      type="button"
                      onClick={action.onSelect}
                      className="w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm hover:bg-primary/10 hover:text-navy-accent transition-colors group cursor-pointer"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-background/70 text-muted-foreground group-hover:border-[#264882]/40 group-hover:text-navy-accent transition-colors">
                          {action.renderIcon()}
                        </span>
                        <span className="truncate font-medium">{action.label}</span>
                      </span>
                      <span className="text-[10px] font-mono text-muted-foreground shrink-0 px-2 py-0.5 rounded bg-muted/70">
                        {action.hint}
                      </span>
                    </button>
                  ))
                )}
              </div>

              <div className="flex items-center justify-between border-t border-border/50 bg-muted/25 px-4 py-2 text-[10px] font-mono text-muted-foreground">
                <span>Dev.dimension Quick Command</span>
                <span>ESC to close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
