import { useCallback, useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window === "undefined") return "light"
    const saved = localStorage.getItem("theme") as "light" | "dark" | null
    if (saved) return saved
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  })

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
  }, [theme])

  const buttonRef = useRef<HTMLButtonElement>(null)
  const themeRef = useRef(theme)
  const busyRef = useRef(false)
  const queuedRef = useRef(false)
  const replayRef = useRef<() => void>(() => {})

  const runToggle = useCallback(() => {
    const next = themeRef.current === "dark" ? "light" : "dark"
    const apply = () => {
      themeRef.current = next
      flushSync(() => setTheme(next))
      document.documentElement.classList.toggle("dark", next === "dark")
      localStorage.setItem("theme", next)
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
          {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        {label} <Kbd>D</Kbd>
      </TooltipContent>
    </Tooltip>
  )
}
