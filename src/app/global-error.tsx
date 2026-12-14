"use client"

import { useEffect } from "react"

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <html lang="en">
      <head>
        <title>Something went wrong — Niño Greg Gregorio</title>
        <style>{`
          :root { color-scheme: light dark; }
          body {
            margin: 0;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: system-ui, -apple-system, sans-serif;
            background: #ffffff;
            color: #0a0a0a;
            padding: 1rem;
            text-align: center;
          }
          @media (prefers-color-scheme: dark) {
            body { background: #0a0a0a; color: #fafafa; }
            button { background: #fafafa; color: #0a0a0a; }
          }
          button {
            margin-top: 0.5rem;
            padding: 0.5rem 1rem;
            border-radius: 0.5rem;
            border: none;
            background: #171717;
            color: #fafafa;
            font-size: 0.875rem;
            font-weight: 500;
            cursor: pointer;
          }
        `}</style>
      </head>
      <body>
        <main>
          <p style={{ fontFamily: "monospace", fontSize: "0.875rem", margin: "0 0 0.5rem" }}>
            Error
          </p>
          <h1 style={{ fontSize: "1.875rem", fontWeight: 600, margin: "0 0 0.75rem" }}>
            Something went wrong
          </h1>
          <p style={{ maxWidth: "24rem", margin: "0 0 1.25rem", opacity: 0.75 }}>
            An unexpected error occurred while loading the site.
          </p>
          <button type="button" onClick={() => retry()}>
            Try again
          </button>
        </main>
      </body>
    </html>
  )
}
