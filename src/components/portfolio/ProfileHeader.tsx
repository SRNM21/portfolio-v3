"use client"

import { useState } from "react"
import { MapPin, Copy, Check } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { SocialLinkButton } from "./SocialLinkButton"
import type { ProfileData } from "@/data/portfolio"

export function ProfileHeader({ profile }: { profile: ProfileData }) {
  const [copied, setCopied] = useState(false)
  const emailSocial = profile.socials.find((s) => s.iconName === "mail")
  const emailAddress = emailSocial?.label

  const handleCopyEmail = async () => {
    if (!emailAddress) return
    try {
      await navigator.clipboard.writeText(emailAddress)
      setCopied(true)
      toast.success("Email copied to clipboard")
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Unable to copy email")
    }
  }

  return (
    <header id="top" className="flex flex-col gap-5 scroll-mt-20">
      <div className="flex flex-col gap-2">
        <h1 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
          {profile.name}
        </h1>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted-foreground">
          <span>{profile.title}</span>
          {profile.location && (
            <>
              <Separator
                orientation="vertical"
                className="hidden h-3.5 data-vertical:self-center sm:block"
              />
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{profile.location}</span>
              </span>
            </>
          )}
        </div>
      </div>

      <p className="max-w-[64ch] text-base leading-relaxed text-muted-foreground">
        {profile.bio}
      </p>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        {profile.socials.map((social) => (
          <SocialLinkButton
            key={social.platform}
            social={social}
            variant={social.iconName === "mail" ? "default" : "outline"}
          />
        ))}

        {emailAddress && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="size-9 sm:size-7"
              >
                {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              </Button>
            </TooltipTrigger>
            <TooltipContent>{copied ? "Copied" : "Copy email"}</TooltipContent>
          </Tooltip>
        )}
      </div>
    </header>
  )
}
