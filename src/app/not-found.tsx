import type { Metadata } from "next"
import { NotFound } from "@/components/portfolio/NotFound"

export const metadata: Metadata = {
  title: "Page Not Found — Niño Greg Gregorio",
  description: "The page you are looking for does not exist or has been moved.",
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFoundPage() {
  return <NotFound />
}
