"use client"

import { useEffect, useState } from "react"
import { Menu, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { BrandLogo } from "./BrandLogo"
import { ThemeToggle } from "./ThemeToggle"
import { EasterEggDialog } from "./EasterEggDialog"
import type { SocialLink } from "@/data/portfolio"

const NAV_ITEMS = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
] as const

type SectionId = (typeof NAV_ITEMS)[number]["id"]

export function Navbar({ socials }: { socials: SocialLink[] }) {
  const [activeSection, setActiveSection] = useState<SectionId | null>(null)

  useEffect(() => {
    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    )
    if (elements.length === 0) return

    const handleScroll = () => {
      if (window.scrollY < 80) {
        setActiveSection(null)
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 80) {
          setActiveSection(null)
          return
        }

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId)
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: 0,
      }
    )

    window.addEventListener("scroll", handleScroll, { passive: true })
    elements.forEach((el) => observer.observe(el))
    return () => {
      window.removeEventListener("scroll", handleScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="sticky top-0 z-40 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-2xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="-ml-2.5 size-10 sm:-ml-1.5 sm:size-8"
            asChild
          >
            <a href="#top" aria-label="Niño Greg Gregorio — Back to top">
              <BrandLogo className="size-5" />
            </a>
          </Button>

          <Separator
            orientation="vertical"
            className="hidden h-4 data-vertical:self-center sm:block"
          />

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 sm:flex"
          >
            {NAV_ITEMS.map((item) => (
              <Button
                key={item.id}
                variant={activeSection === item.id ? "secondary" : "ghost"}
                size="sm"
                asChild
              >
                <a
                  href={`#${item.id}`}
                  aria-current={activeSection === item.id ? "location" : undefined}
                >
                  {item.label}
                </a>
              </Button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <EasterEggDialog />

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation menu"
                className="size-10 sm:hidden"
              >
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <span>Navigation</span>
                </SheetTitle>
                <SheetDescription>Jump to a section or connect.</SheetDescription>
              </SheetHeader>

              <div className="flex flex-col gap-4 px-4">
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-1.5"
                >
                  {NAV_ITEMS.map((item) => (
                    <SheetClose key={item.id} asChild>
                      <Button
                        variant={activeSection === item.id ? "secondary" : "ghost"}
                        size="lg"
                        className="h-11 w-full justify-start"
                        asChild
                      >
                        <a
                          href={`#${item.id}`}
                          aria-current={activeSection === item.id ? "location" : undefined}
                        >
                          {item.label}
                        </a>
                      </Button>
                    </SheetClose>
                  ))}
                </nav>

                <Separator />

                <div className="flex flex-col gap-2">
                  {socials.map((social) => {
                    const isMailto = social.url.startsWith("mailto:")
                    return (
                      <SheetClose key={social.platform} asChild>
                        <Button
                          variant={isMailto ? "default" : "outline"}
                          size="lg"
                          className="h-11 w-full justify-between"
                          asChild
                        >
                          <a
                            href={social.url}
                            target={isMailto ? undefined : "_blank"}
                            rel={isMailto ? undefined : "noreferrer noopener"}
                          >
                            <span>{social.platform}</span>
                            <ArrowUpRight data-icon="inline-end" aria-hidden="true" />
                          </a>
                        </Button>
                      </SheetClose>
                    )
                  })}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <Separator />
    </div>
  )
}
