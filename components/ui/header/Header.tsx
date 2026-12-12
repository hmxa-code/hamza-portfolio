"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, User, Cpu, Briefcase, Clock, Mail } from "lucide-react"

import { ThemeToggle } from "@/components/ui/theme/ThemeToggle"

const navItems = [
  { name: "About", href: "#about", icon: User, number: "01" },
  { name: "Skills", href: "#skills", icon: Cpu, number: "02" },
  { name: "Projects", href: "#projects", icon: Briefcase, number: "03" },
  { name: "Experience", href: "#experience", icon: Clock, number: "04" },
  { name: "Contact", href: "#contact", icon: Mail, number: "05" },
]

export function Header() {
  const [activeSection, setActiveSection] = React.useState("")

  React.useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => item.href.substring(1))
      const scrollPosition = window.scrollY + 200

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const top = element.offsetTop
          const height = element.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(`#${section}`)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      {/* Top Floating Glass Navigation Header */}
      <div className="fixed top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
        <header className="max-w-6xl mx-auto pointer-events-auto rounded-full border border-border/40 bg-background/80 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all">
          <div className="px-4 sm:px-6 h-14 flex items-center justify-between">
            
            {/* Brand Logo */}
            <Link 
              href="/" 
              className="flex items-center gap-2 group relative py-1"
            >
              <div className="flex flex-col">
                <span className="font-black text-lg sm:text-xl tracking-tight leading-none group-hover:opacity-90 transition-opacity">
                  <span className="bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
                    Dev
                  </span>
                  <span className="bg-gradient-to-r from-primary via-indigo-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(var(--primary-rgb),0.4)]">
                    .dimension
                  </span>
                </span>
                
                <span className="inline-flex items-center gap-1.5 text-[9px] font-mono text-muted-foreground mt-1">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                  </span>
                  AVAILABLE FOR WORK
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1 rounded-full border border-border/30 bg-accent/20 px-3 py-1 backdrop-blur-md">
              {navItems.map((item) => {
                const isActive = activeSection === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`text-xs font-mono font-medium px-3.5 py-1.5 rounded-full transition-all duration-200 ${
                      isActive 
                        ? "bg-primary text-primary-foreground shadow-sm" 
                        : "text-muted-foreground hover:text-foreground hover:bg-accent/80"
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              })}
            </nav>

            {/* Desktop Actions */}
            <div className="flex items-center gap-2">
              <ThemeToggle />

              {/* CTA Link */}
              <Link 
                href="#contact" 
                className="hidden sm:inline-flex items-center justify-center rounded-full px-4 h-8 text-xs font-semibold gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)] transition-all hover:scale-105 active:scale-95"
              >
                <span>Let's Connect</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

          </div>
        </header>
      </div>

      {/* Mobile Bottom Navigation Bar (Visible on mobile/tablet screens) */}
      <div className="fixed bottom-4 inset-x-3 z-50 md:hidden pointer-events-none">
        <nav className="pointer-events-auto mx-auto max-w-md rounded-2xl border border-border/50 bg-background/85 backdrop-blur-2xl shadow-[0_10px_35px_rgba(0,0,0,0.25)] px-3 py-2 flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex flex-col items-center justify-center w-12 h-12 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-md scale-105"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                }`}
                aria-label={item.name}
              >
                <Icon className="h-4 w-4" />
                <span className="text-[9px] font-mono mt-1 font-medium tracking-tight">
                  {item.name}
                </span>
              </Link>
            )
          })}
        </nav>
      </div>
    </>
  )
}