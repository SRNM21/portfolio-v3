"use client"

import { useSyncExternalStore } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"

const emptySubscribe = () => () => {}

export function NotFound() {
  const pathname = usePathname()
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  )

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="font-mono text-sm text-muted-foreground">404</p>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Page not found
      </h1>
      <p className="max-w-sm text-muted-foreground">
        The page{" "}
        {isClient && pathname ? (
          <>
            <code className="font-mono">{pathname}</code>{" "}
          </>
        ) : null}
        doesn&apos;t exist or has been moved.
      </p>
      <Button asChild className="mt-2">
        <Link href="/">Back to home</Link>
      </Button>
    </main>
  )
}
