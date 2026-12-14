"use client"

import { useState, useCallback } from "react"
import {
  Fingerprint,
  Cpu,
  Wifi,
  MapPin,
  Monitor,
  RefreshCw,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

interface VisitorData {
  ip: string
  city: string
  region: string
  country: string
  latitude: number | string
  longitude: number | string
  isp: string
  timezone: string
  localTime: string
  browser: string
  referrer: string
  os: string
  deviceType: string
  screenResolution: string
  networkType: string
  downlink: string
  rtt: string
  isOnline: boolean
}

function TelemetryField({
  label,
  value,
  mono = false,
  className,
}: {
  label: string
  value: string
  mono?: boolean
  className?: string
}) {
  return (
    <div className={className}>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className={mono ? "font-mono text-xs text-foreground truncate" : "text-xs text-foreground truncate"}>
        {value}
      </dd>
    </div>
  )
}

export function EasterEggDialog() {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<VisitorData | null>(null)

  const parseBrowserAndOs = (nav: Navigator) => {
    const navWithData = nav as unknown as {
      userAgentData?: { brands?: { brand: string }[]; platform?: string }
    }
    const browser =
      navWithData.userAgentData?.brands?.[2]?.brand ??
      navWithData.userAgentData?.brands?.[0]?.brand ??
      "Unknown Browser"
    const os = navWithData.userAgentData?.platform ?? "Unknown OS"

    let deviceType = "Desktop"
    if (/Mobi|Android|iPhone|iPad/i.test(nav.userAgent)) {
      deviceType = /iPad|Tablet/i.test(nav.userAgent) ? "Tablet" : "Mobile"
    }

    return { browser, os, deviceType }
  }

  const fetchTelemetry = useCallback(async () => {
    setLoading(true)

    const { browser, os, deviceType } = parseBrowserAndOs(navigator)
    const screenResolution = `${window.screen.width} x ${window.screen.height} (${window.devicePixelRatio}x)`

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText("THANK YOU FOR VISITING GREGORIO's PORTFOLIO!")
      }
    } catch {
      // Safely ignore if clipboard permissions are restricted by browser policy
    }

    const navAny = navigator as unknown as {
      deviceMemory?: number
      connection?: { effectiveType?: string; downlink?: number; rtt?: number }
    }
    const referrer = document.referrer || "Direct"

    const conn = navAny.connection
    const networkType = conn?.effectiveType ? conn.effectiveType.toUpperCase() : "Standard"
    const downlink = conn?.downlink ? `${conn.downlink} Mbps` : "Unknown"
    const rtt = conn?.rtt ? `${conn.rtt} ms` : "Unknown"
    const isOnline = navigator.onLine

    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone
    const now = new Date()
    const localTime = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })

    let ip: string
    let city = "Unknown"
    let region = "Unknown"
    let country = "Unknown"
    let latitude: number | string = "N/A"
    let longitude: number | string = "N/A"
    let isp = "Unknown"

    try {
      const signal = typeof AbortSignal !== "undefined" && "timeout" in AbortSignal
        ? AbortSignal.timeout(5000)
        : undefined
      const res = await fetch("https://ipwho.is/", { signal })
      const json = await res.json()
      if (json && json.success) {
        ip = json.ip || "Unknown"
        city = json.city || "Unknown"
        region = json.region || "Unknown"
        country = json.country || "Unknown"
        latitude = json.latitude ?? "N/A"
        longitude = json.longitude ?? "N/A"
        isp = json.connection?.isp || "Unknown"
      } else {
        const fbRes = await fetch("https://api.ipify.org?format=json", { signal })
        const fbJson = await fbRes.json()
        ip = fbJson.ip || "Unknown"
      }
    } catch {
      ip = "Hidden by client"
    }

    setData({
      ip,
      city,
      region,
      country,
      latitude,
      longitude,
      isp,
      timezone,
      localTime,
      browser,
      referrer,
      os,
      deviceType,
      screenResolution,
      networkType,
      downlink,
      rtt,
      isOnline,
    })
    setLoading(false)
  }, [])

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen)
    if (isOpen && !data) {
      fetchTelemetry()
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <Tooltip>
        <TooltipTrigger asChild>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Inspect your browser data"
              className="size-10 sm:size-8"
            >
              <Fingerprint aria-hidden="true" />
            </Button>
          </DialogTrigger>
        </TooltipTrigger>
        <TooltipContent>Your Data</TooltipContent>
      </Tooltip>

      <DialogContent className="sm:max-w-md max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Your Data</DialogTitle>
          <DialogDescription>
            The info shown here — your IP address, browser, device details, and approximate
            location — is publicly available to any website you visit without permission. Stay
            mindful when opening unfamiliar links.
          </DialogDescription>
        </DialogHeader>

        {!data ? (
          <div className="flex flex-col gap-3" aria-busy="true" aria-label="Loading telemetry">
            {[0, 1, 2, 3].map((item) => (
              <Card key={item} size="sm">
                <CardHeader>
                  <Skeleton className="h-4 w-36" />
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <Skeleton className="h-3 w-16" />
                    <Skeleton className="h-3.5 w-24" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Skeleton className="h-3 w-20" />
                    <Skeleton className="h-3.5 w-28" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <Card size="sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-1.5">
                  <Wifi className="size-3.5 text-muted-foreground" aria-hidden="true" />
                  Network & Connection
                </CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                  <TelemetryField label="Public IP" value={data.ip} mono />
                  <TelemetryField label="Provider / ISP" value={data.isp} />
                  <TelemetryField
                    label="Network Type"
                    value={`${data.networkType} (${data.downlink})`}
                  />
                  <TelemetryField label="Latency / RTT" value={data.rtt} mono />
                </dl>
              </CardContent>
            </Card>

            <Card size="sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-muted-foreground" aria-hidden="true" />
                  Approximate Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                  <TelemetryField label="City / Region" value={`${data.city}, ${data.region}`} />
                  <TelemetryField label="Country" value={data.country} />
                  <TelemetryField
                    className="sm:col-span-2"
                    label="Coordinates (Lat, Long)"
                    value={`${typeof data.latitude === "number" ? data.latitude.toFixed(4) : data.latitude}°, ${typeof data.longitude === "number" ? data.longitude.toFixed(4) : data.longitude}°`}
                    mono
                  />
                </dl>
              </CardContent>
            </Card>

            <Card size="sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-1.5">
                  <Cpu className="size-3.5 text-muted-foreground" aria-hidden="true" />
                  Device & Hardware
                </CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                  <TelemetryField label="Device / OS" value={`${data.deviceType} (${data.os})`} />
                  <TelemetryField label="Screen Resolution" value={data.screenResolution} mono />
                </dl>
              </CardContent>
            </Card>

            <Card size="sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-1.5">
                  <Monitor className="size-3.5 text-muted-foreground" aria-hidden="true" />
                  Browser & Timezone
                </CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                  <TelemetryField label="Browser" value={data.browser} />
                  <TelemetryField label="Referrer" value={data.referrer} />
                  <TelemetryField label="Timezone" value={data.timezone} />
                  <TelemetryField label="Local Time" value={data.localTime} mono />
                </dl>
              </CardContent>
            </Card>
          </div>
        )}

        <DialogFooter showCloseButton>
          <Button
            variant="outline"
            onClick={fetchTelemetry}
            disabled={loading}
          >
            {loading ? (
              <Spinner data-icon="inline-start" />
            ) : (
              <RefreshCw data-icon="inline-start" aria-hidden="true" />
            )}
            {loading ? "Refreshing..." : "Refresh"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
