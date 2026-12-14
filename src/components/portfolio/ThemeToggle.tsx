"use client"

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

function subscribeToTheme(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  })
  return () => observer.disconnect()
}

function getThemeSnapshot(): "light" | "dark" {
  return document.documentElement.classList.contains("dark") ? "dark" : "light"
}

function getServerThemeSnapshot(): "light" | "dark" {
  return "light"
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  )

  const buttonRef = useRef<HTMLButtonElement>(null)
  const busyRef = useRef(false)
  const queuedRef = useRef(false)
  const replayRef = useRef<() => void>(() => {})

  const runToggle = useCallback(() => {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark"
    const apply = () => {
      document.documentElement.classList.toggle("dark", next === "dark")
      try {
        localStorage.setItem("theme", next)
      } catch {
        // Ignore storage restrictions
      }
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!document.startViewTransition || reduceMotion || !buttonRef.current) {
      apply()
      return
    }

    busyRef.current = true
    const finish = () => {
      busyRef.current = false
      // Replay at most one click that arrived mid-animation.
      if (queuedRef.current) {
        queuedRef.current = false
        replayRef.current()
      }
    }

    const rect = buttonRef.current.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

    try {
      const transition = document.startViewTransition(apply)
      transition.ready
        .then(() => {
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 600, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" }
          )
        })
        .catch(() => {})
      transition.finished.catch(() => {}).finally(finish)
    } catch {
      finish()
    }
  }, [])

  useEffect(() => {
    replayRef.current = runToggle
  }, [runToggle])

  const toggleTheme = useCallback(() => {
    // Safety net: never start a transition while one is running; queue a single follow-up.
    if (busyRef.current) {
      queuedRef.current = !queuedRef.current
      return
    }
    runToggle()
  }, [runToggle])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return
      if (event.key.toLowerCase() !== "d") return

      const target = event.target as HTMLElement | null
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return
      }

      event.preventDefault()
      toggleTheme()
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [toggleTheme])

  const label = `Switch to ${theme === "dark" ? "light" : "dark"} mode`

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          ref={buttonRef}
          onClick={toggleTheme}
          aria-label={label}
          aria-keyshortcuts="d"
          className="size-10 sm:size-8"
        >
          <Sun className="hidden dark:block" aria-hidden="true" />
          <Moon className="block dark:hidden" aria-hidden="true" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        {label} <Kbd>D</Kbd>
      </TooltipContent>
    </Tooltip>
  )
}
