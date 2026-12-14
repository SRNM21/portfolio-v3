"use client"

import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

import { supabase } from "@/lib/supabase"

export function Footer({ name }: { name: string }) {
  const currentYear = new Date().getFullYear()
  const [visitorCount, setVisitorCount] = useState<number | '?'>('?')
  const [isLive, setIsLive] = useState(false)

  useEffect(() => {
    if (!supabase) return

    const client = supabase
    let disposed = false
    let channel: ReturnType<typeof client.channel> | undefined

    const fallback = () => {
      if (disposed) return
      setVisitorCount('?')
      setIsLive(false)
    }

    try {
      const ch = client.channel("site-visitors", {
        config: { presence: { key: crypto.randomUUID() } },
      })
      channel = ch

      ch.on("presence", { event: "sync" }, () => {
        if (disposed) return
        setVisitorCount(Math.max(1, Object.keys(ch.presenceState()).length))
        setIsLive(true)
      }).subscribe(async (status) => {
        if (disposed) return
        if (status === "SUBSCRIBED") {
          try {
            await ch.track({ online_at: new Date().toISOString() })
          } catch {
            fallback()
          }
        } else if (
          status === "CHANNEL_ERROR" ||
          status === "TIMED_OUT" ||
          status === "CLOSED"
        ) {
          fallback()
        }
      })
    } catch {
      fallback()
    }

    return () => {
      disposed = true
      if (channel) void client.removeChannel(channel).catch(() => {})
    }
  }, [])

  return (
    <footer className="flex flex-col gap-6 pb-6 sm:pb-4">
      <Separator />
      <div className="flex flex-col items-center justify-between gap-3 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
        <p suppressHydrationWarning>© {currentYear} {name}. All rights reserved.</p>

        <Tooltip>
          <TooltipTrigger asChild>
            <Badge
              variant="outline"
              className="h-6 rounded-md font-mono text-[11px] font-normal text-muted-foreground tabular-nums"
            >
              {visitorCount} viewing now
            </Badge>
          </TooltipTrigger>
          <TooltipContent>
            {isLive ? "Live visitors on this site right now" : "Calculating entities around you..."}
          </TooltipContent>
        </Tooltip>
      </div>
    </footer>
  )
}
