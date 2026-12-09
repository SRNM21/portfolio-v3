import { Badge } from "@/components/ui/badge"

export function TechBadge({ children }: { children: React.ReactNode }) {
  return (
    <Badge
      variant="outline"
      className="h-6 rounded-md bg-background px-2 font-mono text-[11px] font-normal tracking-tight text-foreground/85 shadow-2xs transition-colors hover:border-foreground/25 hover:text-foreground"
    >
      {children}
    </Badge>
  )
}
