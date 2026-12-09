import { Button } from "@/components/ui/button"

export function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="font-mono text-sm text-muted-foreground">404</p>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Page not found
      </h1>
      <p className="max-w-sm text-muted-foreground">
        The page <code className="font-mono">{window.location.pathname}</code>{" "}
        doesn't exist or has been moved.
      </p>
      <Button asChild className="mt-2">
        <a href="/">Back to home</a>
      </Button>
    </main>
  )
}
